package com.fmconsole.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Bolt
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.MonetizationOn
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.fmconsole.app.data.AgenteLibre
import com.fmconsole.app.data.POSICION_LABEL
import com.fmconsole.app.data.formatoMoneda
import com.fmconsole.app.ui.components.AttrBar
import com.fmconsole.app.ui.components.PositionPill
import com.fmconsole.app.ui.modals.IAPModal
import com.fmconsole.app.ui.theme.FmColors
import com.fmconsole.app.ui.theme.FmTypography

private const val IAP_MONTO = 5_000_000L
private const val IAP_PRECIO = "$4.99"

@Composable
fun MercadoScreen(
    mercado: List<AgenteLibre>,
    presupuesto: Long,
    onFichar: (AgenteLibre) -> Unit,
    onRefrescar: () -> Unit,
    onComprarPresupuesto: (Long) -> Unit
) {
    var showIap by remember { mutableStateOf(false) }

    LazyColumn(modifier = Modifier.fillMaxSize()) {
        item {
            Row(
                verticalAlignment = Alignment.Bottom,
                modifier = Modifier.padding(horizontal = 20.dp, vertical = 20.dp)
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("MERCADO", color = FmColors.Accent, style = FmTypography.Label)
                    Text("Agentes libres", color = Color.White, fontSize = 26.sp, fontWeight = FontWeight.ExtraBold)
                    Text(
                        "3 jugadores disponibles. Decide rápido.",
                        color = FmColors.TextDim,
                        fontSize = 12.sp
                    )
                }
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier
                        .border(1.dp, FmColors.Border)
                        .clickable { onRefrescar() }
                        .padding(horizontal = 10.dp, vertical = 6.dp)
                ) {
                    Icon(Icons.Default.Refresh, null, tint = FmColors.TextSoft, modifier = Modifier.size(12.dp))
                    Spacer(Modifier.width(6.dp))
                    Text("REFRESCAR", color = FmColors.TextSoft, fontSize = 10.sp, letterSpacing = 1.8.sp)
                }
            }

            // Tienda IAP
            Column(
                modifier = Modifier
                    .padding(horizontal = 20.dp)
                    .fillMaxWidth()
                    .background(Color(0xFF1A1500))
                    .border(1.dp, Color(0x4DFFCC00))
                    .padding(16.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        modifier = Modifier
                            .size(40.dp)
                            .background(Color(0x26FFCC00))
                            .border(1.dp, Color(0x66FFCC00)),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(Icons.Default.MonetizationOn, null, tint = FmColors.Defense)
                    }
                    Spacer(Modifier.width(12.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            "+${formatoMoneda(IAP_MONTO)}",
                            color = Color.White,
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 18.sp
                        )
                        Text(
                            "Inyecta capital instantáneo para fichajes premium.",
                            color = FmColors.TextSoft,
                            fontSize = 11.sp
                        )
                    }
                }
                Spacer(Modifier.height(12.dp))
                Row(
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(FmColors.Defense)
                        .clickable { showIap = true }
                        .padding(vertical = 12.dp)
                ) {
                    Icon(Icons.Default.Bolt, null, tint = Color.Black, modifier = Modifier.size(14.dp))
                    Spacer(Modifier.width(8.dp))
                    Text(
                        "COMPRAR POR $IAP_PRECIO",
                        color = Color.Black,
                        fontWeight = FontWeight.Bold,
                        fontSize = 11.sp,
                        letterSpacing = 1.8.sp
                    )
                }
            }
            Spacer(Modifier.height(16.dp))
        }

        items(mercado, key = { it.id }) { a ->
            AgenteCard(a = a, asequible = a.precio <= presupuesto, onFichar = onFichar)
            Spacer(Modifier.height(12.dp))
        }
    }

    if (showIap) {
        IAPModal(
            monto = IAP_MONTO,
            precio = IAP_PRECIO,
            onClose = { showIap = false },
            onPurchase = { onComprarPresupuesto(IAP_MONTO) }
        )
    }
}

@Composable
private fun AgenteCard(a: AgenteLibre, asequible: Boolean, onFichar: (AgenteLibre) -> Unit) {
    Column(
        modifier = Modifier
            .padding(horizontal = 20.dp)
            .fillMaxWidth()
            .background(FmColors.Surface)
            .border(1.dp, FmColors.Border)
            .padding(16.dp)
    ) {
        Row(verticalAlignment = Alignment.Top) {
            PositionPill(a.posicion, FmColors.forPos(a.posicion))
            Spacer(Modifier.width(12.dp))
            Column(modifier = Modifier.weight(1f)) {
                Text(a.nombre.uppercase(), color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
                Text(
                    "${POSICION_LABEL[a.posicion]} · ${a.edad} años · Media ${a.media}",
                    color = FmColors.TextDim,
                    fontSize = 11.sp
                )
            }
            Column(horizontalAlignment = Alignment.End) {
                Text("PRECIO", color = FmColors.TextDim, fontSize = 9.sp, letterSpacing = 1.5.sp)
                Text(formatoMoneda(a.precio), color = Color.White, fontSize = 13.sp)
            }
        }

        Spacer(Modifier.height(16.dp))
        MicroAttrs(a)

        Spacer(Modifier.height(16.dp))
        Row(
            horizontalArrangement = Arrangement.Center,
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier
                .fillMaxWidth()
                .background(if (asequible) FmColors.Accent else Color(0x08FFFFFF))
                .border(1.dp, if (asequible) Color.Transparent else FmColors.Border)
                .clickable(enabled = asequible) { onFichar(a) }
                .padding(vertical = 10.dp)
        ) {
            if (asequible) {
                Icon(Icons.Default.Add, null, tint = Color.White, modifier = Modifier.size(14.dp))
                Spacer(Modifier.width(6.dp))
                Text("FICHAR", color = Color.White, fontWeight = FontWeight.SemiBold, fontSize = 11.sp, letterSpacing = 1.8.sp)
            } else {
                Icon(Icons.Default.Lock, null, tint = FmColors.TextDim, modifier = Modifier.size(14.dp))
                Spacer(Modifier.width(6.dp))
                Text("PRESUPUESTO BAJO", color = FmColors.TextDim, fontSize = 11.sp, letterSpacing = 1.8.sp)
            }
        }
    }
}

@Composable
private fun MicroAttrs(a: AgenteLibre) {
    Column {
        Row {
            MicroAttr("Ataque",   a.ataque,   FmColors.Attack,  modifier = Modifier.weight(1f))
            Spacer(Modifier.width(12.dp))
            MicroAttr("Creación", a.creacion, FmColors.Accent,  modifier = Modifier.weight(1f))
        }
        Spacer(Modifier.height(8.dp))
        Row {
            MicroAttr("Defensa",  a.defensa,  FmColors.Defense, modifier = Modifier.weight(1f))
            Spacer(Modifier.width(12.dp))
            MicroAttr("Energía",  a.energia,  FmColors.Energy,  modifier = Modifier.weight(1f))
        }
    }
}

@Composable
private fun MicroAttr(label: String, value: Int, color: Color, modifier: Modifier = Modifier) {
    Column(modifier = modifier) {
        Row {
            Text(label.uppercase(), color = FmColors.TextDim, fontSize = 9.sp, letterSpacing = 1.5.sp, modifier = Modifier.weight(1f))
            Text("$value", color = color, fontSize = 11.sp)
        }
        Spacer(Modifier.height(2.dp))
        AttrBar(value = value, color = color)
    }
}
