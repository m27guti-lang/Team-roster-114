import { Shield, RefreshCw } from "lucide-react";
import { formatoMoneda } from "@/data/teams";

export default function MobileTopBar({ equipo, onChangeTeam }) {
  return (
    <header
      data-testid="mobile-topbar"
      className="sticky top-0 z-30 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/5"
    >
      <div className="px-5 pt-5 pb-4 flex items-center gap-3">
        <div className="w-9 h-9 bg-[#007AFF]/15 border border-[#007AFF]/40 flex items-center justify-center">
          <Shield className="w-4 h-4 text-[#007AFF]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="label-tracked text-zinc-500 text-[10px]">Mi equipo</p>
          <p
            data-testid="topbar-team-name"
            className="font-display font-extrabold uppercase tracking-tight text-base leading-tight truncate"
          >
            {equipo.nombre}
          </p>
        </div>
        <button
          data-testid="change-team-btn"
          onClick={onChangeTeam}
          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-zinc-400 hover:text-white border border-white/10 hover:border-white/30 px-2.5 py-1.5"
        >
          <RefreshCw className="w-3 h-3" />
          Cambiar
        </button>
      </div>
      <div className="px-5 pb-3 flex items-center justify-between">
        <span className="label-tracked text-zinc-500">Presupuesto</span>
        <span
          data-testid="topbar-budget"
          className="font-mono text-sm text-[#34C759] tabular-nums"
        >
          {formatoMoneda(equipo.presupuesto)}
        </span>
      </div>
    </header>
  );
}
