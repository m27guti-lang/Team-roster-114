package com.fmconsole.app.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Group
import androidx.compose.material.icons.filled.LocationOn
import androidx.compose.material.icons.filled.Storefront
import androidx.compose.material.icons.filled.SportsKabaddi
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.fmconsole.app.ui.theme.FmColors

private data class TabDef(val id: String, val label: String, val icon: ImageVector)

private val TABS = listOf(
    TabDef("plantilla", "Plantilla", Icons.Default.Group),
    TabDef("tacticas",  "Tácticas",  Icons.Default.LocationOn),
    TabDef("mercado",   "Mercado",   Icons.Default.Storefront),
    TabDef("partido",   "Partido",   Icons.Default.SportsKabaddi)
)

@Composable
fun BottomNav(active: String, onChange: (String) -> Unit) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .background(FmColors.Bg)
            .border(1.dp, FmColors.Border)
    ) {
        TABS.forEach { t ->
            val activo = t.id == active
            Column(
                horizontalAlignment = Alignment.CenterHorizontally,
                modifier = Modifier
                    .weight(1f)
                    .clickable { onChange(t.id) }
                    .padding(vertical = 12.dp)
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Icon(
                        t.icon, null,
                        tint = if (activo) FmColors.Accent else FmColors.TextDim,
                        modifier = Modifier.size(20.dp)
                    )
                    if (activo) {
                        Box(
                            modifier = Modifier
                                .size(width = 32.dp, height = 2.dp)
                                .offset(y = (-18).dp)
                                .background(FmColors.Accent)
                        )
                    }
                }
                Spacer(Modifier.height(4.dp))
                Text(
                    t.label.uppercase(),
                    color = if (activo) Color.White else FmColors.TextDim,
                    fontSize = 10.sp,
                    letterSpacing = 2.sp
                )
            }
        }
    }
}
