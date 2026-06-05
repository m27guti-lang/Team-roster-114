package com.fmconsole.app.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Shield
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.fmconsole.app.data.Equipo
import com.fmconsole.app.data.formatoMoneda
import com.fmconsole.app.ui.theme.FmColors
import com.fmconsole.app.ui.theme.FmTypography

@Composable
fun MobileTopBar(equipo: Equipo, onChangeTeam: () -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(FmColors.Bg)
            .border(width = 1.dp, color = FmColors.BorderSoft)
            .padding(horizontal = 20.dp, vertical = 16.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
                modifier = Modifier
                    .size(36.dp)
                    .background(Color(0x26007AFF))
                    .border(1.dp, Color(0x66007AFF)),
                contentAlignment = Alignment.Center
            ) {
                Icon(Icons.Default.Shield, null, tint = FmColors.Accent)
            }
            Spacer(Modifier.width(12.dp))
            Column(modifier = Modifier.weight(1f)) {
                Text("MI EQUIPO", color = FmColors.TextDim, style = FmTypography.Label.copy(fontSize = 9.sp))
                Text(
                    equipo.nombre.uppercase(),
                    color = Color.White,
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 15.sp
                )
            }
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier
                    .border(1.dp, FmColors.Border)
                    .clickable { onChangeTeam() }
                    .padding(horizontal = 10.dp, vertical = 6.dp)
            ) {
                Icon(Icons.Default.Refresh, null, tint = FmColors.TextSoft, modifier = Modifier.size(12.dp))
                Spacer(Modifier.width(6.dp))
                Text("CAMBIAR", color = FmColors.TextSoft, fontSize = 10.sp, letterSpacing = 2.sp)
            }
        }
        Spacer(Modifier.height(8.dp))
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            Text("PRESUPUESTO", color = FmColors.TextDim, style = FmTypography.Label)
            Text(
                formatoMoneda(equipo.presupuesto),
                color = FmColors.Energy,
                fontSize = 13.sp,
                fontWeight = FontWeight.Medium
            )
        }
    }
}
