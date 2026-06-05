package com.fmconsole.app.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.fmconsole.app.ui.components.AdBanner
import com.fmconsole.app.ui.components.BottomNav
import com.fmconsole.app.ui.components.MobileTopBar
import com.fmconsole.app.ui.components.TeamSelector
import com.fmconsole.app.ui.screens.MercadoScreen
import com.fmconsole.app.ui.screens.PartidoScreen
import com.fmconsole.app.ui.screens.PlantillaScreen
import com.fmconsole.app.ui.screens.TacticasScreen
import com.fmconsole.app.ui.theme.FmColors

// Pantalla raíz. Mantiene el ViewModel y compone shell + tab activa.
@Composable
fun MobileApp(vm: FootballManagerViewModel = viewModel()) {
    val state by vm.state.collectAsState()
    val snackbarHostState = remember { SnackbarHostState() }

    // Mostrar toasts del ViewModel como Snackbar
    LaunchedEffect(state.toast) {
        state.toast?.let { t ->
            snackbarHostState.showSnackbar("${t.titulo} · ${t.descripcion}")
            vm.consumirToast()
        }
    }

    val miEquipo = state.miEquipo

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(FmColors.Bg)
    ) {
        if (miEquipo == null) {
            TeamSelector(equipos = vm.equiposBase, onSelect = vm::seleccionarEquipo)
        } else {
            Column(modifier = Modifier.fillMaxSize()) {
                MobileTopBar(equipo = miEquipo, onChangeTeam = vm::resetMiEquipo)

                Box(modifier = Modifier.weight(1f)) {
                    when (state.tabActiva) {
                        "plantilla" -> PlantillaScreen(
                            equipo = miEquipo,
                            onRecargarEnergia = vm::recargarEnergia
                        )
                        "tacticas" -> TacticasScreen(
                            equipo = miEquipo,
                            formacionId = state.formacionId,
                            onChangeFormacion = vm::setFormacion
                        )
                        "mercado" -> MercadoScreen(
                            mercado = state.mercado,
                            presupuesto = miEquipo.presupuesto,
                            onFichar = vm::ficharJugador,
                            onRefrescar = vm::refrescarMercado,
                            onComprarPresupuesto = vm::comprarPresupuesto
                        )
                        "partido" -> {
                            val rival = vm.rivalActual()
                            if (rival != null) {
                                PartidoScreen(
                                    equipo = miEquipo,
                                    formacionId = state.formacionId,
                                    rival = rival,
                                    jornada = state.jornada,
                                    tabla = vm.tablaOrdenada(),
                                    miEquipoId = miEquipo.id,
                                    onTerminarPartido = { res, gl, gv ->
                                        vm.terminarPartido(res, gl, gv, rival.id, rival.nombre)
                                    }
                                )
                            }
                        }
                    }
                }

                AdBanner()
                BottomNav(active = state.tabActiva, onChange = vm::setTabActiva)
            }
        }

        SnackbarHost(
            hostState = snackbarHostState,
            modifier = Modifier
                .align(Alignment.TopCenter)
                .padding(top = 24.dp)
        )
    }
}
