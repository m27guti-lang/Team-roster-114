package com.fmconsole.app.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.fmconsole.app.ui.theme.FmColors

@Composable
fun AdBanner() {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        modifier = Modifier
            .fillMaxWidth()
            .background(Color(0xFF101824))
            .border(1.dp, FmColors.Border)
            .padding(horizontal = 12.dp, vertical = 8.dp)
    ) {
        Text(
            "ANUNCIO",
            color = FmColors.TextDim,
            fontSize = 9.sp,
            letterSpacing = 2.sp,
            modifier = Modifier
                .border(1.dp, Color(0xFF3F3F46))
                .padding(horizontal = 6.dp, vertical = 2.dp)
        )
        Spacer(Modifier.width(12.dp))
        Column(modifier = Modifier.weight(1f)) {
            Text(
                "⚡ ENERGY BOOST PRO",
                color = Color.White,
                fontWeight = FontWeight.ExtraBold,
                fontSize = 13.sp
            )
            Text(
                "Recupera fuerzas más rápido · Descarga gratis",
                color = FmColors.TextDim,
                fontSize = 10.sp
            )
        }
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier
                .background(FmColors.Energy)
                .padding(horizontal = 10.dp, vertical = 6.dp)
        ) {
            Icon(Icons.Default.AutoAwesome, null, tint = Color.Black, modifier = Modifier.size(12.dp))
            Spacer(Modifier.width(4.dp))
            Text(
                "PROBAR",
                color = Color.Black,
                fontWeight = FontWeight.Bold,
                fontSize = 10.sp,
                letterSpacing = 1.5.sp
            )
        }
    }
}
