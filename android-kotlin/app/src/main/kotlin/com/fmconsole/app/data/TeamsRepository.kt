package com.fmconsole.app.data

// 4 equipos × 11 jugadores. Datos idénticos a /app/frontend/src/data/teams.js
const val PRESUPUESTO_INICIAL: Long = 10_000_000L

object TeamsRepository {

    val equipos: List<Equipo> = listOf(
        Equipo(
            id = "team-01",
            nombre = "Real Cóndores FC",
            ciudad = "Quito",
            estadio = "Estadio del Águila",
            fundado = 1923,
            presupuesto = PRESUPUESTO_INICIAL,
            plantilla = listOf(
                Jugador("p-1-01", "Mateo Cárdenas", 28, "POR", 12, 24, 88, 81),
                Jugador("p-1-02", "Sergio Valverde", 31, "DEF", 28, 42, 91, 74),
                Jugador("p-1-03", "Iván Robledo",   26, "DEF", 34, 38, 84, 79),
                Jugador("p-1-04", "Carlos Méndez",  24, "DEF", 30, 45, 80, 86),
                Jugador("p-1-05", "Andrés Beltrán", 29, "DEF", 41, 52, 78, 70),
                Jugador("p-1-06", "Luis Paredes",   27, "MED", 62, 81, 65, 88),
                Jugador("p-1-07", "Diego Salas",    25, "MED", 58, 86, 60, 85),
                Jugador("p-1-08", "Joaquín Torres", 23, "MED", 71, 74, 55, 90),
                Jugador("p-1-09", "Bruno Castillo", 22, "DEL", 84, 70, 32, 87),
                Jugador("p-1-10", "Emilio Reyes",   30, "DEL", 89, 67, 28, 76),
                Jugador("p-1-11", "Nico Aguilar",   21, "DEL", 78, 72, 35, 92)
            )
        ),
        Equipo(
            id = "team-02",
            nombre = "Atlético Litoral",
            ciudad = "Cartagena",
            estadio = "Coliseo del Mar",
            fundado = 1947,
            presupuesto = PRESUPUESTO_INICIAL,
            plantilla = listOf(
                Jugador("p-2-01", "Rafael Quintana", 33, "POR", 10, 28, 92, 70),
                Jugador("p-2-02", "Tomás Ibarra",    27, "DEF", 36, 50, 85, 82),
                Jugador("p-2-03", "Marco Fuentes",   30, "DEF", 32, 41, 88, 75),
                Jugador("p-2-04", "Hugo Sandoval",   25, "DEF", 40, 47, 79, 84),
                Jugador("p-2-05", "Ricardo Peña",    28, "DEF", 38, 44, 82, 77),
                Jugador("p-2-06", "Javier Mora",     26, "MED", 65, 79, 62, 86),
                Jugador("p-2-07", "Pablo Estévez",   24, "MED", 70, 83, 58, 89),
                Jugador("p-2-08", "Felipe Núñez",    29, "MED", 59, 77, 67, 80),
                Jugador("p-2-09", "Álvaro Domínguez",23, "DEL", 87, 68, 30, 91),
                Jugador("p-2-10", "Gonzalo Vera",    26, "DEL", 82, 73, 33, 84),
                Jugador("p-2-11", "Lucas Riveros",   20, "DEL", 76, 71, 29, 94)
            )
        ),
        Equipo(
            id = "team-03",
            nombre = "Deportivo Andino",
            ciudad = "La Paz",
            estadio = "El Alto Stadium",
            fundado = 1935,
            presupuesto = PRESUPUESTO_INICIAL,
            plantilla = listOf(
                Jugador("p-3-01", "Fernando Olmos",   29, "POR", 14, 30, 86, 78),
                Jugador("p-3-02", "Esteban Lara",     28, "DEF", 35, 46, 87, 81),
                Jugador("p-3-03", "Adrián Cabrera",   32, "DEF", 29, 39, 90, 72),
                Jugador("p-3-04", "Daniel Pinto",     26, "DEF", 33, 43, 81, 83),
                Jugador("p-3-05", "Óscar Villarroel", 24, "DEF", 42, 49, 76, 88),
                Jugador("p-3-06", "Mauricio Soto",    27, "MED", 60, 84, 64, 87),
                Jugador("p-3-07", "Iker Pacheco",     22, "MED", 68, 80, 55, 91),
                Jugador("p-3-08", "Renato Acosta",    30, "MED", 57, 75, 70, 78),
                Jugador("p-3-09", "Sebastián Rojas",  25, "DEL", 86, 69, 31, 89),
                Jugador("p-3-10", "Cristián Vega",    28, "DEL", 90, 64, 26, 75),
                Jugador("p-3-11", "Tobías Herrera",   21, "DEL", 80, 73, 34, 93)
            )
        ),
        Equipo(
            id = "team-04",
            nombre = "Club Pampero",
            ciudad = "Rosario",
            estadio = "La Caldera Sur",
            fundado = 1908,
            presupuesto = PRESUPUESTO_INICIAL,
            plantilla = listOf(
                Jugador("p-4-01", "Gabriel Maidana",  27, "POR", 11, 26, 89, 80),
                Jugador("p-4-02", "Lautaro Bravo",    30, "DEF", 31, 40, 89, 73),
                Jugador("p-4-03", "Maximiliano Ruiz", 26, "DEF", 37, 48, 83, 82),
                Jugador("p-4-04", "Franco Espósito",  24, "DEF", 39, 51, 78, 87),
                Jugador("p-4-05", "Ezequiel Bustos",  29, "DEF", 33, 45, 85, 76),
                Jugador("p-4-06", "Matías Godoy",     25, "MED", 64, 82, 63, 88),
                Jugador("p-4-07", "Agustín Cáceres",  28, "MED", 61, 85, 61, 83),
                Jugador("p-4-08", "Nahuel Sosa",      23, "MED", 69, 78, 57, 90),
                Jugador("p-4-09", "Thiago Molina",    22, "DEL", 88, 72, 27, 92),
                Jugador("p-4-10", "Valentín Suárez",  26, "DEL", 83, 70, 32, 85),
                Jugador("p-4-11", "Ignacio Pérez",    19, "DEL", 75, 74, 30, 95)
            )
        )
    )
}
