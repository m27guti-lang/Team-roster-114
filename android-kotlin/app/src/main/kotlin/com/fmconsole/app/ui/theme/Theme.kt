package com.fmconsole.app.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

// Paleta de la app (idéntica a la versión web)
object FmColors {
    val Bg          = Color(0xFF0A0A0A)
    val Surface     = Color(0xFF141414)
    val Border      = Color(0x1AFFFFFF) // rgba(255,255,255,0.1)
    val BorderSoft  = Color(0x0DFFFFFF)
    val TextDim     = Color(0xFF71717A)
    val TextSoft    = Color(0xFFA1A1AA)

    val Accent      = Color(0xFF007AFF) // azul (Creación / acciones)
    val Attack      = Color(0xFFFF3B30) // rojo
    val Defense     = Color(0xFFFFCC00) // amarillo
    val Energy      = Color(0xFF34C759) // verde

    fun forPos(pos: String): Color = when (pos) {
        "POR" -> Defense
        "DEF" -> Energy
        "MED" -> Accent
        "DEL" -> Attack
        else  -> TextDim
    }

    fun forEnergy(e: Int): Color = when {
        e >= 85 -> Energy
        e >= 70 -> Defense
        else    -> Attack
    }
}

// Sustituye las fuentes web Barlow Condensed / Inter. En producción
// añade los .ttf en res/font/ y crea FontFamily(Font(R.font.barlow...)).
object FmTypography {
    val Display = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.ExtraBold,
        letterSpacing = (-0.5).sp
    )
    val Body = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal
    )
    val Label = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = 11.sp,
        letterSpacing = 2.sp
    )
}

@Composable
fun FMConsoleTheme(
    @Suppress("UNUSED_PARAMETER") darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val colors = darkColorScheme(
        background = FmColors.Bg,
        surface = FmColors.Surface,
        primary = FmColors.Accent,
        onBackground = Color.White,
        onSurface = Color.White
    )
    MaterialTheme(colorScheme = colors, content = content)
}
