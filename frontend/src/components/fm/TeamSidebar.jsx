import { Shield, Trophy } from "lucide-react";
import { formatoMoneda, getMediaEquipo } from "@/data/teams";

export default function TeamSidebar({ equipos, equipoId, onSelect }) {
  return (
    <aside
      data-testid="team-sidebar"
      className="border-r border-white/5 bg-[#0A0A0A] lg:sticky lg:top-0 lg:h-screen overflow-y-auto"
    >
      <div className="px-6 py-7 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#007AFF] flex items-center justify-center">
            <Trophy className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="font-display text-lg font-extrabold uppercase tracking-tight leading-none">
              FM Console
            </p>
            <p className="label-tracked text-zinc-500 mt-1">
              Liga · 2026
            </p>
          </div>
        </div>
      </div>

      <nav className="py-4">
        <p className="px-6 mb-2 label-tracked text-zinc-500">Equipos</p>
        <ul>
          {equipos.map((e) => {
            const activo = e.id === equipoId;
            return (
              <li key={e.id}>
                <button
                  data-testid={`team-option-${e.id}`}
                  onClick={() => onSelect(e.id)}
                  className={`w-full text-left px-6 py-4 flex items-start gap-3 border-l-2 transition-all ${
                    activo
                      ? "border-[#007AFF] bg-white/[0.03]"
                      : "border-transparent hover:bg-white/[0.02] hover:border-white/10"
                  }`}
                >
                  <Shield
                    className={`w-4 h-4 mt-1 ${
                      activo ? "text-[#007AFF]" : "text-zinc-500"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className={`font-display font-bold uppercase tracking-tight text-base leading-tight truncate ${
                        activo ? "text-white" : "text-zinc-300"
                      }`}
                    >
                      {e.nombre}
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-1">
                      {e.ciudad} · Media {getMediaEquipo(e)}
                    </p>
                    <p className="text-[11px] text-zinc-600 font-mono mt-0.5">
                      {formatoMoneda(e.presupuesto)}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
