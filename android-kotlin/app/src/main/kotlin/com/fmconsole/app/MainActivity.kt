package com.fmconsole.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import com.fmconsole.app.ui.MobileApp
import com.fmconsole.app.ui.theme.FMConsoleTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)
        setContent {
            FMConsoleTheme {
                MobileApp()
            }
        }
    }
}
