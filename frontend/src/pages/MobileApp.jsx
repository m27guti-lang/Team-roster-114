import { useEffect, useMemo } from "react";
import { useFootballManager } from "@/hooks/useFootballManager";
import TeamSelector from "@/components/fm/TeamSelector";
import MobileTopBar from "@/components/fm/MobileTopBar";
import BottomNav from "@/components/fm/BottomNav";
import AdBanner from "@/components/fm/AdBanner";
import PlantillaTab from "@/components/fm/tabs/PlantillaTab";
import TacticasTab from "@/components/fm/tabs/TacticasTab";
import MercadoTab from "@/components/fm/tabs/MercadoTab";
import PartidoTab from "@/components/fm/tabs/PartidoTab";

// Pantalla raíz: SOLO composición. Toda la lógica vive en useFootballManager.
export default function MobileApp() {
  const { state, actions } = useFootballManager();
  const {
    miEquipo,
    tabActiva,
    formacionId,
    mercado,
    jornada,
    rival,
    tablaOrdenada,
    equiposBase,
  } = state;

  // Scroll al cambiar de tab
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [tabActiva]);

  // El callback que la pestaña Partido recibe debe pasarle el rival actual
  const handleTerminarPartido = useMemo(
    () => (resumen) => actions.terminarPartido({ ...resumen, rival }),
    [actions, rival]
  );

  if (!miEquipo) {
    return (
      <TeamSelector equipos={equiposBase} onSelect={actions.seleccionarEquipo} />
    );
  }

  const contenido = (() => {
    switch (tabActiva) {
      case "plantilla":
        return (
          <PlantillaTab
            equipo={miEquipo}
            onRecargarEnergia={actions.recargarEnergia}
          />
        );
      case "tacticas":
        return (
          <TacticasTab
            equipo={miEquipo}
            formacionId={formacionId}
            onChange={actions.setFormacionId}
          />
        );
      case "mercado":
        return (
          <MercadoTab
            mercado={mercado}
            presupuesto={miEquipo.presupuesto}
            onFichar={actions.ficharJugador}
            onRefrescar={actions.refrescarMercado}
            onComprarPresupuesto={actions.comprarPresupuesto}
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
            onTerminarPartido={handleTerminarPartido}
          />
        );
      default:
        return null;
    }
  })();

  return (
    <div
      data-testid="mobile-app-root"
      className="min-h-screen w-full bg-[#0A0A0A] text-white flex justify-center"
    >
      <div className="w-full max-w-md min-h-screen flex flex-col pb-52 sm:pb-40 relative">
        <MobileTopBar
          equipo={miEquipo}
          onChangeTeam={actions.resetMiEquipo}
        />
        <main className="flex-1">{contenido}</main>
        <AdBanner />
        <BottomNav active={tabActiva} onChange={actions.setTabActiva} />
      </div>
    </div>
  );
}
