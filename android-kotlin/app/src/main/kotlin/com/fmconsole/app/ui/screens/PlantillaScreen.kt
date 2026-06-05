package com.fmconsole.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.BatteryFull
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.fmconsole.app.data.Equipo
import com.fmconsole.app.data.POSICION_LABEL
import com.fmconsole.app.data.mediaJugador
import com.fmconsole.app.ui.components.AttrBar
import com.fmconsole.app.ui.components.PositionPill
import com.fmconsole.app.ui.modals.RewardedAdModal
import com.fmconsole.app.ui.theme.FmColors
import com.fmconsole.app.ui.theme.FmTypography

@Composable
fun PlantillaScreen(equipo: Equipo, onRecargarEnergia: () -> Unit) {
    var showAd by remember { mutableStateOf(false) }
    val energiaPromedio = equipo.plantilla.map { it.energia }.average().toInt()

    LazyColumn(modifier = Modifier.fillMaxSize()) {
        item {
            Column(modifier = Modifier.padding(horizontal = 20.dp, vertical = 20.dp)) {
                Text("PLANTILLA", color = FmColors.Accent, style = FmTypography.Label)
                Text(
                    "${equipo.plantilla.size} JUGADORES",
                    color = Color.White,
                    fontSize = 26.sp,
                    fontWeight = FontWeight.ExtraBold
                )
                Text(
                    "Energía en tiempo real para decidir titulares y suplentes.",
                    color = FmColors.TextDim,
                    fontSize = 12.sp
                )
            }

            Column(
                modifier = Modifier
                    .padding(horizontal = 20.dp)
                    .fillMaxWidth()
                    .background(FmColors.Surface)
                    .border(1.dp, FmColors.Border)
                    .padding(16.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        modifier = Modifier
                            .size(40.dp)
                            .background(Color(0x1A34C759))
                            .border(1.dp, Color(0x4D34C759)),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(Icons.Default.BatteryFull, null, tint = FmColors.Energy)
                    }
                    Spacer(Modifier.width(12.dp))
                    Column {
                        Text("ENERGÍA MEDIA DEL EQUIPO",
                            color = FmColors.TextDim,
                            fontSize = 10.sp,
                            letterSpacing = 1.8.sp)
                        Text(
                            "$energiaPromedio",
                            color = FmColors.forEnergy(energiaPromedio),
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 22.sp
                        )
                    }
                }
                Spacer(Modifier.height(16.dp))
                Row(
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(FmColors.Energy)
                        .clickable { showAd = true }
                        .padding(vertical = 12.dp)
                ) {
                    Icon(Icons.Default.PlayArrow, null, tint = Color.Black, modifier = Modifier.size(14.dp))
                    Spacer(Modifier.width(8.dp))
                    Text(
                        "VER ANUNCIO PARA RECUPERAR ENERGÍA",
                        color = Color.Black,
                        fontWeight = FontWeight.Bold,
                        fontSize = 11.sp,
                        letterSpacing = 1.8.sp
                    )
                }
            }
            Spacer(Modifier.height(12.dp))
        }

        items(equipo.plantilla, key = { it.id }) { j ->
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier
                    .fillMaxWidth()
                    .background(FmColors.Surface)
                    .padding(horizontal = 20.dp, vertical = 12.dp)
            ) {
                PositionPill(j.posicion, FmColors.forPos(j.posicion))
                Spacer(Modifier.width(12.dp))
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        j.nombre.uppercase(),
                        color = Color.White,
                        fontWeight = FontWeight.Bold,
                        fontSize = 14.sp
                    )
                    Text(
                        "${POSICION_LABEL[j.posicion]} · ${j.edad} años · Media ${mediaJugador(j)}",
                        color = FmColors.TextDim,
                        fontSize = 11.sp
                    )
                }
                Column(modifier = Modifier.width(96.dp), horizontalAlignment = Alignment.End) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text("ENERGÍA", color = FmColors.TextDim, fontSize = 9.sp, letterSpacing = 1.5.sp)
                        Spacer(Modifier.width(6.dp))
                        Text("${j.energia}", color = FmColors.forEnergy(j.energia), fontSize = 13.sp)
                    }
                    Spacer(Modifier.height(4.dp))
                    AttrBar(value = j.energia, color = FmColors.forEnergy(j.energia))
                }
            }
        }
    }

    if (showAd) {
        RewardedAdModal(
            onClose = { showAd = false },
            onReward = { onRecargarEnergia() },
            recompensa = "Energía de toda tu plantilla restaurada al 100%."
        )
    }
}
