package com.fmconsole.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.fmconsole.app.data.Equipo
import com.fmconsole.app.data.Promedio
import com.fmconsole.app.domain.Formaciones
import com.fmconsole.app.ui.components.AttrBar
import com.fmconsole.app.ui.theme.FmColors
import com.fmconsole.app.ui.theme.FmTypography

@Composable
fun TacticasScreen(equipo: Equipo, formacionId: String, onChangeFormacion: (String) -> Unit) {
    val ajuste = Formaciones.promedioConFormacion(equipo.plantilla, formacionId)

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 20.dp, vertical = 20.dp)
    ) {
        Text("TÁCTICAS", color = FmColors.Accent, style = FmTypography.Label)
        Text("Alineación", color = Color.White, fontSize = 26.sp, fontWeight = FontWeight.ExtraBold)
        Text(
            "Cada formación reconfigura los atributos globales del equipo.",
            color = FmColors.TextDim,
            fontSize = 12.sp
        )
        Spacer(Modifier.height(16.dp))

        Formaciones.ALL.forEach { f ->
            val activo = f.id == formacionId
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(bottom = 8.dp)
                    .background(if (activo) Color(0x14007AFF) else FmColors.Surface)
                    .border(1.dp, if (activo) FmColors.Accent else FmColors.Border)
                    .clickable { onChangeFormacion(f.id) }
                    .padding(horizontal = 16.dp, vertical = 12.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        f.nombre,
                        color = Color.White,
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 22.sp,
                        modifier = Modifier.weight(1f)
                    )
                    Text(
                        f.estilo.uppercase(),
                        color = if (activo) FmColors.Accent else FmColors.TextDim,
                        fontSize = 10.sp,
                        letterSpacing = 1.8.sp
                    )
                }
                Text(f.descripcion, color = FmColors.TextDim, fontSize = 11.sp)
            }
        }

        Spacer(Modifier.height(16.dp))
        Text("ATRIBUTOS GLOBALES", color = FmColors.TextDim, style = FmTypography.Label)
        Spacer(Modifier.height(8.dp))

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(FmColors.Surface)
                .border(1.dp, FmColors.Border)
                .padding(16.dp)
        ) {
            AttrCompare("Ataque",   FmColors.Attack,  ajuste.base.ataque,   ajuste.ajustado.ataque,   ajuste.bonus.ataque)
            AttrCompare("Creación", FmColors.Accent,  ajuste.base.creacion, ajuste.ajustado.creacion, ajuste.bonus.creacion)
            AttrCompare("Defensa",  FmColors.Defense, ajuste.base.defensa,  ajuste.ajustado.defensa,  ajuste.bonus.defensa)
            AttrCompare("Energía",  FmColors.Energy,  ajuste.base.energia,  ajuste.ajustado.energia,  ajuste.bonus.energia)
        }
    }
}

@Composable
private fun AttrCompare(label: String, color: Color, base: Int, ajustado: Int, delta: Int) {
    Column(modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(label.uppercase(),
                color = FmColors.TextSoft,
                fontSize = 11.sp,
                letterSpacing = 1.8.sp,
                modifier = Modifier.weight(1f))
            Text("$base", color = FmColors.TextDim, fontSize = 11.sp)
            Spacer(Modifier.width(8.dp))
            Text("→", color = FmColors.TextDim)
            Spacer(Modifier.width(8.dp))
            Text("$ajustado", color = color, fontWeight = FontWeight.ExtraBold, fontSize = 18.sp)
            Spacer(Modifier.width(8.dp))
            val deltaColor = when {
                delta > 0 -> FmColors.Energy
                delta < 0 -> FmColors.Attack
                else -> FmColors.TextDim
            }
            Text(
                if (delta > 0) "+$delta" else "$delta",
                color = deltaColor,
                fontSize = 11.sp
            )
        }
        Spacer(Modifier.height(6.dp))
        AttrBar(value = ajustado, color = color)
    }
}

@Suppress("unused")
private fun signedDelta(p: Promedio) = p // marcador para evitar warnings
