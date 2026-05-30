# Football Manager · Fase 1 — PRD

## Problema original (literal)
> "Actúa como un desarrollador experto en JavaScript y videojuegos. Crea una estructura de datos en un objeto JSON local para un juego de Football Manager. Necesito 4 equipos ficticios. Cada equipo debe tener un nombre, un presupuesto inicial ($10,000,000) y una plantilla de 11 jugadores. Cada jugador debe tener: ID, Nombre, Edad, Posición (POR, DEF, MED, DEL) y 4 atributos con valores del 1 al 99: Ataque, Creación, Defensa y Energía. Por ahora, guarda estos datos en una variable local."

## Decisiones del usuario
- Alcance: estructura de datos JSON con UI sencilla de visualización (opción a)
- Idioma: Español
- Persistencia: solo variable local JS (opción a) — sin backend ni MongoDB en esta fase
- Estilo: libre — el diseñador eligió "Performance Pro" (tema oscuro)

## Arquitectura
- Frontend: React + Tailwind + Shadcn/UI + lucide-react
- Backend: no utilizado en esta fase
- Datos: `src/data/teams.js` exporta `equipos` (4 equipos × 11 jugadores) y utilidades (`getMediaJugador`, `getMediaEquipo`, `formatoMoneda`)

## Personas
- **Diseñador de juego / dev** — quiere ver la estructura de datos y validar el modelo
- **Mánager (futuro jugador)** — explora equipos y plantillas

## Requisitos centrales (estáticos)
- 4 equipos ficticios, cada uno con nombre, presupuesto $10,000,000 y 11 jugadores
- Cada jugador: id, nombre, edad, posición (POR/DEF/MED/DEL), ataque, creación, defensa, energía (1–99)
- Datos en variable local JS

## Implementado (2026-02)
- `src/data/teams.js` con 4 equipos y 44 jugadores totales, todos los atributos en escala 1–99
- Dashboard táctico en español con:
  - Sidebar selector de equipos (con media y presupuesto)
  - Header con nombre, presupuesto formateado, plantilla, ciudad y media del equipo
  - Tabla densa de plantilla con barras de atributo (rojo/azul/amarillo/verde por atributo)
  - Panel de ficha del jugador (media global + 4 atributos con barras)
  - Visor JSON colapsable con botón "Copiar"
- Tipografía Barlow Condensed + Inter, tema oscuro #0A0A0A
- `data-testid` en todos los elementos interactivos

## Backlog priorizado
### P0 (Fase 2 — siguiente prompt esperado)
- Sistema de partidos / simulación
- Pantalla de comparación de equipos
### P1
- Persistencia en MongoDB / localStorage
- Gestión de fichajes y presupuesto
### P2
- Estadísticas de temporada
- Tabla de liga
- Sustituciones y formaciones tácticas

## Next tasks
- Esperar prompt 2 del usuario para extender funcionalidad
