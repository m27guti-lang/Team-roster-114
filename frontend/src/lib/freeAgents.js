// Generador local de agentes libres para la pestaña Mercado.

const NOMBRES = [
  "Luca Bertoni", "Iván Salas", "Mateo Ruan", "Diego Carrasco", "Pablo Arce",
  "Joel Riquelme", "Aitor Vilar", "Tomás Cordero", "Saúl Mireles", "Yago Prieto",
  "Bastian Mejía", "Camilo Otero", "Iker Funes", "Noah Quispe", "Ezequiel Lema",
  "Thiago Vergara", "Rodrigo Pizarro", "Manuel Ibáñez", "Cristóbal Vidal",
  "Adrián Sotelo", "Damián Bauza", "Marco Gilabert", "Hernán Pomar",
  "Joaquín Brizuela", "Ariel Cifuentes", "Tadeo Espinoza",
];

const POSICIONES = ["POR", "DEF", "MED", "DEL"];

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const pickOne = (arr) => arr[rand(0, arr.length - 1)];

const generarAtributosPorPosicion = (pos) => {
  // perfiles ligeramente sesgados por posición
  switch (pos) {
    case "POR":
      return {
        ataque: rand(8, 25),
        creacion: rand(20, 45),
        defensa: rand(70, 92),
        energia: rand(60, 85),
      };
    case "DEF":
      return {
        ataque: rand(25, 50),
        creacion: rand(35, 60),
        defensa: rand(70, 92),
        energia: rand(65, 88),
      };
    case "MED":
      return {
        ataque: rand(50, 78),
        creacion: rand(65, 90),
        defensa: rand(50, 75),
        energia: rand(70, 92),
      };
    case "DEL":
    default:
      return {
        ataque: rand(70, 92),
        creacion: rand(60, 85),
        defensa: rand(25, 50),
        energia: rand(70, 92),
      };
  }
};

const calcMedia = (a) =>
  Math.round((a.ataque + a.creacion + a.defensa + a.energia) / 4);

const calcPrecio = (media, edad) => {
  // jugadores jóvenes con media alta = caros
  const base = media * 90000;
  const factorEdad = edad <= 23 ? 1.35 : edad <= 28 ? 1.1 : edad <= 32 ? 0.85 : 0.55;
  const ruido = 0.85 + Math.random() * 0.3;
  return Math.round((base * factorEdad * ruido) / 50000) * 50000;
};

let _seq = 0;
const nextId = () => {
  _seq += 1;
  return `fa-${Date.now().toString(36)}-${_seq}`;
};

export const generarAgenteLibre = () => {
  const posicion = pickOne(POSICIONES);
  const atributos = generarAtributosPorPosicion(posicion);
  const edad = rand(19, 34);
  const nombre = pickOne(NOMBRES);
  const media = calcMedia(atributos);
  const precio = calcPrecio(media, edad);
  return {
    id: nextId(),
    nombre,
    edad,
    posicion,
    ...atributos,
    media,
    precio,
  };
};

export const generarMercado = (cantidad = 3) => {
  const usados = new Set();
  const lista = [];
  let safety = 0;
  while (lista.length < cantidad && safety < 100) {
    const ag = generarAgenteLibre();
    if (!usados.has(ag.nombre)) {
      usados.add(ag.nombre);
      lista.push(ag);
    }
    safety += 1;
  }
  return lista;
};
