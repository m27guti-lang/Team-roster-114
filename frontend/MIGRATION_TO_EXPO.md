# Migración a React Native / Expo

Este documento detalla los pasos exactos para convertir el código web en
una app **Expo SDK 51+** lista para publicar en App Store / Play Store.

> La arquitectura del proyecto fue diseñada para que esta migración sea
> mecánica: la lógica de negocio ya está aislada en `src/hooks/` y `src/lib/`
> y se reutiliza al 100 % sin modificaciones.

---

## Paso 1 · Crear el proyecto Expo

```bash
npx create-expo-app football-manager --template blank
cd football-manager
```

Instala dependencias equivalentes:

```bash
# Estilos (recomendado: NativeWind para mantener clases tipo Tailwind)
yarn add nativewind
yarn add -D tailwindcss@3.3.2

# Iconos
yarn add lucide-react-native react-native-svg

# Toasts
yarn add react-native-toast-message

# Navegación (opcional si quieres rutas anidadas)
yarn add @react-navigation/native @react-navigation/bottom-tabs
yarn add react-native-screens react-native-safe-area-context

# Persistencia (cuando se implemente)
yarn add @react-native-async-storage/async-storage

# Fuentes
yarn add expo-font @expo-google-fonts/barlow-condensed @expo-google-fonts/inter
```

---

## Paso 2 · Copiar los módulos portables

Copia **sin modificaciones**:

```
src/data/        →  app/data/
src/lib/         →  app/lib/
src/hooks/       →  app/hooks/
```

Estos archivos NO usan DOM, Tailwind ni componentes React específicos del
web; son JavaScript puro + React hooks estándar.

> Si tu Expo template usa la convención `src/` puedes copiarlos a `src/`
> directamente. Lo importante es respetar los alias.

Actualiza el `babel.config.js` para soportar el alias `@/`:

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      ["module-resolver", {
        alias: { "@": "./src" },
      }],
      "nativewind/babel",
    ],
  };
};
```

---

## Paso 3 · Reescribir los componentes presentacionales

Tabla de conversión:

| Web                                | React Native                          |
| ---------------------------------- | ------------------------------------- |
| `<div>`                            | `<View>`                              |
| `<p>`, `<span>`                    | `<Text>`                              |
| `<button onClick={fn}>`            | `<Pressable onPress={fn}>`            |
| `<ul>` / `<li>`                    | `<FlatList>` o `<View>` + `.map()`    |
| `<ScrollArea>` / scroll por CSS    | `<ScrollView>`                        |
| `className="..."`                  | `style={styles.x}` o `tw` (NativeWind) |
| `setTimeout` / `clearTimeout`      | **igual** — ya son APIs estándar      |
| `import { Icon } from "lucide-react"` | `import { Icon } from "lucide-react-native"` |
| `toast.success(...)`               | `Toast.show({ type: "success", ... })`|

### Ejemplo · `BottomNav.jsx` portado

```jsx
import { Pressable, View, Text, StyleSheet } from "react-native";
import { Users, Crosshair, Store, Swords } from "lucide-react-native";

const TABS = [
  { id: "plantilla", label: "Plantilla", icon: Users },
  { id: "tacticas",  label: "Tácticas",  icon: Crosshair },
  { id: "mercado",   label: "Mercado",   icon: Store },
  { id: "partido",   label: "Partido",   icon: Swords },
];

export default function BottomNav({ active, onChange }) {
  return (
    <View style={styles.nav}>
      {TABS.map((t) => {
        const Icon = t.icon;
        const activo = t.id === active;
        return (
          <Pressable
            key={t.id}
            onPress={() => onChange(t.id)}
            style={styles.tab}
          >
            <Icon size={20} color={activo ? "#007AFF" : "#71717A"} />
            <Text style={[styles.label, activo && styles.labelActive]}>
              {t.label.toUpperCase()}
            </Text>
            {activo && <View style={styles.activeBar} />}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: { flexDirection: "row", backgroundColor: "#0A0A0A",
         borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.1)" },
  tab: { flex: 1, alignItems: "center", paddingVertical: 12 },
  label: { fontSize: 10, letterSpacing: 1.8, color: "#71717A",
           textTransform: "uppercase", marginTop: 4 },
  labelActive: { color: "#fff" },
  activeBar: { position: "absolute", top: 0, width: 32, height: 2,
               backgroundColor: "#007AFF" },
});
```

---

## Paso 4 · Adaptar el árbol de pantallas

En lugar de tabs renderizadas condicionalmente en `MobileApp.jsx`, usa
`@react-navigation/bottom-tabs`:

```jsx
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Plantilla" component={PlantillaScreen} />
        <Tab.Screen name="Tácticas"  component={TacticasScreen} />
        <Tab.Screen name="Mercado"   component={MercadoScreen} />
        <Tab.Screen name="Partido"   component={PartidoScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
```

Para compartir el estado global del juego (`useFootballManager`), envuelve
el `NavigationContainer` en un `<FootballManagerProvider>` que llama al
hook y expone state/actions por Context. La conversión es trivial:

```jsx
const FMContext = createContext(null);
export const FootballManagerProvider = ({ children }) => {
  const value = useFootballManager();
  return <FMContext.Provider value={value}>{children}</FMContext.Provider>;
};
export const useFM = () => useContext(FMContext);
```

---

## Paso 5 · Sustitutos nativos para integraciones reales

Cuando estés listo para producción real (no más simulación):

| Simulado actualmente            | Reemplazo nativo recomendado                      |
| ------------------------------- | ------------------------------------------------- |
| `AdBanner.jsx` (estático)       | `react-native-google-mobile-ads` → `BannerAd`     |
| `RewardedAdModal.jsx` (mock)    | `react-native-google-mobile-ads` → `RewardedAd`   |
| `IAPModal.jsx` (mock)           | `expo-in-app-purchases` o `react-native-iap`      |
| Estado en memoria               | `@react-native-async-storage/async-storage`       |
| Toasts `sonner`                 | `react-native-toast-message`                      |

> Importante: las máquinas de estado (`useRewardedAd`, `useIAP`) ya están
> diseñadas con las mismas fases que exponen las SDKs reales de AdMob
> e IAP — solo cambia el origen de los eventos (callbacks de SDK en lugar
> de `setTimeout`).

---

## Paso 6 · Fuentes y tema oscuro

```jsx
import { useFonts, BarlowCondensed_800ExtraBold } from "@expo-google-fonts/barlow-condensed";
import { Inter_400Regular, Inter_700Bold } from "@expo-google-fonts/inter";

const [loaded] = useFonts({
  BarlowCondensed_800ExtraBold,
  Inter_400Regular,
  Inter_700Bold,
});
if (!loaded) return null;
```

Color base de la app: `#0A0A0A`. Acentos:
- Ataque `#FF3B30` · Creación `#007AFF` · Defensa `#FFCC00` · Energía `#34C759`

---

## Paso 7 · Build y publicación

```bash
npx expo prebuild
eas build --platform ios
eas build --platform android
eas submit --platform ios
eas submit --platform android
```

Configura `app.json` con tu `bundleIdentifier` (iOS) y `package` (Android),
añade los iconos y splash screens, y declara los permisos necesarios para
AdMob/IAP en `app.json`:

```json
{
  "expo": {
    "ios": { "bundleIdentifier": "com.tudominio.fmconsole" },
    "android": { "package": "com.tudominio.fmconsole" }
  }
}
```

---

## Checklist final antes de producción

- [ ] Migrar `useFootballManager` a Context
- [ ] Reescribir 13 componentes presentacionales con `View/Text/Pressable`
- [ ] Sustituir mocks de AdMob/IAP por SDKs reales
- [ ] Añadir AsyncStorage para persistencia
- [ ] Configurar `app.json` con identificadores y permisos
- [ ] Probar en dispositivo físico (iOS + Android)
- [ ] `eas build` y submit a las stores
