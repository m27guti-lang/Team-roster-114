# Football Manager · PRD

## Problema original (Fase 1, literal)
> "Actúa como un desarrollador experto en JavaScript y videojuegos. Crea una estructura de datos en un objeto JSON local para un juego de Football Manager. Necesito 4 equipos ficticios. Cada equipo debe tener un nombre, un presupuesto inicial ($10,000,000) y una plantilla de 11 jugadores. Cada jugador debe tener: ID, Nombre, Edad, Posición (POR, DEF, MED, DEL) y 4 atributos con valores del 1 al 99: Ataque, Creación, Defensa y Energía. Por ahora, guarda estos datos en una variable local."

## Problema Fase 2 (literal)
> "Utilizando la base de datos anterior, crea una interfaz móvil limpia basada en una barra de navegación inferior con 4 pestañas: Plantilla (lista de mis 11 jugadores con sus posiciones y niveles de Energía); Tácticas (selector entre 3 alineaciones 4-4-2, 4-3-3, 3-5-2 que afecte los atributos globales); Mercado (3 jugadores libres generados al azar que pueda fichar si tengo presupuesto); Partido (botón grande 'Jugar Próximo Partido')."

## Decisiones del usuario
### Fase 1
- Estructura JSON + UI sencilla, Español, solo variable local, estilo libre
### Fase 2
- Selector inicial de equipo (b)
- Bonus tácticos temáticos (a)
- Pantalla completa de partido se difiere a Fase 3 (c) → botón actual abre modal "Próximamente en Fase 3"
- App móvil reemplaza el dashboard desktop (b)

## Arquitectura
- Frontend: React + Tailwind + Shadcn/UI + lucide-react + sonner (toasts)
- Backend: no utilizado
- Datos: `src/data/teams.js` (estructura inmutable base)
- Estado en cliente: `src/pages/MobileApp.jsx` (clona el equipo al seleccionarlo, mantiene `presupuesto`, `formacionId`, `mercado`)
- Lógica de tácticas: `src/lib/formaciones.js` (`promedioConFormacion`)
- Generador de agentes libres: `src/lib/freeAgents.js`

## Personas
- **Mánager móvil** — gestiona plantilla, tácticas, fichajes y partido desde el teléfono

## Implementado
### Fase 1 (2026-02)
- `src/data/teams.js`: 4 equipos × 11 jugadores, presupuesto $10,000,000, atributos 1–99
- (Dashboard desktop reemplazado en Fase 2)

### Fase 2 (2026-02)
- Pantalla de selección de equipo al iniciar
- TopBar móvil con nombre del equipo, presupuesto y botón "Cambiar"
- Bottom-nav fijo con 4 pestañas: Plantilla / Tácticas / Mercado / Partido
- **Plantilla**: lista de 11 jugadores con posición codificada por color, edad, media y barra de Energía (verde/amarillo/rojo según nivel)
- **Tácticas**: 3 tarjetas seleccionables (4-4-2, 4-3-3, 3-5-2). Cada formación aplica bonus temáticos a los atributos globales (Ataque/Creación/Defensa/Energía) con visualización de delta (+/–)
- **Mercado**: 3 agentes libres generados aleatoriamente con perfil sesgado por posición, precio según edad y media. Botón "Fichar" deshabilitado si el presupuesto es insuficiente. Botón "Refrescar" para regenerar el mercado. Toasts sonner para feedback.
- **Partido**: tarjeta de setup táctico actual + botón grande "Jugar Próximo Partido". Click → modal "Próximamente en Fase 3" con lectura previa (mejor atributo).
- Bottom nav levantado 64px en mobile para no chocar con el badge "Made with Emergent"

### Fase 3 (2026-02)
- Motor de partido `src/lib/matchEngine.js`: 9 ventanas de 10 minutos. En cada ventana compara `Ataque + rand` contra `Defensa + rand` del rival (y simétrico). Genera narración (goles, ocasiones, neutros) y resultado final.
- Modal de partido en vivo `PartidoModal.jsx`: marcador en tiempo real, barra de progreso de 90', log con eventos revelados cada 700ms, botón "Saltar al final".
- Rival rotativo entre los otros 3 equipos según la jornada actual.
- Clasificación con PJ/V/E/D/Pts y mi equipo destacado (componente `Classification.jsx`).
- Tras el partido (al cerrar): −10 energía a toda mi plantilla (clamp 1–99), +3/+1/+0 puntos a mi equipo y al rival según resultado, jornada avanza, toast con resumen.

### Fase 4 (2026-02 · Monetización)
- **AdBanner.jsx**: banner publicitario estático simulado (AdMob mock) fijo encima del bottom-nav, visible en todas las pestañas. Brand ficticia "Energy Boost Pro" + CTA "Probar".
- **RewardedAdModal.jsx**: simulación completa de vídeo recompensado: fase LOADING (1.1s) → PLAYING con countdown de 5s y barra de progreso → DONE con "¡Recompensa otorgada!". Botón "Ver anuncio para recuperar Energía" en pestaña Plantilla; al reclamar la recompensa, restablece la energía de los 11 jugadores a 100.
- **IAPModal.jsx**: simulación de compra in-app con 3 fases (CONFIRM → PROCESSING 1.8s → SUCCESS). Tarjeta de tienda dorada en Mercado: "+5.000.000 US$ por $4.99". Al confirmar, suma 5M al presupuesto del equipo.
- Toasts de feedback tras cada acción de monetización.

## Backlog priorizado
### P0 (Fase 5 — esperada)
- Persistencia en localStorage para que clasificación, jornada, plantilla y presupuesto sobrevivan al refresh
- Recuperación gradual de energía entre jornadas (alternativa al anuncio recompensado)
### P1
- Detalle de partido: goleadores específicos por jugador (estilo "estrella de la jornada")
- Lesiones (probabilidad si energía baja)
- Liguilla completa (todos contra todos, no solo rival rotativo)
- Pack de tienda con varios SKU ($1.99 / $4.99 / $9.99)
### P2
- Estadísticas individuales acumuladas
- Editor de XI titular vs suplentes
- Frecuencia/cooldown del anuncio recompensado (anti-abuso)

## Next tasks
- Esperar prompt 5 del usuario (probablemente persistencia o sistema de recuperación)
