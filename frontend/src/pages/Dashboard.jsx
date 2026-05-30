import { useMemo, useState } from "react";
import {
  equipos,
  formatoMoneda,
  getMediaEquipo,
  getMediaJugador,
  POSICION_LABEL,
} from "@/data/teams";
import TeamSidebar from "@/components/fm/TeamSidebar";
import TeamHeader from "@/components/fm/TeamHeader";
import SquadTable from "@/components/fm/SquadTable";
import PlayerDetail from "@/components/fm/PlayerDetail";
import JsonViewer from "@/components/fm/JsonViewer";
import { Code2 } from "lucide-react";

export default function Dashboard() {
  const [equipoId, setEquipoId] = useState(equipos[0].id);
  const [jugadorId, setJugadorId] = useState(equipos[0].plantilla[0].id);
  const [showJson, setShowJson] = useState(false);

  const equipo = useMemo(
    () => equipos.find((e) => e.id === equipoId),
    [equipoId]
  );
  const jugador = useMemo(
    () => equipo.plantilla.find((j) => j.id === jugadorId) || equipo.plantilla[0],
    [equipo, jugadorId]
  );

  const handleSelectEquipo = (id) => {
    setEquipoId(id);
    const newTeam = equipos.find((e) => e.id === id);
    setJugadorId(newTeam.plantilla[0].id);
  };

  return (
    <div
      data-testid="dashboard-root"
      className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-[280px_1fr] bg-[#0A0A0A]"
    >
      <TeamSidebar
        equipos={equipos}
        equipoId={equipoId}
        onSelect={handleSelectEquipo}
      />

      <main className="relative w-full">
        <div className="tactical-bg">
          <TeamHeader
            equipo={equipo}
            mediaEquipo={getMediaEquipo(equipo)}
            presupuesto={formatoMoneda(equipo.presupuesto)}
          />
        </div>

        <section className="px-6 md:px-10 py-8 anim-in">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="label-tracked text-zinc-500">Plantilla</p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight uppercase">
                11 Jugadores
              </h2>
            </div>

            <button
              data-testid="toggle-json-btn"
              onClick={() => setShowJson((v) => !v)}
              className="inline-flex items-center gap-2 border border-white/10 hover:border-white/30 hover:bg-white/5 transition-colors px-4 py-2 text-xs uppercase tracking-[0.2em] text-zinc-300"
            >
              <Code2 className="w-4 h-4" />
              {showJson ? "Ocultar JSON" : "Ver JSON"}
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6">
            <SquadTable
              plantilla={equipo.plantilla}
              jugadorId={jugador.id}
              onSelect={setJugadorId}
            />
            <PlayerDetail
              jugador={jugador}
              equipo={equipo}
              media={getMediaJugador(jugador)}
              posicionLabel={POSICION_LABEL[jugador.posicion]}
            />
          </div>

          {showJson && (
            <div className="mt-8">
              <JsonViewer data={equipo} />
            </div>
          )}
        </section>

        <footer className="px-6 md:px-10 py-8 border-t border-white/5">
          <p className="text-xs text-zinc-600 uppercase tracking-[0.2em]">
            Football Manager · Datos locales · Fase 1
          </p>
        </footer>
      </main>
    </div>
  );
}
