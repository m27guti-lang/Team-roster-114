package com.fmconsole.app.data

// ============================================================
// Data classes (equivalente a las "shapes" del JSON web).
// ============================================================

data class Jugador(
    val id: String,
    val nombre: String,
    val edad: Int,
    val posicion: String, // POR | DEF | MED | DEL
    val ataque: Int,
    val creacion: Int,
    val defensa: Int,
    val energia: Int
)

data class Equipo(
    val id: String,
    val nombre: String,
    val ciudad: String,
    val estadio: String,
    val fundado: Int,
    val presupuesto: Long,
    val plantilla: List<Jugador>
)

data class Promedio(
    val ataque: Int,
    val creacion: Int,
    val defensa: Int,
    val energia: Int
) {
    val media: Int get() = (ataque + creacion + defensa + energia) / 4
}

data class Formacion(
    val id: String,
    val nombre: String,
    val estilo: String,
    val descripcion: String,
    val bonus: Promedio,
    val distribucion: Map<String, Int>
)

data class AgenteLibre(
    val id: String,
    val nombre: String,
    val edad: Int,
    val posicion: String,
    val ataque: Int,
    val creacion: Int,
    val defensa: Int,
    val energia: Int,
    val media: Int,
    val precio: Long
)

enum class Resultado { VICTORIA, EMPATE, DERROTA }

data class EventoPartido(
    val id: String,
    val minuto: Int,
    val tipo: String, // gol-local | gol-visitante | ocasion-local | ocasion-visitante | neutro | final
    val mensaje: String,
    val golesLocal: Int,
    val golesVisitante: Int
)

data class PartidoSimulado(
    val eventos: List<EventoPartido>,
    val golesLocal: Int,
    val golesVisitante: Int,
    val resultado: Resultado
)

data class FilaClasificacion(
    val equipoId: String,
    val nombre: String,
    val pj: Int = 0,
    val v: Int = 0,
    val e: Int = 0,
    val d: Int = 0,
    val pts: Int = 0
)

// Utilidades puras (equivalentes a las del web)
fun mediaJugador(j: Jugador): Int =
    (j.ataque + j.creacion + j.defensa + j.energia) / 4

fun mediaEquipo(eq: Equipo): Int =
    if (eq.plantilla.isEmpty()) 0
    else eq.plantilla.sumOf { mediaJugador(it) } / eq.plantilla.size

fun formatoMoneda(valor: Long): String {
    // Equivalente a $1.000.000 estilo es-ES con USD.
    val texto = "%,d".format(valor).replace(',', '.')
    return "$texto US$"
}

val POSICION_LABEL = mapOf(
    "POR" to "Portero",
    "DEF" to "Defensa",
    "MED" to "Mediocampista",
    "DEL" to "Delantero"
)
