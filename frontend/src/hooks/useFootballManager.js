import { useCallback, useMemo, useState } from "react";
import { equipos as equiposBase, formatoMoneda } from "@/data/teams";
import { generarMercado } from "@/lib/freeAgents";
import { puntosPartido } from "@/lib/matchEngine";
import { toast } from "sonner";

const clonarEquipo = (eq) => ({
  ...eq,
  plantilla: eq.plantilla.map((j) => ({ ...j })),
});

const tablaInicial = () =>
  equiposBase.map((e) => ({
    equipoId: e.id,
    nombre: e.nombre,
    pj: 0,
    v: 0,
    e: 0,
    d: 0,
    pts: 0,
  }));

const ordenarTabla = (tabla) =>
  [...tabla].sort(
    (a, b) => b.pts - a.pts || b.v - a.v || a.nombre.localeCompare(b.nombre)
  );

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// Helpers que sustituyen los ternarios anidados dentro de `terminarPartido`.
const tituloResultado = (resultado) => {
  if (resultado === "victoria") return "¡Victoria!";
  if (resultado === "derrota") return "Derrota";
  return "Empate";
};

const descripcionPuntos = (resultado) => {
  if (resultado === "victoria") return "+3 pts";
  if (resultado === "empate") return "+1 pt";
  return "+0 pts";
};

// Devuelve el resultado opuesto desde la perspectiva del rival.
const resultadoDesdeRival = (resultado) => {
  if (resultado === "victoria") return "derrota";
  if (resultado === "derrota") return "victoria";
  return "empate";
};

// Acumula PJ/V/E/D/Pts a una fila de la clasificación según el resultado.
const aplicarResultadoEnFila = (row, resultado, ptsGanados) => ({
  ...row,
  pj: row.pj + 1,
  v: row.v + (resultado === "victoria" ? 1 : 0),
  e: row.e + (resultado === "empate" ? 1 : 0),
  d: row.d + (resultado === "derrota" ? 1 : 0),
  pts: row.pts + ptsGanados,
});

// Hook único que concentra TODA la lógica de estado del juego.
// Las pantallas se vuelven puramente presentacionales y consumen
// `state` + `actions` desde este hook.
export function useFootballManager() {
  const [miEquipo, setMiEquipo] = useState(null);
  const [tabActiva, setTabActiva] = useState("plantilla");
  const [formacionId, setFormacionId] = useState("4-4-2");
  const [mercado, setMercado] = useState(() => generarMercado(3));
  const [jornada, setJornada] = useState(0);
  const [tabla, setTabla] = useState(() => tablaInicial());

  // ---------- Acciones ----------

  const seleccionarEquipo = useCallback((equipoId) => {
    const base = equiposBase.find((e) => e.id === equipoId);
    if (!base) return;
    setMiEquipo(clonarEquipo(base));
    setTabActiva("plantilla");
    setFormacionId("4-4-2");
    setMercado(generarMercado(3));
    setJornada(0);
    setTabla(tablaInicial());
  }, []);

  const resetMiEquipo = useCallback(() => setMiEquipo(null), []);

  const ficharJugador = useCallback((agente) => {
    setMiEquipo((eq) => {
      if (!eq) return eq;
      if (agente.precio > eq.presupuesto) {
        toast.error("Presupuesto insuficiente", {
          description: `Faltan ${formatoMoneda(
            agente.precio - eq.presupuesto
          )} para fichar a ${agente.nombre}.`,
        });
        return eq;
      }
      const nuevoJugador = {
        id: `signed-${agente.id}`,
        nombre: agente.nombre,
        edad: agente.edad,
        posicion: agente.posicion,
        ataque: agente.ataque,
        creacion: agente.creacion,
        defensa: agente.defensa,
        energia: agente.energia,
      };
      toast.success("Fichaje completado", {
        description: `${agente.nombre} se une a ${eq.nombre} por ${formatoMoneda(
          agente.precio
        )}.`,
      });
      setMercado((m) => m.filter((a) => a.id !== agente.id));
      return {
        ...eq,
        presupuesto: eq.presupuesto - agente.precio,
        plantilla: [...eq.plantilla, nuevoJugador],
      };
    });
  }, []);

  const refrescarMercado = useCallback(() => {
    setMercado(generarMercado(3));
    toast("Mercado actualizado", {
      description: "Se han generado 3 nuevos agentes libres.",
    });
  }, []);

  const recargarEnergia = useCallback(() => {
    setMiEquipo((eq) =>
      eq
        ? {
            ...eq,
            plantilla: eq.plantilla.map((j) => ({ ...j, energia: 100 })),
          }
        : eq
    );
    toast.success("¡Energía restaurada!", {
      description: "Todos tus jugadores han recuperado el 100% de energía.",
    });
  }, []);

  const comprarPresupuesto = useCallback((monto) => {
    setMiEquipo((eq) =>
      eq ? { ...eq, presupuesto: eq.presupuesto + monto } : eq
    );
    toast.success("Pago aceptado", {
      description: `+${formatoMoneda(monto)} añadidos a tu presupuesto.`,
    });
  }, []);

  const terminarPartido = useCallback(
    ({ resultado, golesLocal, golesVisitante, rival }) => {
      const { mios, rivales } = puntosPartido(resultado);

      setMiEquipo((eq) =>
        eq
          ? {
              ...eq,
              plantilla: eq.plantilla.map((j) => ({
                ...j,
                energia: clamp(j.energia - 10, 1, 99),
              })),
            }
          : eq
      );

      setTabla((prev) =>
        prev.map((row) => {
          if (!miEquipo) return row;
          if (row.equipoId === miEquipo.id) {
            return aplicarResultadoEnFila(row, resultado, mios);
          }
          if (row.equipoId === rival.id) {
            return aplicarResultadoEnFila(row, resultadoDesdeRival(resultado), rivales);
          }
          return row;
        })
      );

      setJornada((j) => j + 1);

      toast(tituloResultado(resultado), {
        description: `${miEquipo?.nombre ?? ""} ${golesLocal} - ${golesVisitante} ${rival.nombre} · ${descripcionPuntos(resultado)} · −10 energía`,
      });
    },
    [miEquipo]
  );

  // ---------- Derivados ----------

  const rival = useMemo(() => {
    if (!miEquipo) return null;
    const otros = equiposBase.filter((e) => e.id !== miEquipo.id);
    return otros[jornada % otros.length];
  }, [miEquipo, jornada]);

  const tablaOrdenada = useMemo(() => ordenarTabla(tabla), [tabla]);

  return {
    state: {
      miEquipo,
      tabActiva,
      formacionId,
      mercado,
      jornada,
      rival,
      tablaOrdenada,
      equiposBase,
    },
    actions: {
      seleccionarEquipo,
      resetMiEquipo,
      setTabActiva,
      setFormacionId,
      ficharJugador,
      refrescarMercado,
      recargarEnergia,
      comprarPresupuesto,
      terminarPartido,
    },
  };
}
