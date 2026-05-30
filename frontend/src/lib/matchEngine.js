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

  // 9 ventanas de 10' (10, 20, ..., 90)
  for (let ventana = 1; ventana <= 9; ventana += 1) {
    const minuto = ventana * 10 - rand(0, 9);

    // Tirada ofensiva local vs defensa visitante
    const tiradaMia = miPromedio.ataque + rand(0, 35);
    const defensaRival = rivalPromedio.defensa + rand(0, 25);
    const diffMia = tiradaMia - defensaRival;

    // Tirada ofensiva visitante vs defensa local
    const tiradaRival = rivalPromedio.ataque + rand(0, 35);
    const defensaMia = miPromedio.defensa + rand(0, 25);
    const diffRival = tiradaRival - defensaMia;

    // Resolver primero la jugada más clara
    const jugadas = [
      { lado: "local", diff: diffMia },
      { lado: "visitante", diff: diffRival },
    ].sort((a, b) => b.diff - a.diff);

    let huboGol = false;
    for (const j of jugadas) {
      if (j.diff > 20 && !huboGol) {
        if (j.lado === "local") {
          golesLocal += 1;
          eventos.push({
            minuto,
            tipo: "gol-local",
            mensaje: `Minuto ${minuto}: ${aplicarTokens(
              pickOne(NARRACION_GOL_LOCAL),
              miNombre,
              minuto
            )}`,
            golesLocal,
            golesVisitante,
          });
        } else {
          golesVisitante += 1;
          eventos.push({
            minuto,
            tipo: "gol-visitante",
            mensaje: `Minuto ${minuto}: ${aplicarTokens(
              pickOne(NARRACION_GOL_VISITANTE),
              rivalNombre,
              minuto
            )}`,
            golesLocal,
            golesVisitante,
          });
        }
        huboGol = true;
      }
    }

    if (huboGol) continue;

    // Si nadie marcó, narrar la mejor ocasión o neutro
    const mejor = jugadas[0];
    if (mejor.diff > 8) {
      const txt =
        mejor.lado === "local"
          ? aplicarTokens(pickOne(NARRACION_CHANCE_LOCAL), miNombre, minuto)
          : aplicarTokens(
              pickOne(NARRACION_CHANCE_VISITANTE),
              rivalNombre,
              minuto
            );
      eventos.push({
        minuto,
        tipo: mejor.lado === "local" ? "ocasion-local" : "ocasion-visitante",
        mensaje: txt,
        golesLocal,
        golesVisitante,
      });
    } else {
      eventos.push({
        minuto,
        tipo: "neutro",
        mensaje: aplicarTokens(pickOne(NARRACION_NEUTRA), "", minuto),
        golesLocal,
        golesVisitante,
      });
    }
  }

  // Evento final
  let resultado;
  if (golesLocal > golesVisitante) resultado = "victoria";
  else if (golesLocal < golesVisitante) resultado = "derrota";
  else resultado = "empate";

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
