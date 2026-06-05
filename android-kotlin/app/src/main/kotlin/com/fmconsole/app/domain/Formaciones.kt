package com.fmconsole.app.domain

import com.fmconsole.app.data.Equipo
import com.fmconsole.app.data.Formacion
import com.fmconsole.app.data.Jugador
import com.fmconsole.app.data.Promedio

object Formaciones {

    val ALL: List<Formacion> = listOf(
        Formacion(
            id = "4-4-2",
            nombre = "4-4-2",
            estilo = "Equilibrado",
            descripcion = "Bloque sólido y trabajo coral. Equilibrio entre defensa y energía.",
            bonus = Promedio(0, 0, 5, 5),
            distribucion = mapOf("POR" to 1, "DEF" to 4, "MED" to 4, "DEL" to 2)
        ),
        Formacion(
            id = "4-3-3",
            nombre = "4-3-3",
            estilo = "Ofensivo",
            descripcion = "Presión alta y triángulos ofensivos. Más ataque, menos defensa.",
            bonus = Promedio(8, 5, -3, 0),
            distribucion = mapOf("POR" to 1, "DEF" to 4, "MED" to 3, "DEL" to 3)
        ),
        Formacion(
            id = "3-5-2",
            nombre = "3-5-2",
            estilo = "Control",
            descripcion = "Dominio en el medio campo, riesgo atrás. Creación y energía al alza.",
            bonus = Promedio(0, 5, -5, 5),
            distribucion = mapOf("POR" to 1, "DEF" to 3, "MED" to 5, "DEL" to 2)
        )
    )

    fun get(id: String): Formacion = ALL.firstOrNull { it.id == id } ?: ALL[0]

    fun promedioBase(plantilla: List<Jugador>): Promedio {
        if (plantilla.isEmpty()) return Promedio(0, 0, 0, 0)
        val n = plantilla.size
        return Promedio(
            ataque   = plantilla.sumOf { it.ataque }   / n,
            creacion = plantilla.sumOf { it.creacion } / n,
            defensa  = plantilla.sumOf { it.defensa }  / n,
            energia  = plantilla.sumOf { it.energia }  / n
        )
    }

    private fun clamp(v: Int) = v.coerceIn(1, 99)

    data class Ajuste(val base: Promedio, val bonus: Promedio, val ajustado: Promedio)

    fun promedioConFormacion(plantilla: List<Jugador>, formacionId: String): Ajuste {
        val base = promedioBase(plantilla)
        val f = get(formacionId)
        val ajustado = Promedio(
            ataque   = clamp(base.ataque + f.bonus.ataque),
            creacion = clamp(base.creacion + f.bonus.creacion),
            defensa  = clamp(base.defensa + f.bonus.defensa),
            energia  = clamp(base.energia + f.bonus.energia)
        )
        return Ajuste(base, f.bonus, ajustado)
    }
}

fun Equipo.media(): Int =
    if (plantilla.isEmpty()) 0 else plantilla.sumOf {
        (it.ataque + it.creacion + it.defensa + it.energia) / 4
    } / plantilla.size
