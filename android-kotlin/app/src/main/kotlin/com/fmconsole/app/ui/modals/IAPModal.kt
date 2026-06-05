package com.fmconsole.app.ui.modals

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.CreditCard
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Verified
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
import com.fmconsole.app.data.formatoMoneda
import com.fmconsole.app.ui.theme.FmColors
import kotlinx.coroutines.delay

private enum class FaseIap { CONFIRM, PROCESSING, SUCCESS }
private const val PROCESSING_MS = 1800L

/**
 * Modal de compra in-app simulada (3 fases). `LaunchedEffect` cancela el
 * timer si el modal se desmonta. `onPurchase` se invoca una sola vez.
 */
@Composable
fun IAPModal(
    monto: Long,
    precio: String,
    onClose: () -> Unit,
    onPurchase: () -> Unit
) {
    var fase by remember { mutableStateOf(FaseIap.CONFIRM) }
    var purchased by remember { mutableStateOf(false) }

    LaunchedEffect(fase) {
        if (fase == FaseIap.PROCESSING) {
            delay(PROCESSING_MS)
            fase = FaseIap.SUCCESS
        }
    }

    LaunchedEffect(fase) {
        if (fase == FaseIap.SUCCESS && !purchased) {
            purchased = true
            onPurchase()
        }
    }

    Dialog(
        onDismissRequest = onClose,
        properties = DialogProperties(usePlatformDefaultWidth = false, dismissOnClickOutside = false)
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .background(Color(0xD9000000))
                .padding(16.dp),
            verticalArrangement = Arrangement.Center
        ) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(FmColors.Bg)
                    .border(1.dp, FmColors.Border)
                    .padding(24.dp)
            ) {
                when (fase) {
                    FaseIap.CONFIRM -> ConfirmStage(monto, precio, onClose, onPay = { fase = FaseIap.PROCESSING })
                    FaseIap.PROCESSING -> ProcessingStage()
                    FaseIap.SUCCESS -> SuccessStage(monto, onClose)
                }
            }
        }
    }
}

@Composable
private fun ConfirmStage(monto: Long, precio: String, onClose: () -> Unit, onPay: () -> Unit) {
    Column {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
                modifier = Modifier
                    .size(44.dp)
                    .background(Color(0x26007AFF))
                    .border(1.dp, Color(0x66007AFF)),
                contentAlignment = Alignment.Center
            ) {
                Icon(Icons.Default.CreditCard, null, tint = FmColors.Accent)
            }
            Spacer(Modifier.weight(1f))
            Icon(
                Icons.Default.Close, null,
                tint = FmColors.TextDim,
                modifier = Modifier.size(18.dp).clickable { onClose() }
            )
        }
        Spacer(Modifier.height(12.dp))
        Text("CONFIRMAR COMPRA", color = Color.White, fontSize = 20.sp, fontWeight = FontWeight.ExtraBold)
        Text(
            "Añadirás ${formatoMoneda(monto)} a tu presupuesto disponible.",
            color = FmColors.TextSoft,
            fontSize = 13.sp
        )

        Spacer(Modifier.height(16.dp))
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(FmColors.Surface)
                .border(1.dp, FmColors.Border)
                .padding(16.dp)
        ) {
            DetalleRow("Producto", "Pack +${formatoMoneda(monto)}", Color.White)
            Spacer(Modifier.height(8.dp))
            DetalleRow("Precio", precio, Color.White, big = true)
            Spacer(Modifier.height(8.dp))
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text("PAGO", color = FmColors.TextDim, fontSize = 11.sp, letterSpacing = 1.8.sp, modifier = Modifier.weight(1f))
                Icon(Icons.Default.Verified, null, tint = FmColors.Energy, modifier = Modifier.size(14.dp))
                Spacer(Modifier.width(4.dp))
                Text("Compra integrada", color = FmColors.TextSoft, fontSize = 11.sp)
            }
        }

        Spacer(Modifier.height(16.dp))
        Row(modifier = Modifier.fillMaxWidth()) {
            Row(
                horizontalArrangement = Arrangement.Center,
                modifier = Modifier
                    .weight(1f)
                    .border(1.dp, FmColors.Border)
                    .clickable { onClose() }
                    .padding(vertical = 12.dp)
            ) {
                Text("CANCELAR", color = FmColors.TextSoft, fontSize = 11.sp, letterSpacing = 1.8.sp)
            }
            Spacer(Modifier.width(12.dp))
            Row(
                horizontalArrangement = Arrangement.Center,
                modifier = Modifier
                    .weight(1f)
                    .background(FmColors.Accent)
                    .clickable { onPay() }
                    .padding(vertical = 12.dp)
            ) {
                Text("PAGAR $precio", color = Color.White, fontWeight = FontWeight.SemiBold, fontSize = 11.sp, letterSpacing = 1.8.sp)
            }
        }
        Spacer(Modifier.height(12.dp))
        Text(
            "DEMOSTRACIÓN · NO SE CARGARÁ NINGÚN IMPORTE REAL",
            color = FmColors.TextDim,
            fontSize = 9.sp,
            letterSpacing = 1.5.sp,
            modifier = Modifier.fillMaxWidth(),
            textAlign = androidx.compose.ui.text.style.TextAlign.Center
        )
    }
}

@Composable
private fun DetalleRow(label: String, value: String, color: Color, big: Boolean = false) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text(label.uppercase(), color = FmColors.TextDim, fontSize = 11.sp, letterSpacing = 1.8.sp, modifier = Modifier.weight(1f))
        Text(
            value,
            color = color,
            fontWeight = if (big) FontWeight.ExtraBold else FontWeight.Bold,
            fontSize = if (big) 18.sp else 13.sp
        )
    }
}

@Composable
private fun ProcessingStage() {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier.fillMaxWidth().padding(vertical = 32.dp)
    ) {
        CircularProgressIndicator(color = FmColors.Accent, modifier = Modifier.size(36.dp))
        Spacer(Modifier.height(16.dp))
        Text("PROCESANDO PAGO", color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 18.sp)
        Spacer(Modifier.height(4.dp))
        Text("Verificando con la tienda...", color = FmColors.TextDim, fontSize = 11.sp, letterSpacing = 1.8.sp)
    }
}

@Composable
private fun SuccessStage(monto: Long, onClose: () -> Unit) {
    Column {
        Box(
            modifier = Modifier
                .size(48.dp)
                .background(Color(0x2634C759))
                .border(1.dp, Color(0x6634C759)),
            contentAlignment = Alignment.Center
        ) {
            Icon(Icons.Default.Check, null, tint = FmColors.Energy)
        }
        Spacer(Modifier.height(12.dp))
        Text("¡PAGO ACEPTADO!", color = FmColors.Energy, fontWeight = FontWeight.ExtraBold, fontSize = 20.sp)
        Spacer(Modifier.height(8.dp))
        Text(
            "Tu presupuesto se ha incrementado en ${formatoMoneda(monto)}. Ya puedes acelerar tus fichajes.",
            color = FmColors.TextSoft,
            fontSize = 13.sp,
            lineHeight = 18.sp
        )
        Spacer(Modifier.height(20.dp))
        Row(
            horizontalArrangement = Arrangement.Center,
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
