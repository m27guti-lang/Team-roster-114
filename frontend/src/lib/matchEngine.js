// Motor de simulación de partido.
// Genera la lista completa de eventos del partido en función de los
// promedios ya ajustados por la formación del jugador y del rival.

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const pickOne = (arr) => arr[rand(0, arr.length - 1)];

const NARRACION_GOL_LOCAL = [
  "¡GOOOL! {team} marca tras una jugada brillante.",
  "¡GOL de {team}! El delantero define con clase.",
  "¡GOOOL! Centro al área y cabezazo imposible para el portero.",
  "¡GOL de {team} tras un contragolpe letal!",
];

const NARRACION_GOL_VISITANTE = [
  "¡GOL del rival! {team} sorprende con un contraataque.",
  "¡Anota {team}! Mal despeje y aprovecharon el rebote.",
  "¡GOL del visitante! {team} silencia el estadio.",
  "¡GOL de {team} desde fuera del área!",
];

const NARRACION_CHANCE_LOCAL = [
  "Minuto {min}: Disparo de {team}, la atajó el portero.",
  "Minuto {min}: Casi gol de {team}, balón al palo.",
  "Minuto {min}: {team} llega con peligro pero falla la definición.",
  "Minuto {min}: Tiro libre peligroso de {team}, se va por arriba.",
];

const NARRACION_CHANCE_VISITANTE = [
  "Minuto {min}: {team} prueba de lejos, despeja el portero.",
  "Minuto {min}: Contraataque del rival, llega con peligro.",
  "Minuto {min}: {team} amenaza pero la defensa responde.",
  "Minuto {min}: Cabezazo del rival, fuera por poco.",
];

const NARRACION_NEUTRA = [
  "Minuto {min}: Posesión repartida en el mediocampo.",
  "Minuto {min}: Falta en zona de creación.",
  "Minuto {min}: Cambio de ritmo, el partido se aprieta.",
  "Minuto {min}: Amonestación, sube la tensión.",
  "Minuto {min}: Saque de banda largo, sin peligro.",
];

const aplicarTokens = (txt, team, min) =>
  txt.replace("{team}", team).replace("{min}", String(min));

// Calcula tiradas y diferencias para un equipo atacante vs defensor.
const calcularDuelo = (atacante, defensa) => ({
  ataque: atacante + rand(0, 35),
  defensa: defensa + rand(0, 25),
});

// Construye el evento de gol para un lado concreto.
const eventoGol = ({ lado, minuto, equipoNombre, golesLocal, golesVisitante }) => {
  const narracion =
    lado === "local" ? NARRACION_GOL_LOCAL : NARRACION_GOL_VISITANTE;
  return {
    minuto,
    tipo: lado === "local" ? "gol-local" : "gol-visitante",
    mensaje: `Minuto ${minuto}: ${aplicarTokens(
      pickOne(narracion),
      equipoNombre,
      minuto
    )}`,
    golesLocal,
    golesVisitante,
  };
};

const eventoOcasion = ({ lado, minuto, equipoNombre, golesLocal, golesVisitante }) => ({
  minuto,
  tipo: lado === "local" ? "ocasion-local" : "ocasion-visitante",
  mensaje: aplicarTokens(
    pickOne(lado === "local" ? NARRACION_CHANCE_LOCAL : NARRACION_CHANCE_VISITANTE),
    equipoNombre,
    minuto
  ),
  golesLocal,
  golesVisitante,
});

const eventoNeutro = ({ minuto, golesLocal, golesVisitante }) => ({
  minuto,
  tipo: "neutro",
  mensaje: aplicarTokens(pickOne(NARRACION_NEUTRA), "", minuto),
  golesLocal,
  golesVisitante,
});

// Resuelve una ventana de 10 minutos. Devuelve el evento generado y los
// nuevos goles totales tras esa ventana.
const resolverVentana = ({
  ventana,
  miPromedio,
  rivalPromedio,
  miNombre,
  rivalNombre,
  golesLocal,
  golesVisitante,
}) => {
  const minuto = ventana * 10 - rand(0, 9);

  const ataqueLocal = calcularDuelo(miPromedio.ataque, rivalPromedio.defensa);
  const ataqueVisitante = calcularDuelo(
    rivalPromedio.ataque,
    miPromedio.defensa
  );

  const jugadas = [
    { lado: "local", diff: ataqueLocal.ataque - ataqueLocal.defensa, equipo: miNombre },
    { lado: "visitante", diff: ataqueVisitante.ataque - ataqueVisitante.defensa, equipo: rivalNombre },
  ].sort((a, b) => b.diff - a.diff);

  const mejor = jugadas[0];

  if (mejor.diff > 20) {
    const nuevoLocal = golesLocal + (mejor.lado === "local" ? 1 : 0);
    const nuevoVisitante = golesVisitante + (mejor.lado === "visitante" ? 1 : 0);
    return {
      evento: eventoGol({
        lado: mejor.lado,
        minuto,
        equipoNombre: mejor.equipo,
        golesLocal: nuevoLocal,
        golesVisitante: nuevoVisitante,
      }),
      golesLocal: nuevoLocal,
      golesVisitante: nuevoVisitante,
    };
  }

  if (mejor.diff > 8) {
    return {
      evento: eventoOcasion({
        lado: mejor.lado,
        minuto,
        equipoNombre: mejor.equipo,
        golesLocal,
        golesVisitante,
      }),
      golesLocal,
      golesVisitante,
    };
  }

  return {
    evento: eventoNeutro({ minuto, golesLocal, golesVisitante }),
    golesLocal,
    golesVisitante,
  };
};

// Devuelve la lista de eventos del partido y el resultado final.
//
// miPromedio / rivalPromedio: objetos {ataque, creacion, defensa, energia} 1-99
export const simularPartido = ({
  miNombre,
  miPromedio,
  rivalNombre,
  rivalPromedio,
}) => {
  const eventos = [];
  let golesLocal = 0;
  let golesVisitante = 0;

  for (let ventana = 1; ventana <= 9; ventana += 1) {
    const res = resolverVentana({
      ventana,
      miPromedio,
      rivalPromedio,
      miNombre,
      rivalNombre,
      golesLocal,
      golesVisitante,
    });
    eventos.push(res.evento);
    golesLocal = res.golesLocal;
    golesVisitante = res.golesVisitante;
  }

  // Resultado y evento final
  let resultado = "empate";
  if (golesLocal > golesVisitante) resultado = "victoria";
  else if (golesLocal < golesVisitante) resultado = "derrota";

  eventos.push({
    minuto: 90,
    tipo: "final",
    mensaje: `Minuto 90: ¡Final del partido! ${miNombre} ${golesLocal} - ${golesVisitante} ${rivalNombre}.`,
    golesLocal,
    golesVisitante,
  });

  return {
    eventos: eventos.map((ev, i) => ({ ...ev, id: `ev-${i}-${ev.minuto}-${ev.tipo}` })),
    golesLocal,
    golesVisitante,
    resultado,
  };
};

// Puntos según resultado para mi equipo y el rival
export const puntosPartido = (resultado) => {
  switch (resultado) {
    case "victoria":
      return { mios: 3, rivales: 0 };
    case "derrota":
      return { mios: 0, rivales: 3 };
    case "empate":
    default:
      return { mios: 1, rivales: 1 };
  }
};
