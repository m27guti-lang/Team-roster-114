package com.fmconsole.app.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

// Barra horizontal estilo "attr-bar" del web. Color y % configurables.
@Composable
fun AttrBar(value: Int, color: Color, height: Int = 6, modifier: Modifier = Modifier) {
    val pct = value.coerceIn(0, 100) / 100f
    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(height.dp)
            .background(Color(0x10FFFFFF))
    ) {
        Box(
            modifier = Modifier
                .fillMaxHeight()
                .fillMaxWidth(pct)
                .background(color)
        )
    }
}

// "Pill" de posición con bordes superior/inferior coloreados.
@Composable
fun PositionPill(pos: String, color: Color) {
    Box(
        modifier = Modifier
            .width(36.dp)
            .height(22.dp)
            .background(Color.Transparent),
        contentAlignment = androidx.compose.ui.Alignment.Center
    ) {
        Box(
            modifier = Modifier
                .matchParentSize()
                .background(Color.Transparent)
        )
        androidx.compose.material3.Text(
            pos,
            color = color,
            fontSize = 10.sp,
            fontWeight = androidx.compose.ui.text.font.FontWeight.Bold,
            letterSpacing = 1.sp
        )
        // top + bottom borders
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(1.dp)
                .background(color)
                .align(androidx.compose.ui.Alignment.TopStart)
        )
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(1.dp)
                .background(color)
                .align(androidx.compose.ui.Alignment.BottomStart)
        )
    }
}

// Helpers de unidades
private val Int.sp get() = androidx.compose.ui.unit.TextUnit(this.toFloat(), androidx.compose.ui.unit.TextUnitType.Sp)
