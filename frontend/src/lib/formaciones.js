// Definiciones de tácticas/formaciones y aplicación de bonificaciones globales
// a los atributos promedio del equipo.

export const FORMACIONES = [
  {
    id: "4-4-2",
    nombre: "4-4-2",
    estilo: "Equilibrado",
    descripcion: "Bloque sólido y trabajo coral. Equilibrio entre defensa y energía.",
    bonus: { ataque: 0, creacion: 0, defensa: 5, energia: 5 },
    distribucion: { POR: 1, DEF: 4, MED: 4, DEL: 2 },
  },
  {
    id: "4-3-3",
    nombre: "4-3-3",
    estilo: "Ofensivo",
    descripcion: "Presión alta y triángulos ofensivos. Más ataque, menos defensa.",
    bonus: { ataque: 8, creacion: 5, defensa: -3, energia: 0 },
    distribucion: { POR: 1, DEF: 4, MED: 3, DEL: 3 },
  },
  {
    id: "3-5-2",
    nombre: "3-5-2",
    estilo: "Control",
    descripcion: "Dominio en el medio campo, riesgo atrás. Creación y energía al alza.",
    bonus: { ataque: 0, creacion: 5, defensa: -5, energia: 5 },
    distribucion: { POR: 1, DEF: 3, MED: 5, DEL: 2 },
  },
];

export const getFormacion = (id) =>
  FORMACIONES.find((f) => f.id === id) || FORMACIONES[0];

const clamp = (v) => Math.max(1, Math.min(99, v));

// Promedio base por atributo sobre la plantilla
export const promedioBase = (plantilla) => {
  if (!plantilla.length) return { ataque: 0, creacion: 0, defensa: 0, energia: 0 };
  const total = plantilla.reduce(
    (acc, j) => ({
      ataque: acc.ataque + j.ataque,
      creacion: acc.creacion + j.creacion,
      defensa: acc.defensa + j.defensa,
      energia: acc.energia + j.energia,
    }),
    { ataque: 0, creacion: 0, defensa: 0, energia: 0 }
  );
  const n = plantilla.length;
  return {
    ataque: Math.round(total.ataque / n),
    creacion: Math.round(total.creacion / n),
    defensa: Math.round(total.defensa / n),
    energia: Math.round(total.energia / n),
  };
};

// Aplica el bonus de la formación al promedio
export const promedioConFormacion = (plantilla, formacionId) => {
  const base = promedioBase(plantilla);
  const f = getFormacion(formacionId);
  return {
    base,
    bonus: f.bonus,
    ajustado: {
      ataque: clamp(base.ataque + f.bonus.ataque),
      creacion: clamp(base.creacion + f.bonus.creacion),
      defensa: clamp(base.defensa + f.bonus.defensa),
      energia: clamp(base.energia + f.bonus.energia),
    },
  };
};
