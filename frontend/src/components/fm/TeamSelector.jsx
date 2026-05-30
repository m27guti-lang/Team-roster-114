import { Shield, ArrowRight } from "lucide-react";
import { formatoMoneda, getMediaEquipo } from "@/data/teams";

export default function TeamSelector({ equipos, onSelect }) {
  return (
    <div
      data-testid="team-selector"
      className="min-h-screen w-full bg-[#0A0A0A] text-white flex justify-center"
    >
      <div className="w-full max-w-md min-h-screen flex flex-col px-6 pt-14 pb-10">
        <p className="label-tracked text-[#007AFF]">Bienvenido, mánager</p>
        <h1 className="font-display text-5xl font-extrabold uppercase tracking-tight leading-[0.95] mt-2">
          Elige tu<br />equipo
        </h1>
        <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
          Tomarás el control de la plantilla, las tácticas y el presupuesto.
          Esta decisión define tu temporada.
        </p>

        <div className="mt-8 space-y-3">
          {equipos.map((e) => (
            <button
              key={e.id}
              data-testid={`select-team-${e.id}`}
              onClick={() => onSelect(e.id)}
              className="group w-full text-left border border-white/10 bg-[#141414] hover:border-[#007AFF] hover:bg-[#141414]/80 transition-all px-5 py-4 flex items-center gap-4"
            >
              <div className="w-10 h-10 bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#007AFF]/60 group-hover:bg-[#007AFF]/10 transition-colors">
                <Shield className="w-5 h-5 text-zinc-300 group-hover:text-[#007AFF]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-extrabold uppercase tracking-tight text-base leading-tight truncate">
                  {e.nombre}
                </p>
                <p className="text-[11px] text-zinc-500 mt-1">
                  {e.ciudad} · {e.estadio}
                </p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-[11px] text-zinc-400">
                    Media <span className="text-white font-mono">{getMediaEquipo(e)}</span>
                  </span>
                  <span className="text-[11px] text-zinc-600 font-mono">
                    {formatoMoneda(e.presupuesto)}
                  </span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-[#007AFF] group-hover:translate-x-0.5 transition-all" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
