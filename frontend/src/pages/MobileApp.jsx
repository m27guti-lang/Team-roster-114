import { useEffect, useMemo, useState } from "react";
import { equipos as equiposBase, formatoMoneda } from "@/data/teams";
import { generarMercado } from "@/lib/freeAgents";
import TeamSelector from "@/components/fm/TeamSelector";
import MobileTopBar from "@/components/fm/MobileTopBar";
import BottomNav from "@/components/fm/BottomNav";
import PlantillaTab from "@/components/fm/tabs/PlantillaTab";
import TacticasTab from "@/components/fm/tabs/TacticasTab";
import MercadoTab from "@/components/fm/tabs/MercadoTab";
import PartidoTab from "@/components/fm/tabs/PartidoTab";
import { toast } from "sonner";

// Clona el equipo base para permitir mutaciones en estado (fichajes, presupuesto, etc.)
const clonarEquipo = (eq) => ({
  ...eq,
  plantilla: eq.plantilla.map((j) => ({ ...j })),
});

export default function MobileApp() {
  const [miEquipo, setMiEquipo] = useState(null); // null = pantalla de selección
  const [tabActiva, setTabActiva] = useState("plantilla");
  const [formacionId, setFormacionId] = useState("4-4-2");
  const [mercado, setMercado] = useState(() => generarMercado(3));

  const seleccionarEquipo = (equipoId) => {
    const base = equiposBase.find((e) => e.id === equipoId);
    setMiEquipo(clonarEquipo(base));
  };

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

  // Scroll al inicio al cambiar de tab
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [tabActiva]);

  const contenido = useMemo(() => {
    if (!miEquipo) return null;
    switch (tabActiva) {
      case "plantilla":
        return <PlantillaTab equipo={miEquipo} />;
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
          />
        );
      case "partido":
        return (
          <PartidoTab
            equipo={miEquipo}
            formacionId={formacionId}
          />
        );
      default:
        return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [miEquipo, tabActiva, formacionId, mercado]);

  if (!miEquipo) {
    return <TeamSelector equipos={equiposBase} onSelect={seleccionarEquipo} />;
  }

  return (
    <div
      data-testid="mobile-app-root"
      className="min-h-screen w-full bg-[#0A0A0A] text-white flex justify-center"
    >
      <div className="w-full max-w-md min-h-screen flex flex-col pb-40 sm:pb-24 relative">
        <MobileTopBar
          equipo={miEquipo}
          onChangeTeam={() => setMiEquipo(null)}
        />
        <main className="flex-1">{contenido}</main>
        <BottomNav active={tabActiva} onChange={setTabActiva} />
      </div>
    </div>
  );
}
