package com.fmconsole.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.SportsKabaddi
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
import com.fmconsole.app.data.FilaClasificacion
import com.fmconsole.app.data.Resultado
import com.fmconsole.app.domain.Formaciones
import com.fmconsole.app.ui.components.Classification
import com.fmconsole.app.ui.modals.PartidoModal
import com.fmconsole.app.ui.theme.FmColors
import com.fmconsole.app.ui.theme.FmTypography

@Composable
fun PartidoScreen(
    equipo: Equipo,
    formacionId: String,
    rival: Equipo,
    jornada: Int,
    tabla: List<FilaClasificacion>,
    miEquipoId: String,
    onTerminarPartido: (Resultado, Int, Int) -> Unit
) {
    var showModal by remember { mutableStateOf(false) }
    val formacion = Formaciones.get(formacionId)
    val miPromedio = Formaciones.promedioConFormacion(equipo.plantilla, formacionId).ajustado
    val rivalPromedio = Formaciones.promedioBase(rival.plantilla)

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 20.dp, vertical = 20.dp)
    ) {
        Text("PARTIDO", color = FmColors.Accent, style = FmTypography.Label)
        Text("Jornada ${jornada + 1}", color = Color.White, fontSize = 26.sp, fontWeight = FontWeight.ExtraBold)
        Text("Te enfrentas al rival asignado.", color = FmColors.TextDim, fontSize = 12.sp)
        Spacer(Modifier.height(16.dp))

        // Tarjeta rival
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(FmColors.Surface)
                .border(1.dp, FmColors.Border)
                .padding(16.dp)
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("RIVAL", color = FmColors.TextDim, style = FmTypography.Label)
                    Text(
                        rival.nombre.uppercase(),
                        color = Color.White,
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 20.sp
                    )
                    Text("${rival.ciudad} · ${rival.estadio}", color = FmColors.TextDim, fontSize = 11.sp)
                }
                Column(horizontalAlignment = Alignment.End) {
                    Text("MEDIA RIVAL", color = FmColors.TextDim, fontSize = 9.sp, letterSpacing = 1.5.sp)
                    Text(
                        "${(rivalPromedio.ataque + rivalPromedio.creacion + rivalPromedio.defensa + rivalPromedio.energia) / 4}",
                        color = Color.White,
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 24.sp
                    )
                }
            }
        }

        Spacer(Modifier.height(12.dp))

        // Mi setup
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(FmColors.Surface)
                .border(1.dp, FmColors.Border)
                .padding(16.dp)
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text("MI SETUP", color = FmColors.TextDim, style = FmTypography.Label, modifier = Modifier.weight(1f))
                Text(formacion.nombre, color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 22.sp)
                Spacer(Modifier.width(8.dp))
                Text(formacion.estilo.uppercase(), color = FmColors.Accent, fontSize = 10.sp, letterSpacing = 1.8.sp)
            }
            Spacer(Modifier.height(12.dp))
            Row(modifier = Modifier.fillMaxWidth()) {
                StatPill("Ataque",   miPromedio.ataque,   FmColors.Attack,  Modifier.weight(1f))
                StatPill("Creación", miPromedio.creacion, FmColors.Accent,  Modifier.weight(1f))
                StatPill("Defensa",  miPromedio.defensa,  FmColors.Defense, Modifier.weight(1f))
                StatPill("Energía",  miPromedio.energia,  FmColors.Energy,  Modifier.weight(1f))
            }
        }

        Spacer(Modifier.height(20.dp))

        Row(
            horizontalArrangement = Arrangement.Center,
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier
                .fillMaxWidth()
                .background(FmColors.Accent)
                .clickable { showModal = true }
                .padding(vertical = 22.dp)
        ) {
            Icon(Icons.Default.SportsKabaddi, null, tint = Color.White, modifier = Modifier.size(24.dp))
            Spacer(Modifier.width(12.dp))
            Text(
                "JUGAR PRÓXIMO PARTIDO",
                color = Color.White,
                fontWeight = FontWeight.ExtraBold,
                fontSize = 18.sp,
                letterSpacing = 1.sp
            )
        }
        Text(
            "Simulación de 90 minutos en vivo",
            color = FmColors.TextDim,
            fontSize = 10.sp,
            letterSpacing = 1.8.sp,
            modifier = Modifier.fillMaxWidth().padding(top = 8.dp),
            textAlign = androidx.compose.ui.text.style.TextAlign.Center
        )

        Spacer(Modifier.height(24.dp))
        Text("CLASIFICACIÓN", color = FmColors.TextDim, style = FmTypography.Label)
        Spacer(Modifier.height(8.dp))
        Classification(tabla = tabla, miEquipoId = miEquipoId)
    }

    if (showModal) {
        PartidoModal(
            miNombre = equipo.nombre,
            miPromedio = miPromedio,
            rivalNombre = rival.nombre,
            rivalPromedio = rivalPromedio,
            formacion = formacion,
            onClose = { showModal = false },
            onFinalizar = { res, gl, gv -> onTerminarPartido(res, gl, gv) }
        )
    }
}

@Composable
private fun StatPill(label: String, value: Int, color: Color, modifier: Modifier = Modifier) {
    Column(modifier = modifier, horizontalAlignment = Alignment.CenterHorizontally) {
        Text(label.uppercase(), color = FmColors.TextDim, fontSize = 9.sp, letterSpacing = 1.5.sp)
        Spacer(Modifier.height(4.dp))
        Text("$value", color = color, fontWeight = FontWeight.ExtraBold, fontSize = 22.sp)
    }
}
