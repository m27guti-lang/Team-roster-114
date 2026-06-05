package com.fmconsole.app.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowForward
import androidx.compose.material.icons.filled.Shield
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.material3.Icon
import com.fmconsole.app.data.Equipo
import com.fmconsole.app.data.formatoMoneda
import com.fmconsole.app.domain.media
import com.fmconsole.app.ui.theme.FmColors
import com.fmconsole.app.ui.theme.FmTypography

@Composable
fun TeamSelector(equipos: List<Equipo>, onSelect: (String) -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(FmColors.Bg)
            .padding(horizontal = 24.dp, vertical = 56.dp)
    ) {
        Text(
            "BIENVENIDO, MÁNAGER",
            color = FmColors.Accent,
            style = FmTypography.Label
        )
        Spacer(Modifier.height(8.dp))
        Text(
            "Elige tu\nequipo",
            color = Color.White,
            fontSize = 44.sp,
            fontWeight = FontWeight.ExtraBold,
            lineHeight = 44.sp
        )
        Spacer(Modifier.height(12.dp))
        Text(
            "Tomarás el control de la plantilla, las tácticas y el presupuesto.",
            color = FmColors.TextSoft,
            fontSize = 13.sp,
            lineHeight = 18.sp
        )

        Spacer(Modifier.height(28.dp))

        LazyColumn(verticalArrangement = Arrangement.spacedBy(12.dp)) {
            items(equipos, key = { it.id }) { eq ->
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(FmColors.Surface)
                        .border(1.dp, FmColors.Border)
                        .clickable { onSelect(eq.id) }
                        .padding(horizontal = 16.dp, vertical = 14.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .size(40.dp)
                            .background(Color(0x14FFFFFF))
                            .border(BorderStroke(1.dp, FmColors.Border)),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(Icons.Default.Shield, null, tint = FmColors.TextSoft)
                    }
                    Spacer(Modifier.width(12.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            eq.nombre.uppercase(),
                            color = Color.White,
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 15.sp
                        )
                        Text(
                            "${eq.ciudad} · ${eq.estadio}",
                            color = FmColors.TextDim,
                            fontSize = 11.sp
                        )
                        Row {
                            Text("Media ${eq.media()}", color = FmColors.TextSoft, fontSize = 11.sp)
                            Spacer(Modifier.width(12.dp))
                            Text(formatoMoneda(eq.presupuesto), color = FmColors.TextDim, fontSize = 11.sp)
                        }
                    }
                    Icon(Icons.Default.ArrowForward, null, tint = FmColors.TextDim)
                }
            }
        }
    }
}
