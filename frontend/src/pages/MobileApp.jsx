import { useEffect, useMemo, useState } from "react";
import { equipos as equiposBase, formatoMoneda } from "@/data/teams";
import { generarMercado } from "@/lib/freeAgents";
import { puntosPartido } from "@/lib/matchEngine";
import TeamSelector from "@/components/fm/TeamSelector";
import MobileTopBar from "@/components/fm/MobileTopBar";
import BottomNav from "@/components/fm/BottomNav";
import AdBanner from "@/components/fm/AdBanner";
import PlantillaTab from "@/components/fm/tabs/PlantillaTab";
import TacticasTab from "@/components/fm/tabs/TacticasTab";
import MercadoTab from "@/components/fm/tabs/MercadoTab";
import PartidoTab from "@/components/fm/tabs/PartidoTab";
import { toast } from "sonner";

// Clona equipo para mutaciones (energía, fichajes, presupuesto)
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
  [...tabla].sort((a, b) => b.pts - a.pts || b.v - a.v || a.nombre.localeCompare(b.nombre));

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export default function MobileApp() {
  const [miEquipo, setMiEquipo] = useState(null);
  const [tabActiva, setTabActiva] = useState("plantilla");
  const [formacionId, setFormacionId] = useState("4-4-2");
  const [mercado, setMercado] = useState(() => generarMercado(3));
  const [jornada, setJornada] = useState(0);
  const [tabla, setTabla] = useState(() => tablaInicial());

  const seleccionarEquipo = (equipoId) => {
    const base = equiposBase.find((e) => e.id === equipoId);
    setMiEquipo(clonarEquipo(base));
    setTabActiva("plantilla");
    setFormacionId("4-4-2");
    setMercado(generarMercado(3));
    setJornada(0);
    setTabla(tablaInicial());
  };

  // Rival rotativo entre los otros 3 equipos
  const rival = useMemo(() => {
    if (!miEquipo) return null;
    const otros = equiposBase.filter((e) => e.id !== miEquipo.id);
    return otros[jornada % otros.length];
  }, [miEquipo, jornada]);

  const ficharJugador = (agente) => {
    if (!miEquipo) return;
    if (agente.precio > miEquipo.presupuesto) {
      toast.error("Presupuesto insuficiente", {
        description: `Faltan ${formatoMoneda(agente.precio - miEquipo.presupuesto)} para fichar a ${agente.nombre}.`,
      });
      return;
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
    setMiEquipo((eq) => ({
      ...eq,
      presupuesto: eq.presupuesto - agente.precio,
      plantilla: [...eq.plantilla, nuevoJugador],
    }));
    setMercado((m) => m.filter((a) => a.id !== agente.id));
    toast.success("Fichaje completado", {
      description: `${agente.nombre} se une a ${miEquipo.nombre} por ${formatoMoneda(agente.precio)}.`,
    });
  };

  const refrescarMercado = () => {
    setMercado(generarMercado(3));
    toast("Mercado actualizado", {
      description: "Se han generado 3 nuevos agentes libres.",
    });
  };

  const recargarEnergia = () => {
    setMiEquipo((eq) => ({
      ...eq,
      plantilla: eq.plantilla.map((j) => ({ ...j, energia: 100 })),
    }));
    toast.success("¡Energía restaurada!", {
      description: "Todos tus jugadores han recuperado el 100% de energía.",
    });
  };

  const comprarPresupuesto = (monto) => {
    setMiEquipo((eq) => ({
      ...eq,
      presupuesto: eq.presupuesto + monto,
    }));
    toast.success("Pago aceptado", {
      description: `+${formatoMoneda(monto)} añadidos a tu presupuesto.`,
    });
  };

  const terminarPartido = ({ resultado, golesLocal, golesVisitante }) => {
    if (!miEquipo || !rival) return;
    const { mios, rivales } = puntosPartido(resultado);

    // 1. Restar -10 energía a todos mis jugadores
    setMiEquipo((eq) => ({
      ...eq,
      plantilla: eq.plantilla.map((j) => ({
        ...j,
        energia: clamp(j.energia - 10, 1, 99),
      })),
    }));

    // 2. Actualizar clasificación (mi equipo + rival)
    setTabla((prev) =>
      prev.map((row) => {
        if (row.equipoId === miEquipo.id) {
          return {
            ...row,
            pj: row.pj + 1,
            v: row.v + (resultado === "victoria" ? 1 : 0),
            e: row.e + (resultado === "empate" ? 1 : 0),
            d: row.d + (resultado === "derrota" ? 1 : 0),
            pts: row.pts + mios,
          };
        }
        if (row.equipoId === rival.id) {
          const rivalRes =
            resultado === "victoria"
              ? "derrota"
              : resultado === "derrota"
              ? "victoria"
              : "empate";
          return {
            ...row,
            pj: row.pj + 1,
            v: row.v + (rivalRes === "victoria" ? 1 : 0),
            e: row.e + (rivalRes === "empate" ? 1 : 0),
            d: row.d + (rivalRes === "derrota" ? 1 : 0),
            pts: row.pts + rivales,
          };
        }
        return row;
      })
    );

    // 3. Avanzar jornada
    setJornada((j) => j + 1);

    // 4. Toast resumen
    const titulo =
      resultado === "victoria"
        ? "¡Victoria!"
        : resultado === "derrota"
        ? "Derrota"
        : "Empate";
    toast(titulo, {
      description: `${miEquipo.nombre} ${golesLocal} - ${golesVisitante} ${rival.nombre} · ${
        resultado === "victoria"
          ? "+3 pts"
          : resultado === "empate"
          ? "+1 pt"
          : "+0 pts"
      } · −10 energía`,
    });
  };

  // Scroll al cambiar de tab
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [tabActiva]);

  const tablaOrdenada = useMemo(() => ordenarTabla(tabla), [tabla]);

  const contenido = useMemo(() => {
    if (!miEquipo) return null;
    switch (tabActiva) {
      case "plantilla":
        return <PlantillaTab equipo={miEquipo} onRecargarEnergia={recargarEnergia} />;
      case "tacticas":
        return (
          <TacticasTab
            equipo={miEquipo}
            formacionId={formacionId}
            onChange={setFormacionId}
          />
        );
      case "mercado":
        return (
          <MercadoTab
            mercado={mercado}
            presupuesto={miEquipo.presupuesto}
            onFichar={ficharJugador}
            onRefrescar={refrescarMercado}
            onComprarPresupuesto={comprarPresupuesto}
          />
        );
      case "partido":
        return (
          <PartidoTab
            equipo={miEquipo}
            formacionId={formacionId}
            rival={rival}
            jornada={jornada}
            tabla={tablaOrdenada}
            miEquipoId={miEquipo.id}
            onTerminarPartido={terminarPartido}
          />
        );
      default:
        return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [miEquipo, tabActiva, formacionId, mercado, rival, jornada, tablaOrdenada]);

  if (!miEquipo) {
    return <TeamSelector equipos={equiposBase} onSelect={seleccionarEquipo} />;
  }

  return (
    <div
      data-testid="mobile-app-root"
      className="min-h-screen w-full bg-[#0A0A0A] text-white flex justify-center"
    >
      <div className="w-full max-w-md min-h-screen flex flex-col pb-52 sm:pb-40 relative">
        <MobileTopBar
          equipo={miEquipo}
          onChangeTeam={() => setMiEquipo(null)}
        />
        <main className="flex-1">{contenido}</main>
        <AdBanner />
        <BottomNav active={tabActiva} onChange={setTabActiva} />
      </div>
    </div>
  );
}
