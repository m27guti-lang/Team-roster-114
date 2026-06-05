# FM Console · Android (Kotlin + Jetpack Compose)

Port nativo de Football Manager Console a Android usando **Kotlin** +
**Jetpack Compose**. Replica la app web 1:1: 4 equipos × 11 jugadores,
4 pestañas (Plantilla / Tácticas / Mercado / Partido), simulación de
partido en vivo con coroutines, anuncio recompensado simulado, compra
in-app simulada y clasificación persistente en memoria.

## Estructura

```
android-kotlin/
├── build.gradle.kts                # Plugins de root
├── settings.gradle.kts             # Inclusión del módulo :app
├── gradle.properties
└── app/
    ├── build.gradle.kts            # Plugins + dependencias Compose
    └── src/main/
        ├── AndroidManifest.xml
        ├── res/values/themes.xml
        └── kotlin/com/fmconsole/app/
            ├── MainActivity.kt
            ├── data/
            │   ├── Models.kt              # Jugador, Equipo, Promedio, …
            │   └── TeamsRepository.kt     # Datos de los 4 equipos
            ├── domain/
            │   ├── Formaciones.kt         # 4-4-2 / 4-3-3 / 3-5-2 + bonus
            │   ├── FreeAgents.kt          # Generador de agentes libres
            │   └── MatchEngine.kt         # Motor de simulación 90'
            └── ui/
                ├── FootballManagerViewModel.kt   # Estado central + acciones
                ├── MobileApp.kt                  # Composable raíz
                ├── theme/Theme.kt                # Colors / typography
                ├── components/
                │   ├── TeamSelector.kt
                │   ├── MobileTopBar.kt
                │   ├── BottomNav.kt
                │   ├── AdBanner.kt               # AdMob simulado
                │   ├── Classification.kt
                │   └── Atoms.kt                  # AttrBar, PositionPill
                ├── screens/
                │   ├── PlantillaScreen.kt
                │   ├── TacticasScreen.kt
                │   ├── MercadoScreen.kt
                │   └── PartidoScreen.kt
                └── modals/
                    ├── PartidoModal.kt           # Simulación live + log
                    ├── RewardedAdModal.kt        # Video recompensado
                    └── IAPModal.kt               # Compra in-app
```

## Arquitectura

- **`FootballManagerViewModel`** mantiene `FmUiState` como `StateFlow`
  inmutable. Equivale a `useFootballManager()` del web.
- **Composables** observan el estado con `collectAsState()` y son puros.
- **Bucles del partido / anuncios / IAP** se implementan con
  `LaunchedEffect` + `delay`. Cuando un Composable sale de composición
  (cierre del modal, navegación, rotación), la corutina se cancela
  automáticamente → **cero fugas de memoria**.
- **`MatchEngine`** y **`FreeAgents`** son objetos puros sin estado
  Android: 100 % portables a otras plataformas Kotlin (KMP, Desktop).

## Cómo compilar

1. Abre la carpeta `android-kotlin/` en Android Studio Hedgehog (o superior).
2. Sync Gradle.
3. Run `app` en un emulador o dispositivo (minSdk = 24).

> Las fuentes Barlow Condensed / Inter del web se sustituyen por
> `FontFamily.SansSerif`. Para igualar el look, descarga los `.ttf` en
> `res/font/` y usa `FontFamily(Font(R.font.barlow_condensed_extrabold))`.

## Cómo extender a producción

| Simulado actualmente            | Reemplazo real                                |
| ------------------------------- | --------------------------------------------- |
| `AdBanner` (estático)           | `com.google.android.gms:play-services-ads` → `AdView` |
| `RewardedAdModal` (mock)        | `RewardedAd.load(...)` + callbacks reales     |
| `IAPModal` (mock)               | Google Play Billing Library (`BillingClient`) |
| Estado en memoria               | Room + DataStore                              |
| Snackbar para toasts            | (ya es nativo)                                |

Los hooks de fases (LOADING/PLAYING/DONE para anuncio; CONFIRM/PROCESSING/SUCCESS para IAP) están diseñados para mapearse 1:1 con los callbacks reales de AdMob y Billing.
