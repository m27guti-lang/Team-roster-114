// =============================================================
// FOOTBALL MANAGER - ESTRUCTURA DE DATOS LOCAL
// 4 equipos ficticios, 11 jugadores por equipo, presupuesto $10,000,000
// Cada jugador: id, nombre, edad, posicion (POR | DEF | MED | DEL)
// Atributos (1-99): ataque, creacion, defensa, energia
// =============================================================

export const PRESUPUESTO_INICIAL = 10000000;

export const POSICIONES = ["POR", "DEF", "MED", "DEL"];

export const equipos = [
  {
    id: "team-01",
    nombre: "Real Cóndores FC",
    ciudad: "Quito",
    estadio: "Estadio del Águila",
    fundado: 1923,
    presupuesto: PRESUPUESTO_INICIAL,
    plantilla: [
      { id: "p-1-01", nombre: "Mateo Cárdenas", edad: 28, posicion: "POR", ataque: 12, creacion: 24, defensa: 88, energia: 81 },
      { id: "p-1-02", nombre: "Sergio Valverde", edad: 31, posicion: "DEF", ataque: 28, creacion: 42, defensa: 91, energia: 74 },
      { id: "p-1-03", nombre: "Iván Robledo",   edad: 26, posicion: "DEF", ataque: 34, creacion: 38, defensa: 84, energia: 79 },
      { id: "p-1-04", nombre: "Carlos Méndez",  edad: 24, posicion: "DEF", ataque: 30, creacion: 45, defensa: 80, energia: 86 },
      { id: "p-1-05", nombre: "Andrés Beltrán", edad: 29, posicion: "DEF", ataque: 41, creacion: 52, defensa: 78, energia: 70 },
      { id: "p-1-06", nombre: "Luis Paredes",   edad: 27, posicion: "MED", ataque: 62, creacion: 81, defensa: 65, energia: 88 },
      { id: "p-1-07", nombre: "Diego Salas",    edad: 25, posicion: "MED", ataque: 58, creacion: 86, defensa: 60, energia: 85 },
      { id: "p-1-08", nombre: "Joaquín Torres", edad: 23, posicion: "MED", ataque: 71, creacion: 74, defensa: 55, energia: 90 },
      { id: "p-1-09", nombre: "Bruno Castillo", edad: 22, posicion: "DEL", ataque: 84, creacion: 70, defensa: 32, energia: 87 },
      { id: "p-1-10", nombre: "Emilio Reyes",   edad: 30, posicion: "DEL", ataque: 89, creacion: 67, defensa: 28, energia: 76 },
      { id: "p-1-11", nombre: "Nico Aguilar",   edad: 21, posicion: "DEL", ataque: 78, creacion: 72, defensa: 35, energia: 92 },
    ],
  },
  {
    id: "team-02",
    nombre: "Atlético Litoral",
    ciudad: "Cartagena",
    estadio: "Coliseo del Mar",
    fundado: 1947,
    presupuesto: PRESUPUESTO_INICIAL,
    plantilla: [
      { id: "p-2-01", nombre: "Rafael Quintana", edad: 33, posicion: "POR", ataque: 10, creacion: 28, defensa: 92, energia: 70 },
      { id: "p-2-02", nombre: "Tomás Ibarra",    edad: 27, posicion: "DEF", ataque: 36, creacion: 50, defensa: 85, energia: 82 },
      { id: "p-2-03", nombre: "Marco Fuentes",   edad: 30, posicion: "DEF", ataque: 32, creacion: 41, defensa: 88, energia: 75 },
      { id: "p-2-04", nombre: "Hugo Sandoval",   edad: 25, posicion: "DEF", ataque: 40, creacion: 47, defensa: 79, energia: 84 },
      { id: "p-2-05", nombre: "Ricardo Peña",    edad: 28, posicion: "DEF", ataque: 38, creacion: 44, defensa: 82, energia: 77 },
      { id: "p-2-06", nombre: "Javier Mora",     edad: 26, posicion: "MED", ataque: 65, creacion: 79, defensa: 62, energia: 86 },
      { id: "p-2-07", nombre: "Pablo Estévez",   edad: 24, posicion: "MED", ataque: 70, creacion: 83, defensa: 58, energia: 89 },
      { id: "p-2-08", nombre: "Felipe Núñez",    edad: 29, posicion: "MED", ataque: 59, creacion: 77, defensa: 67, energia: 80 },
      { id: "p-2-09", nombre: "Álvaro Domínguez",edad: 23, posicion: "DEL", ataque: 87, creacion: 68, defensa: 30, energia: 91 },
      { id: "p-2-10", nombre: "Gonzalo Vera",    edad: 26, posicion: "DEL", ataque: 82, creacion: 73, defensa: 33, energia: 84 },
      { id: "p-2-11", nombre: "Lucas Riveros",   edad: 20, posicion: "DEL", ataque: 76, creacion: 71, defensa: 29, energia: 94 },
    ],
  },
  {
    id: "team-03",
    nombre: "Deportivo Andino",
    ciudad: "La Paz",
    estadio: "El Alto Stadium",
    fundado: 1935,
    presupuesto: PRESUPUESTO_INICIAL,
    plantilla: [
      { id: "p-3-01", nombre: "Fernando Olmos",  edad: 29, posicion: "POR", ataque: 14, creacion: 30, defensa: 86, energia: 78 },
      { id: "p-3-02", nombre: "Esteban Lara",    edad: 28, posicion: "DEF", ataque: 35, creacion: 46, defensa: 87, energia: 81 },
      { id: "p-3-03", nombre: "Adrián Cabrera",  edad: 32, posicion: "DEF", ataque: 29, creacion: 39, defensa: 90, energia: 72 },
      { id: "p-3-04", nombre: "Daniel Pinto",    edad: 26, posicion: "DEF", ataque: 33, creacion: 43, defensa: 81, energia: 83 },
      { id: "p-3-05", nombre: "Óscar Villarroel",edad: 24, posicion: "DEF", ataque: 42, creacion: 49, defensa: 76, energia: 88 },
      { id: "p-3-06", nombre: "Mauricio Soto",   edad: 27, posicion: "MED", ataque: 60, creacion: 84, defensa: 64, energia: 87 },
      { id: "p-3-07", nombre: "Iker Pacheco",    edad: 22, posicion: "MED", ataque: 68, creacion: 80, defensa: 55, energia: 91 },
      { id: "p-3-08", nombre: "Renato Acosta",   edad: 30, posicion: "MED", ataque: 57, creacion: 75, defensa: 70, energia: 78 },
      { id: "p-3-09", nombre: "Sebastián Rojas", edad: 25, posicion: "DEL", ataque: 86, creacion: 69, defensa: 31, energia: 89 },
      { id: "p-3-10", nombre: "Cristián Vega",   edad: 28, posicion: "DEL", ataque: 90, creacion: 64, defensa: 26, energia: 75 },
      { id: "p-3-11", nombre: "Tobías Herrera",  edad: 21, posicion: "DEL", ataque: 80, creacion: 73, defensa: 34, energia: 93 },
    ],
  },
  {
    id: "team-04",
    nombre: "Club Pampero",
    ciudad: "Rosario",
    estadio: "La Caldera Sur",
    fundado: 1908,
    presupuesto: PRESUPUESTO_INICIAL,
    plantilla: [
      { id: "p-4-01", nombre: "Gabriel Maidana", edad: 27, posicion: "POR", ataque: 11, creacion: 26, defensa: 89, energia: 80 },
      { id: "p-4-02", nombre: "Lautaro Bravo",   edad: 30, posicion: "DEF", ataque: 31, creacion: 40, defensa: 89, energia: 73 },
      { id: "p-4-03", nombre: "Maximiliano Ruiz",edad: 26, posicion: "DEF", ataque: 37, creacion: 48, defensa: 83, energia: 82 },
      { id: "p-4-04", nombre: "Franco Espósito", edad: 24, posicion: "DEF", ataque: 39, creacion: 51, defensa: 78, energia: 87 },
      { id: "p-4-05", nombre: "Ezequiel Bustos", edad: 29, posicion: "DEF", ataque: 33, creacion: 45, defensa: 85, energia: 76 },
      { id: "p-4-06", nombre: "Matías Godoy",    edad: 25, posicion: "MED", ataque: 64, creacion: 82, defensa: 63, energia: 88 },
      { id: "p-4-07", nombre: "Agustín Cáceres", edad: 28, posicion: "MED", ataque: 61, creacion: 85, defensa: 61, energia: 83 },
      { id: "p-4-08", nombre: "Nahuel Sosa",     edad: 23, posicion: "MED", ataque: 69, creacion: 78, defensa: 57, energia: 90 },
      { id: "p-4-09", nombre: "Thiago Molina",   edad: 22, posicion: "DEL", ataque: 88, creacion: 72, defensa: 27, energia: 92 },
      { id: "p-4-10", nombre: "Valentín Suárez", edad: 26, posicion: "DEL", ataque: 83, creacion: 70, defensa: 32, energia: 85 },
      { id: "p-4-11", nombre: "Ignacio Pérez",   edad: 19, posicion: "DEL", ataque: 75, creacion: 74, defensa: 30, energia: 95 },
    ],
  },
];

// Utilidades sencillas (puras, sin efectos)
export const getMediaJugador = (j) =>
  Math.round((j.ataque + j.creacion + j.defensa + j.energia) / 4);

export const getMediaEquipo = (equipo) =>
  Math.round(
    equipo.plantilla.reduce((acc, j) => acc + getMediaJugador(j), 0) /
      equipo.plantilla.length
  );

export const formatoMoneda = (valor) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(valor);

export const POSICION_LABEL = {
  POR: "Portero",
  DEF: "Defensa",
  MED: "Mediocampista",
  DEL: "Delantero",
};
