package com.fmconsole.app.domain

import com.fmconsole.app.data.EventoPartido
import com.fmconsole.app.data.PartidoSimulado
import com.fmconsole.app.data.Promedio
import com.fmconsole.app.data.Resultado
import kotlin.random.Random

// Motor del partido. Puro Kotlin: una sesión devuelve una lista cerrada
// de eventos y el resultado final. Idéntico al matchEngine.js web.
object MatchEngine {

    private val GOL_LOCAL = listOf(
        "¡GOOOL! {team} marca tras una jugada brillante.",
        "¡GOL de {team}! El delantero define con clase.",
        "¡GOOOL! Centro al área y cabezazo imposible para el portero.",
        "¡GOL de {team} tras un contragolpe letal!"
    )
    private val GOL_VISITANTE = listOf(
        "¡GOL del rival! {team} sorprende con un contraataque.",
        "¡Anota {team}! Mal despeje y aprovecharon el rebote.",
        "¡GOL del visitante! {team} silencia el estadio.",
        "¡GOL de {team} desde fuera del área!"
    )
    private val OCASION_LOCAL = listOf(
        "Minuto {min}: Disparo de {team}, la atajó el portero.",
        "Minuto {min}: Casi gol de {team}, balón al palo.",
        "Minuto {min}: {team} llega con peligro pero falla la definición.",
        "Minuto {min}: Tiro libre peligroso de {team}, se va por arriba."
    )
    private val OCASION_VISITANTE = listOf(
        "Minuto {min}: {team} prueba de lejos, despeja el portero.",
        "Minuto {min}: Contraataque del rival, llega con peligro.",
        "Minuto {min}: {team} amenaza pero la defensa responde.",
        "Minuto {min}: Cabezazo del rival, fuera por poco."
    )
    private val NEUTRA = listOf(
        "Minuto {min}: Posesión repartida en el mediocampo.",
        "Minuto {min}: Falta en zona de creación.",
        "Minuto {min}: Cambio de ritmo, el partido se aprieta.",
        "Minuto {min}: Amonestación, sube la tensión.",
        "Minuto {min}: Saque de banda largo, sin peligro."
    )

    private fun rand(min: Int, max: Int) = Random.nextInt(min, max + 1)

    private fun replace(tpl: String, team: String, min: Int): String =
        tpl.replace("{team}", team).replace("{min}", min.toString())

    private data class Duelo(val ataque: Int, val defensa: Int)

    private fun duelo(at: Int, df: Int) =
        Duelo(at + rand(0, 35), df + rand(0, 25))

    private data class VentanaRes(
        val evento: EventoPartido,
        val golesLocal: Int,
        val golesVisitante: Int
    )

    private fun resolverVentana(
        ventana: Int,
        miPromedio: Promedio, rivalPromedio: Promedio,
        miNombre: String, rivalNombre: String,
        golesLocal: Int, golesVisitante: Int
    ): VentanaRes {
        val minuto = ventana * 10 - rand(0, 9)

        val local = duelo(miPromedio.ataque, rivalPromedio.defensa)
        val visit = duelo(rivalPromedio.ataque, miPromedio.defensa)

        data class Jugada(val lado: String, val diff: Int, val equipo: String)
        val jugadas = listOf(
            Jugada("local",     local.ataque - local.defensa, miNombre),
            Jugada("visitante", visit.ataque - visit.defensa, rivalNombre)
        ).sortedByDescending { it.diff }

        val mejor = jugadas[0]

        if (mejor.diff > 20) {
            val newLocal = golesLocal + if (mejor.lado == "local") 1 else 0
            val newVisit = golesVisitante + if (mejor.lado == "visitante") 1 else 0
            val narr = if (mejor.lado == "local") GOL_LOCAL else GOL_VISITANTE
            val ev = EventoPartido(
                id = "",
                minuto = minuto,
                tipo = if (mejor.lado == "local") "gol-local" else "gol-visitante",
                mensaje = "Minuto $minuto: ${replace(narr.random(), mejor.equipo, minuto)}",
                golesLocal = newLocal,
                golesVisitante = newVisit
            )
            return VentanaRes(ev, newLocal, newVisit)
        }

        if (mejor.diff > 8) {
            val narr = if (mejor.lado == "local") OCASION_LOCAL else OCASION_VISITANTE
            val ev = EventoPartido(
                id = "",
                minuto = minuto,
                tipo = if (mejor.lado == "local") "ocasion-local" else "ocasion-visitante",
                mensaje = replace(narr.random(), mejor.equipo, minuto),
                golesLocal = golesLocal,
                golesVisitante = golesVisitante
            )
            return VentanaRes(ev, golesLocal, golesVisitante)
        }

        val ev = EventoPartido(
            id = "",
            minuto = minuto,
            tipo = "neutro",
            mensaje = replace(NEUTRA.random(), "", minuto),
            golesLocal = golesLocal,
            golesVisitante = golesVisitante
        )
        return VentanaRes(ev, golesLocal, golesVisitante)
    }

    fun simular(
        miNombre: String, miPromedio: Promedio,
        rivalNombre: String, rivalPromedio: Promedio
    ): PartidoSimulado {
        var golesLocal = 0
        var golesVisitante = 0
        val tmp = mutableListOf<EventoPartido>()

        for (v in 1..9) {
            val r = resolverVentana(
                v, miPromedio, rivalPromedio,
                miNombre, rivalNombre, golesLocal, golesVisitante
            )
            tmp += r.evento
            golesLocal = r.golesLocal
            golesVisitante = r.golesVisitante
        }

        val resultado = when {
            golesLocal > golesVisitante -> Resultado.VICTORIA
            golesLocal < golesVisitante -> Resultado.DERROTA
            else                        -> Resultado.EMPATE
        }

        tmp += EventoPartido(
            id = "",
            minuto = 90,
            tipo = "final",
            mensaje = "Minuto 90: ¡Final del partido! $miNombre $golesLocal - $golesVisitante $rivalNombre.",
            golesLocal = golesLocal,
            golesVisitante = golesVisitante
        )

        // Asignar ids estables
        val eventos = tmp.mapIndexed { i, e -> e.copy(id = "ev-$i-${e.minuto}-${e.tipo}") }
        return PartidoSimulado(eventos, golesLocal, golesVisitante, resultado)
    }
}

data class PuntosPartido(val mios: Int, val rivales: Int)

fun puntosPartido(r: Resultado): PuntosPartido = when (r) {
    Resultado.VICTORIA -> PuntosPartido(3, 0)
    Resultado.DERROTA  -> PuntosPartido(0, 3)
    Resultado.EMPATE   -> PuntosPartido(1, 1)
}
