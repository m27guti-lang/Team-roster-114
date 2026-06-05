package com.fmconsole.app.domain

import com.fmconsole.app.data.AgenteLibre
import kotlin.random.Random

// Generador de agentes libres con perfil sesgado por posición y precio
// función de media y edad. Equivalente a /src/lib/freeAgents.js.
object FreeAgents {

    private val NOMBRES = listOf(
        "Luca Bertoni", "Iván Salas", "Mateo Ruan", "Diego Carrasco", "Pablo Arce",
        "Joel Riquelme", "Aitor Vilar", "Tomás Cordero", "Saúl Mireles", "Yago Prieto",
        "Bastian Mejía", "Camilo Otero", "Iker Funes", "Noah Quispe", "Ezequiel Lema",
        "Thiago Vergara", "Rodrigo Pizarro", "Manuel Ibáñez", "Cristóbal Vidal",
        "Adrián Sotelo", "Damián Bauza", "Marco Gilabert", "Hernán Pomar",
        "Joaquín Brizuela", "Ariel Cifuentes", "Tadeo Espinoza"
    )

    private val POSICIONES = listOf("POR", "DEF", "MED", "DEL")

    private fun rand(min: Int, max: Int) = Random.nextInt(min, max + 1)

    private data class Atributos(val ataque: Int, val creacion: Int, val defensa: Int, val energia: Int)

    private fun atributosPorPosicion(pos: String): Atributos = when (pos) {
        "POR" -> Atributos(rand(8, 25),  rand(20, 45), rand(70, 92), rand(60, 85))
        "DEF" -> Atributos(rand(25, 50), rand(35, 60), rand(70, 92), rand(65, 88))
        "MED" -> Atributos(rand(50, 78), rand(65, 90), rand(50, 75), rand(70, 92))
        else  -> Atributos(rand(70, 92), rand(60, 85), rand(25, 50), rand(70, 92))
    }

    private fun calcMedia(a: Atributos): Int =
        (a.ataque + a.creacion + a.defensa + a.energia) / 4

    private fun calcPrecio(media: Int, edad: Int): Long {
        val base = media * 90_000L
        val factor = when {
            edad <= 23 -> 1.35
            edad <= 28 -> 1.10
            edad <= 32 -> 0.85
            else       -> 0.55
        }
        val ruido = 0.85 + Random.nextDouble() * 0.3
        val raw = base * factor * ruido
        return ((raw / 50_000).toLong()) * 50_000L
    }

    private var seq: Long = 0L
    private fun nextId(): String {
        seq += 1
        return "fa-${System.currentTimeMillis().toString(36)}-$seq"
    }

    fun generar(cantidad: Int = 3): List<AgenteLibre> {
        val usados = mutableSetOf<String>()
        val out = mutableListOf<AgenteLibre>()
        var safety = 0
        while (out.size < cantidad && safety < 100) {
            val pos = POSICIONES.random()
            val a = atributosPorPosicion(pos)
            val edad = rand(19, 34)
            val nombre = NOMBRES.random()
            val media = calcMedia(a)
            if (nombre !in usados) {
                usados += nombre
                out += AgenteLibre(
                    id = nextId(),
                    nombre = nombre,
                    edad = edad,
                    posicion = pos,
                    ataque = a.ataque,
                    creacion = a.creacion,
                    defensa = a.defensa,
                    energia = a.energia,
                    media = media,
                    precio = calcPrecio(media, edad)
                )
            }
            safety += 1
        }
        return out
    }
}
