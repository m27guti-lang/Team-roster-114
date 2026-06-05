package com.fmconsole.app.ui

import androidx.lifecycle.ViewModel
import com.fmconsole.app.data.AgenteLibre
import com.fmconsole.app.data.Equipo
import com.fmconsole.app.data.FilaClasificacion
import com.fmconsole.app.data.Jugador
import com.fmconsole.app.data.Resultado
import com.fmconsole.app.data.TeamsRepository
import com.fmconsole.app.domain.FreeAgents
import com.fmconsole.app.domain.puntosPartido
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

// Estado UI raíz. Inmutable; se reemplaza por completo en cada acción.
data class FmUiState(
    val miEquipo: Equipo? = null,
    val tabActiva: String = "plantilla",
    val formacionId: String = "4-4-2",
    val mercado: List<AgenteLibre> = FreeAgents.generar(3),
    val jornada: Int = 0,
    val tabla: List<FilaClasificacion> = TeamsRepository.equipos.map {
        FilaClasificacion(it.id, it.nombre)
    },
    val toast: ToastMessage? = null
)

data class ToastMessage(val titulo: String, val descripcion: String, val tipo: ToastTipo = ToastTipo.INFO)
enum class ToastTipo { INFO, SUCCESS, ERROR }

class FootballManagerViewModel : ViewModel() {

    private val _state = MutableStateFlow(FmUiState())
    val state: StateFlow<FmUiState> = _state.asStateFlow()

    val equiposBase: List<Equipo> = TeamsRepository.equipos

    fun seleccionarEquipo(equipoId: String) {
        val base = equiposBase.firstOrNull { it.id == equipoId } ?: return
        _state.value = FmUiState(
            miEquipo = base.copy(plantilla = base.plantilla.map { it.copy() }),
            tabActiva = "plantilla",
            formacionId = "4-4-2",
            mercado = FreeAgents.generar(3),
            jornada = 0,
            tabla = TeamsRepository.equipos.map { FilaClasificacion(it.id, it.nombre) }
        )
    }

    fun resetMiEquipo() {
        _state.value = _state.value.copy(miEquipo = null)
    }

    fun setTabActiva(id: String) {
        _state.value = _state.value.copy(tabActiva = id)
    }

    fun setFormacion(id: String) {
        _state.value = _state.value.copy(formacionId = id)
    }

    fun ficharJugador(agente: AgenteLibre) {
        val s = _state.value
        val eq = s.miEquipo ?: return
        if (agente.precio > eq.presupuesto) {
            mostrarToast("Presupuesto insuficiente",
                "Faltan ${com.fmconsole.app.data.formatoMoneda(agente.precio - eq.presupuesto)} para fichar a ${agente.nombre}.",
                ToastTipo.ERROR)
            return
        }
        val nuevo = Jugador(
            id = "signed-${agente.id}",
            nombre = agente.nombre,
            edad = agente.edad,
            posicion = agente.posicion,
            ataque = agente.ataque,
            creacion = agente.creacion,
            defensa = agente.defensa,
            energia = agente.energia
        )
        _state.value = s.copy(
            miEquipo = eq.copy(
                presupuesto = eq.presupuesto - agente.precio,
                plantilla = eq.plantilla + nuevo
            ),
            mercado = s.mercado.filter { it.id != agente.id }
        )
        mostrarToast("Fichaje completado",
            "${agente.nombre} se une a ${eq.nombre} por ${com.fmconsole.app.data.formatoMoneda(agente.precio)}.",
            ToastTipo.SUCCESS)
    }

    fun refrescarMercado() {
        _state.value = _state.value.copy(mercado = FreeAgents.generar(3))
        mostrarToast("Mercado actualizado", "Se han generado 3 nuevos agentes libres.")
    }

    fun recargarEnergia() {
        val eq = _state.value.miEquipo ?: return
        _state.value = _state.value.copy(
            miEquipo = eq.copy(plantilla = eq.plantilla.map { it.copy(energia = 100) })
        )
        mostrarToast("¡Energía restaurada!", "Todos tus jugadores han recuperado el 100%.", ToastTipo.SUCCESS)
    }

    fun comprarPresupuesto(monto: Long) {
        val eq = _state.value.miEquipo ?: return
        _state.value = _state.value.copy(
            miEquipo = eq.copy(presupuesto = eq.presupuesto + monto)
        )
        mostrarToast("Pago aceptado",
            "+${com.fmconsole.app.data.formatoMoneda(monto)} añadidos a tu presupuesto.",
            ToastTipo.SUCCESS)
    }

    fun terminarPartido(resultado: Resultado, golesLocal: Int, golesVisitante: Int, rivalId: String, rivalNombre: String) {
        val s = _state.value
        val eq = s.miEquipo ?: return
        val pts = puntosPartido(resultado)

        val nuevaPlantilla = eq.plantilla.map {
            it.copy(energia = (it.energia - 10).coerceIn(1, 99))
        }

        val nuevaTabla = s.tabla.map { row ->
            when (row.equipoId) {
                eq.id -> aplicarFila(row, resultado, pts.mios)
                rivalId -> aplicarFila(row, opuesto(resultado), pts.rivales)
                else -> row
            }
        }

        _state.value = s.copy(
            miEquipo = eq.copy(plantilla = nuevaPlantilla),
            jornada = s.jornada + 1,
            tabla = nuevaTabla
        )

        val titulo = when (resultado) {
            Resultado.VICTORIA -> "¡Victoria!"
            Resultado.DERROTA  -> "Derrota"
            Resultado.EMPATE   -> "Empate"
        }
        val ptsTxt = when (resultado) {
            Resultado.VICTORIA -> "+3 pts"
            Resultado.EMPATE   -> "+1 pt"
            Resultado.DERROTA  -> "+0 pts"
        }
        mostrarToast(titulo,
            "${eq.nombre} $golesLocal - $golesVisitante $rivalNombre · $ptsTxt · −10 energía",
            if (resultado == Resultado.VICTORIA) ToastTipo.SUCCESS else ToastTipo.INFO)
    }

    private fun aplicarFila(row: FilaClasificacion, r: Resultado, p: Int) = row.copy(
        pj = row.pj + 1,
        v = row.v + if (r == Resultado.VICTORIA) 1 else 0,
        e = row.e + if (r == Resultado.EMPATE) 1 else 0,
        d = row.d + if (r == Resultado.DERROTA) 1 else 0,
        pts = row.pts + p
    )

    private fun opuesto(r: Resultado): Resultado = when (r) {
        Resultado.VICTORIA -> Resultado.DERROTA
        Resultado.DERROTA  -> Resultado.VICTORIA
        Resultado.EMPATE   -> Resultado.EMPATE
    }

    // Rival rotativo
    fun rivalActual(): Equipo? {
        val eq = _state.value.miEquipo ?: return null
        val otros = equiposBase.filter { it.id != eq.id }
        return otros[_state.value.jornada % otros.size]
    }

    fun tablaOrdenada(): List<FilaClasificacion> =
        _state.value.tabla.sortedWith(
            compareByDescending<FilaClasificacion> { it.pts }
                .thenByDescending { it.v }
                .thenBy { it.nombre }
        )

    private fun mostrarToast(titulo: String, descripcion: String, tipo: ToastTipo = ToastTipo.INFO) {
        _state.value = _state.value.copy(toast = ToastMessage(titulo, descripcion, tipo))
    }

    fun consumirToast() {
        _state.value = _state.value.copy(toast = null)
    }
}
