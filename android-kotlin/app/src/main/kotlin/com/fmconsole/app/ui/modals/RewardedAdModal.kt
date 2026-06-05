package com.fmconsole.app.ui.modals

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.VolumeUp
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.fmconsole.app.ui.components.AttrBar
import com.fmconsole.app.ui.theme.FmColors
import kotlinx.coroutines.delay

private enum class FaseAd { LOADING, PLAYING, DONE }
private const val LOAD_MS = 1100L
private const val VIDEO_SECONDS = 5

/**
 * Modal de anuncio recompensado. `LaunchedEffect` cancela el timer
 * automáticamente si el modal sale de composición → sin fugas.
 * `onReward` se invoca exactamente una vez al entrar en DONE.
 */
@Composable
fun RewardedAdModal(onClose: () -> Unit, onReward: () -> Unit, recompensa: String) {
    var fase by remember { mutableStateOf(FaseAd.LOADING) }
    var seconds by remember { mutableStateOf(VIDEO_SECONDS) }
    var rewarded by remember { mutableStateOf(false) }

    // Loading → Playing
    LaunchedEffect(fase) {
        if (fase == FaseAd.LOADING) {
            delay(LOAD_MS)
            fase = FaseAd.PLAYING
        }
    }

    // Countdown
    LaunchedEffect(fase, seconds) {
        if (fase == FaseAd.PLAYING) {
            if (seconds <= 0) {
                fase = FaseAd.DONE
            } else {
                delay(1000L)
                seconds -= 1
            }
        }
    }

    // Aplicar recompensa una sola vez
    LaunchedEffect(fase) {
        if (fase == FaseAd.DONE && !rewarded) {
            rewarded = true
            onReward()
        }
    }

    Dialog(
        onDismissRequest = onClose,
        properties = DialogProperties(usePlatformDefaultWidth = false, dismissOnClickOutside = false)
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .background(Color(0xE6000000))
                .padding(16.dp),
            verticalArrangement = Arrangement.Center
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(FmColors.Bg)
                    .border(1.dp, FmColors.Border)
            ) {
                AdVideoStage(fase, seconds, onClose)
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(FmColors.Surface)
                        .padding(20.dp)
                ) {
                    when (fase) {
                        FaseAd.LOADING -> Text(
                            "Conectando con la red de anuncios...",
                            color = FmColors.TextSoft,
                            fontSize = 12.sp,
                            modifier = Modifier.fillMaxWidth(),
                            textAlign = androidx.compose.ui.text.style.TextAlign.Center
                        )
                        FaseAd.PLAYING -> Row(
                            verticalAlignment = Alignment.CenterVertically,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Icon(Icons.Default.PlayArrow, null, tint = FmColors.Energy, modifier = Modifier.size(14.dp))
                            Spacer(Modifier.width(8.dp))
                            Text("Reproduciendo...", color = FmColors.TextSoft, fontSize = 12.sp, modifier = Modifier.weight(1f))
                            Text("${seconds}s", color = Color.White, fontSize = 13.sp)
                        }
                        FaseAd.DONE -> Column {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Box(
                                    modifier = Modifier
                                        .size(40.dp)
                                        .background(Color(0x2634C759))
                                        .border(1.dp, Color(0x6634C759)),
                                    contentAlignment = Alignment.Center
                                ) {
                                    Icon(Icons.Default.Check, null, tint = FmColors.Energy)
                                }
                                Spacer(Modifier.width(12.dp))
                                Column {
                                    Text("¡RECOMPENSA OTORGADA!", color = FmColors.Energy, fontWeight = FontWeight.ExtraBold, fontSize = 16.sp, letterSpacing = 1.sp)
                                    Text(recompensa, color = FmColors.TextDim, fontSize = 11.sp)
                                }
                            }
                            Spacer(Modifier.height(16.dp))
                            Row(
                                horizontalArrangement = Arrangement.Center,
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .background(FmColors.Energy)
                                    .clickable { onClose() }
                                    .padding(vertical = 12.dp)
                            ) {
                                Text("RECLAMAR Y CONTINUAR", color = Color.Black, fontWeight = FontWeight.Bold, fontSize = 11.sp, letterSpacing = 1.8.sp)
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun AdVideoStage(fase: FaseAd, seconds: Int, onClose: () -> Unit) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(180.dp)
            .background(Color(0xFF0A1A2F)),
        contentAlignment = Alignment.Center
    ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Text("ENERGY", color = Color.White, fontSize = 32.sp, fontWeight = FontWeight.ExtraBold)
            Text("BOOST PRO", color = FmColors.Energy, fontSize = 32.sp, fontWeight = FontWeight.ExtraBold)
            Spacer(Modifier.height(8.dp))
            Text("LA APP #1 PARA RECUPERAR TU ENERGÍA",
                color = FmColors.TextSoft,
                fontSize = 10.sp,
                letterSpacing = 1.8.sp)
        }

        // AD badge
        Text(
            "AD",
            color = Color.Black,
            fontWeight = FontWeight.Bold,
            fontSize = 9.sp,
            letterSpacing = 1.8.sp,
            modifier = Modifier
                .align(Alignment.TopStart)
                .padding(8.dp)
                .background(FmColors.Defense)
                .padding(horizontal = 6.dp, vertical = 2.dp)
        )

        // Close (solo en DONE) o segundos
        Box(modifier = Modifier.align(Alignment.TopEnd).padding(8.dp)) {
            if (fase == FaseAd.DONE) {
                Icon(
                    Icons.Default.Close, null, tint = Color.White,
                    modifier = Modifier
                        .size(20.dp)
                        .background(Color(0x66000000))
                        .clickable { onClose() }
                )
            } else {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Default.VolumeUp, null, tint = Color(0x99FFFFFF), modifier = Modifier.size(12.dp))
                    Spacer(Modifier.width(4.dp))
                    Text(if (fase == FaseAd.LOADING) "..." else "${seconds}s", color = Color(0x99FFFFFF), fontSize = 10.sp)
                }
            }
        }

        if (fase == FaseAd.LOADING) {
            Box(
                modifier = Modifier
                    .matchParentSize()
                    .background(Color(0x99000000)),
                contentAlignment = Alignment.Center
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    CircularProgressIndicator(color = Color.White, modifier = Modifier.size(20.dp))
                    Spacer(Modifier.width(12.dp))
                    Text("CARGANDO ANUNCIO", color = Color.White, fontSize = 11.sp, letterSpacing = 1.8.sp)
                }
            }
        }

        if (fase == FaseAd.PLAYING) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(4.dp)
                    .align(Alignment.BottomStart)
            ) {
                AttrBar(
                    value = ((VIDEO_SECONDS - seconds) * 100 / VIDEO_SECONDS).coerceIn(0, 100),
                    color = FmColors.Energy,
                    height = 4
                )
            }
        }
    }
}
