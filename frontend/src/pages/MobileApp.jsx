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

// Registro de tabs → componentes. Sustituye al switch.
const TAB_COMPONENTS = {
  plantilla: PlantillaTab,
  tacticas: TacticasTab,
  mercado: MercadoTab,
  partido: PartidoTab,
};

// Construye las props específicas por tab. Mantenerlo fuera del render
// principal mantiene el componente raíz pequeño.
const buildTabProps = ({ tab, state, actions, handleTerminarPartido }) => {
  const { miEquipo, formacionId, mercado, rival, jornada, tablaOrdenada } = state;
  switch (tab) {
    case "plantilla":
      return { equipo: miEquipo, onRecargarEnergia: actions.recargarEnergia };
    case "tacticas":
      return {
        equipo: miEquipo,
        formacionId,
        onChange: actions.setFormacionId,
      };
    case "mercado":
      return {
        mercado,
        presupuesto: miEquipo.presupuesto,
        onFichar: actions.ficharJugador,
        onRefrescar: actions.refrescarMercado,
        onComprarPresupuesto: actions.comprarPresupuesto,
      };
    case "partido":
      return {
        equipo: miEquipo,
        formacionId,
        rival,
        jornada,
        tabla: tablaOrdenada,
        miEquipoId: miEquipo.id,
        onTerminarPartido: handleTerminarPartido,
      };
    default:
      return {};
  }
};

export default function MobileApp() {
  const { state, actions } = useFootballManager();
  const { miEquipo, tabActiva, rival, equiposBase } = state;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [tabActiva]);

  const handleTerminarPartido = useMemo(
    () => (resumen) => actions.terminarPartido({ ...resumen, rival }),
    [actions, rival]
  );

  if (!miEquipo) {
    return (
      <TeamSelector equipos={equiposBase} onSelect={actions.seleccionarEquipo} />
    );
  }

  const TabComponent = TAB_COMPONENTS[tabActiva];
  const tabProps = buildTabProps({
    tab: tabActiva,
    state,
    actions,
    handleTerminarPartido,
  });

  return (
    <div
      data-testid="mobile-app-root"
      className="min-h-screen w-full bg-[#0A0A0A] text-white flex justify-center"
    >
      <div className="w-full max-w-md min-h-screen flex flex-col pb-52 sm:pb-40 relative">
        <MobileTopBar equipo={miEquipo} onChangeTeam={actions.resetMiEquipo} />
        <main className="flex-1">
          {TabComponent ? <TabComponent {...tabProps} /> : null}
        </main>
        <AdBanner />
        <BottomNav active={tabActiva} onChange={actions.setTabActiva} />
      </div>
    </div>
  );
}
