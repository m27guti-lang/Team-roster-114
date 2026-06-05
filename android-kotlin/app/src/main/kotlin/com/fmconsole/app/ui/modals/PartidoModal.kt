package com.fmconsole.app.ui.modals

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.Mood
import androidx.compose.material.icons.filled.SentimentDissatisfied
import androidx.compose.material.icons.filled.FastForward
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.fmconsole.app.data.EventoPartido
import com.fmconsole.app.data.Formacion
import com.fmconsole.app.data.PartidoSimulado
import com.fmconsole.app.data.Promedio
import com.fmconsole.app.data.Resultado
import com.fmconsole.app.domain.MatchEngine
import com.fmconsole.app.ui.components.AttrBar
import com.fmconsole.app.ui.theme.FmColors
import kotlinx.coroutines.delay

private const val TICK_MS = 700L

/**
 * Modal de simulación en vivo del partido. El bucle se implementa con
 * `LaunchedEffect` + `delay`: cuando el composable sale de composición
 * (cierre del modal, navegación), la coroutine se cancela automáticamente
 * → cero fugas de memoria.
 */
@Composable
fun PartidoModal(
    miNombre: String,
    miPromedio: Promedio,
    rivalNombre: String,
    rivalPromedio: Promedio,
    formacion: Formacion,
    onClose: () -> Unit,
    onFinalizar: (Resultado, Int, Int) -> Unit
) {
    val partido = remember {
        MatchEngine.simular(miNombre, miPromedio, rivalNombre, rivalPromedio)
    }
    var revealedCount by remember { mutableStateOf(0) }
    var running by remember { mutableStateOf(true) }
    var notified by remember { mutableStateOf(false) }

    LaunchedEffect(running, revealedCount) {
        if (!running) return@LaunchedEffect
        if (revealedCount >= partido.eventos.size) {
            running = false
            return@LaunchedEffect
        }
        delay(TICK_MS)
        revealedCount += 1
    }

    val revealed = partido.eventos.take(revealedCount)
    val last = revealed.lastOrNull()
    val finished = !running && revealedCount >= partido.eventos.size

    LaunchedEffect(finished) {
        if (finished && !notified) {
            notified = true
            onFinalizar(partido.resultado, partido.golesLocal, partido.golesVisitante)
        }
    }

    Dialog(
        onDismissRequest = onClose,
        properties = DialogProperties(usePlatformDefaultWidth = false, dismissOnClickOutside = false)
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .background(Color(0xCC000000))
                .padding(16.dp),
            verticalArrangement = Arrangement.Center
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(FmColors.Bg)
                    .border(1.dp, FmColors.Border)
            ) {
                MatchScoreboard(
                    miNombre, rivalNombre, formacion,
                    golesLocal = last?.golesLocal ?: 0,
                    golesVisitante = last?.golesVisitante ?: 0,
                    minuto = last?.minuto ?: 0,
                    onClose = onClose
                )

                LazyColumn(
                    modifier = Modifier
                        .fillMaxWidth()
                        .heightIn(min = 240.dp, max = 360.dp)
                        .background(FmColors.Bg)
                        .padding(horizontal = 20.dp, vertical = 12.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp),
                    reverseLayout = false
                ) {
                    items(revealed, key = { it.id }) { ev -> LogEvent(ev) }
                }

                MatchFooter(
                    finished = finished,
                    resultado = partido.resultado,
                    onSkip = {
                        revealedCount = partido.eventos.size
                        running = false
                    },
                    onClose = onClose
                )
            }
        }
    }
}

@Composable
private fun MatchScoreboard(
    miNombre: String, rivalNombre: String, formacion: Formacion,
    golesLocal: Int, golesVisitante: Int, minuto: Int, onClose: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(FmColors.Surface)
            .padding(20.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text("EN VIVO", color = FmColors.Accent, fontSize = 11.sp, letterSpacing = 2.sp, modifier = Modifier.weight(1f))
            Icon(
                Icons.Default.Close, null, tint = FmColors.TextDim,
                modifier = Modifier
                    .size(20.dp)
                    .clickable { onClose() }
            )
        }
        Spacer(Modifier.height(8.dp))
        Row(verticalAlignment = Alignment.CenterVertically) {
            Column(modifier = Modifier.weight(1f)) {
                Text("LOCAL", color = FmColors.TextDim, fontSize = 9.sp, letterSpacing = 1.5.sp)
                Text(miNombre.uppercase(), color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 12.sp)
            }
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text("$golesLocal", color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 36.sp)
                Text(" · ", color = FmColors.TextDim, fontSize = 24.sp)
                Text("$golesVisitante", color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 36.sp)
            }
            Column(modifier = Modifier.weight(1f), horizontalAlignment = Alignment.End) {
                Text("VISITANTE", color = FmColors.TextDim, fontSize = 9.sp, letterSpacing = 1.5.sp)
                Text(rivalNombre.uppercase(), color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 12.sp)
            }
        }
        Spacer(Modifier.height(8.dp))
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            Text("Formación ${formacion.nombre} · ${formacion.estilo}", color = FmColors.TextDim, fontSize = 11.sp)
            Text("$minuto'", color = FmColors.TextSoft, fontSize = 11.sp)
        }
        Spacer(Modifier.height(8.dp))
        AttrBar(value = (minuto * 100 / 90).coerceAtMost(100), color = FmColors.Accent)
    }
}

@Composable
private fun LogEvent(ev: EventoPartido) {
    val dot = when (ev.tipo) {
        "gol-local" -> FmColors.Energy
        "gol-visitante" -> FmColors.Attack
        "ocasion-local" -> FmColors.Accent
        "ocasion-visitante" -> FmColors.Defense
        "final" -> Color.White
        else -> FmColors.TextDim
    }
    val esGol = ev.tipo.startsWith("gol-")
    val esFinal = ev.tipo == "final"
    val bg = when {
        ev.tipo == "gol-local" -> Color(0x0F34C759)
        ev.tipo == "gol-visitante" -> Color(0x0FFF3B30)
        else -> Color.Transparent
    }
    Row(
        verticalAlignment = Alignment.Top,
        modifier = Modifier
            .fillMaxWidth()
            .background(bg)
            .padding(vertical = if (esGol) 4.dp else 2.dp)
    ) {
        Box(
            modifier = Modifier
                .padding(top = 6.dp)
                .size(6.dp)
                .background(dot)
        )
        Spacer(Modifier.width(10.dp))
        Text(
            ev.mensaje,
            color = if (esGol || esFinal) Color.White else FmColors.TextSoft,
            fontWeight = if (esGol || esFinal) FontWeight.ExtraBold else FontWeight.Normal,
            fontSize = 13.sp,
            lineHeight = 18.sp
        )
    }
}

@Composable
private fun MatchFooter(
    finished: Boolean,
    resultado: Resultado,
    onSkip: () -> Unit,
    onClose: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(FmColors.Surface)
            .padding(20.dp)
    ) {
        if (!finished) {
            Row(
                horizontalArrangement = Arrangement.Center,
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier
                    .fillMaxWidth()
                    .border(1.dp, FmColors.Border)
                    .clickable { onSkip() }
                    .padding(vertical = 12.dp)
            ) {
                Icon(Icons.Default.FastForward, null, tint = FmColors.TextSoft, modifier = Modifier.size(14.dp))
                Spacer(Modifier.width(8.dp))
                Text("SALTAR AL FINAL", color = FmColors.TextSoft, fontSize = 11.sp, letterSpacing = 1.8.sp)
            }
        } else {
            val (icon: ImageVector, color: Color, label: String) = when (resultado) {
                Resultado.VICTORIA -> Triple(Icons.Default.EmojiEvents, FmColors.Energy, "Victoria")
                Resultado.DERROTA  -> Triple(Icons.Default.SentimentDissatisfied, FmColors.Attack, "Derrota")
                Resultado.EMPATE   -> Triple(Icons.Default.Mood, FmColors.Defense, "Empate")
            }
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(icon, null, tint = color, modifier = Modifier.size(28.dp))
                Spacer(Modifier.width(12.dp))
                Column(modifier = Modifier.weight(1f)) {
                    Text(label.uppercase(), color = color, fontWeight = FontWeight.ExtraBold, fontSize = 18.sp)
                    val extra = when (resultado) {
                        Resultado.VICTORIA -> " · +3 puntos"
                        Resultado.EMPATE   -> " · +1 punto"
                        else -> ""
                    }
                    Text("Aplicado: −10 energía a toda la plantilla$extra", color = FmColors.TextDim, fontSize = 10.sp)
                }
            }
            Spacer(Modifier.height(12.dp))
            Row(
                horizontalArrangement = Arrangement.Center,
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier
                    .fillMaxWidth()
                    .background(Color.White)
                    .clickable { onClose() }
                    .padding(vertical = 12.dp)
            ) {
                Text("CONTINUAR", color = Color.Black, fontWeight = FontWeight.Bold, fontSize = 11.sp, letterSpacing = 1.8.sp)
            }
        }
    }
}

@Suppress("unused")
private fun PartidoSimulado.dummy() = this // anti-unused-import
