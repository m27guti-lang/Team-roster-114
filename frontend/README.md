# Football Manager · Mobile (React Web · listo para portar a React Native / Expo)

Prototipo mobile-first de un Football Manager construido en **React** con
**Tailwind CSS** y **Shadcn/UI**. La arquitectura está deliberadamente
preparada para portar a **React Native + Expo** con un esfuerzo mínimo:
toda la lógica vive en hooks y módulos puros, separados de cualquier API
DOM o utilidad de Tailwind.

---

## 1. Stack

- **React 19** (Create React App + craco)
- **Tailwind CSS 3.4** (utilidades de layout — sustituibles por `StyleSheet`)
- **lucide-react** (iconos — sustituible por `lucide-react-native`)
- **sonner** (toasts — sustituible por `react-native-toast-message`)
- Sin backend; el estado vive en memoria (preparado para AsyncStorage).

---

## 2. Estructura del código

```
src/
├── App.js                     # Composición raíz + Toaster
├── pages/
│   └── MobileApp.jsx          # Pantalla raíz: SOLO composición
├── hooks/                     # Lógica de negocio y efectos
│   ├── useFootballManager.js  # Estado central del juego + acciones
│   ├── useMatchPlayback.js    # Bucle del partido (timers con cleanup)
│   ├── useRewardedAd.js       # Anuncio recompensado (loading/play/done)
│   ├── useIAP.js              # Compra in-app (confirm/processing/success)
│   └── useStableCallback.js   # Helper: callbacks estables para useEffect
├── lib/                       # Lógica pura, sin React
│   ├── formaciones.js         # Tácticas + promedios con bonus
│   ├── freeAgents.js          # Generador aleatorio de agentes libres
│   └── matchEngine.js         # Motor de simulación del partido
├── data/
│   └── teams.js               # JSON local: 4 equipos × 11 jugadores
└── components/
    └── fm/                    # Componentes presentacionales (UI pura)
        ├── TeamSelector.jsx
        ├── MobileTopBar.jsx
        ├── BottomNav.jsx
        ├── AdBanner.jsx
        ├── Classification.jsx
        ├── PartidoModal.jsx
        ├── RewardedAdModal.jsx
        ├── IAPModal.jsx
        └── tabs/
            ├── PlantillaTab.jsx
            ├── TacticasTab.jsx
            ├── MercadoTab.jsx
            └── PartidoTab.jsx
```

**Regla de oro**: `lib/` y `hooks/` no importan nada de DOM, Tailwind o
componentes presentacionales → son **100 % portables a React Native** sin
cambios.

---

## 3. Hooks de dominio

### `useFootballManager()`
Único punto de verdad del estado del juego. Devuelve:
```js
{
  state: { miEquipo, tabActiva, formacionId, mercado, jornada, rival,
           tablaOrdenada, equiposBase },
  actions: { seleccionarEquipo, resetMiEquipo, setTabActiva, setFormacionId,
             ficharJugador, refrescarMercado, recargarEnergia,
             comprarPresupuesto, terminarPartido }
}
```

### `useMatchPlayback({ events, tickMs, onFinish })`
Recorre la lista de eventos del partido a `tickMs` por evento.
- **Sin fugas de memoria**: el `setTimeout` se cancela en el cleanup
  de cada efecto (cambio de dependencia o desmontaje).
- `onFinish` se invoca exactamente **una vez** (controlado por una `useRef`
  booleana → idempotente).
- `skipToEnd()` revela todos los eventos restantes y detiene el bucle.

### `useRewardedAd({ loadMs, videoSeconds, onReward })`
Máquina de estados LOADING → PLAYING → DONE con countdown.
Cada `setTimeout` se cancela en el cleanup. La recompensa se entrega
una sola vez.

### `useIAP({ processingMs, onPurchase })`
Máquina de estados CONFIRM → PROCESSING → SUCCESS con cleanup garantizado.

### `useStableCallback(fn)`
Devuelve una referencia de función estable que SIEMPRE invoca la última
versión de `fn`. Evita que `useEffect` se re-dispare cuando el padre crea
una nueva closure por render.

---

## 4. Garantía anti-fugas en el bucle del partido

```js
useEffect(() => {
  if (!running) return undefined;
  if (idx >= events.length) {
    setRunning(false);
    return undefined;
  }
  const handle = setTimeout(() => {
    setRevealed((prev) => [...prev, events[idx]]);
    setIdx((i) => i + 1);
  }, tickMs);
  return () => clearTimeout(handle);   // ← cleanup obligatorio
}, [idx, running, events, tickMs]);
```

- Solo existe **un timer activo a la vez** (el siguiente se crea en el
  re-render disparado por el setState anterior).
- Si el modal se desmonta a mitad del partido (botón cerrar, navegación,
  hot-reload), React invoca el `return () => clearTimeout(handle)` y no
  queda ningún temporizador huérfano.
- La notificación `onFinish` está protegida por una `useRef` para no
  ejecutarse dos veces aunque React invoque el efecto en StrictMode.

---

## 5. Cómo correr en local (web)

```bash
yarn install
yarn start          # http://localhost:3000
```

---

## 6. Portar a React Native / Expo (guía rápida)

Sigue las instrucciones detalladas en [`MIGRATION_TO_EXPO.md`](./MIGRATION_TO_EXPO.md).
Resumen:
1. `npx create-expo-app football-manager --template blank`
2. Copiar `src/data/`, `src/lib/`, `src/hooks/` **tal cual** (cero cambios).
3. Reescribir `src/components/` y `src/pages/` cambiando:
   - `<div>` → `<View>`
   - `<p>/<span>` → `<Text>`
   - `<button>` → `<Pressable>`
   - clases Tailwind → `StyleSheet.create({...})` o `nativewind`
   - `lucide-react` → `lucide-react-native`
   - `sonner` → `react-native-toast-message`
4. `expo run:ios` / `expo run:android`.

---

## 7. Backlog / Roadmap

- Persistencia con AsyncStorage (clasificación, plantilla, presupuesto)
- Recuperación gradual de energía entre jornadas
- Goleadores asignados a jugadores específicos
- Lesiones según energía
- Pack de tienda con 3 SKU
- Cooldown anti-abuso en el anuncio recompensado
