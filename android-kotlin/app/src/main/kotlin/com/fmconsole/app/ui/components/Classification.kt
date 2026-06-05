package com.fmconsole.app.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.fmconsole.app.data.FilaClasificacion
import com.fmconsole.app.ui.theme.FmColors

@Composable
fun Classification(tabla: List<FilaClasificacion>, miEquipoId: String) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(FmColors.Surface)
            .border(1.dp, FmColors.Border)
    ) {
        // Header
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 12.dp, vertical = 8.dp)
                .border(0.dp, FmColors.Border)
        ) {
            HeaderCell("#", 0.5f)
            HeaderCell("EQUIPO", 2.5f)
            HeaderCell("PJ", 0.6f, true)
            HeaderCell("V", 0.6f, true)
            HeaderCell("E", 0.6f, true)
            HeaderCell("D", 0.6f, true)
            HeaderCell("PTS", 0.8f, true)
        }
        tabla.forEachIndexed { idx, row ->
            val yo = row.equipoId == miEquipoId
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier
                    .fillMaxWidth()
                    .background(if (yo) Color(0x14007AFF) else Color.Transparent)
                    .padding(horizontal = 12.dp, vertical = 10.dp)
            ) {
                Text("${idx + 1}", color = FmColors.TextDim, fontSize = 11.sp, modifier = Modifier.weight(0.5f))
                Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.weight(2.5f)) {
                    if (yo) {
                        Icon(Icons.Default.Star, null, tint = FmColors.Accent, modifier = Modifier.size(12.dp))
                        Spacer(Modifier.width(4.dp))
                    }
                    Text(
                        row.nombre.uppercase(),
                        color = if (yo) Color.White else FmColors.TextSoft,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
                NumCell("${row.pj}", FmColors.TextSoft, 0.6f)
                NumCell("${row.v}", FmColors.Energy, 0.6f)
                NumCell("${row.e}", FmColors.Defense, 0.6f)
                NumCell("${row.d}", FmColors.Attack, 0.6f)
                NumCell("${row.pts}", Color.White, 0.8f, big = true)
            }
        }
    }
}

@Composable
private fun RowScope.HeaderCell(text: String, weight: Float, end: Boolean = false) {
    Text(
        text,
        color = FmColors.TextDim,
        fontSize = 9.sp,
        letterSpacing = 1.5.sp,
        modifier = Modifier.weight(weight),
        textAlign = if (end) androidx.compose.ui.text.style.TextAlign.End else androidx.compose.ui.text.style.TextAlign.Start
    )
}

@Composable
private fun RowScope.NumCell(text: String, color: Color, weight: Float, big: Boolean = false) {
    Text(
        text,
        color = color,
        fontSize = if (big) 14.sp else 11.sp,
        fontWeight = if (big) FontWeight.ExtraBold else FontWeight.Normal,
        textAlign = androidx.compose.ui.text.style.TextAlign.End,
        modifier = Modifier.weight(weight)
    )
}
