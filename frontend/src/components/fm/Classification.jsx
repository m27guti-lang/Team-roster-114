import { Crown } from "lucide-react";

export default function Classification({ tabla, miEquipoId }) {
  return (
    <div data-testid="classification" className="border border-white/10 bg-[#141414]">
      <div className="grid grid-cols-[28px_1fr_28px_28px_28px_28px_36px] px-3 py-2 border-b border-white/10 label-tracked text-zinc-500 text-[9px]">
        <span>#</span>
        <span>Equipo</span>
        <span className="text-right">PJ</span>
        <span className="text-right">V</span>
        <span className="text-right">E</span>
        <span className="text-right">D</span>
        <span className="text-right">Pts</span>
      </div>
      <ul>
        {tabla.map((row, idx) => {
          const yo = row.equipoId === miEquipoId;
          return (
            <li
              key={row.equipoId}
              data-testid={`clasif-row-${row.equipoId}`}
              className={`grid grid-cols-[28px_1fr_28px_28px_28px_28px_36px] px-3 py-2.5 items-center border-b border-white/5 last:border-b-0 ${
                yo ? "bg-[#007AFF]/8 border-l-2 border-l-[#007AFF]" : ""
              }`}
            >
              <span className="font-mono text-zinc-500 text-[11px]">
                {idx + 1}
              </span>
              <div className="flex items-center gap-1.5 min-w-0">
                {yo && <Crown className="w-3 h-3 text-[#007AFF] shrink-0" />}
                <span
                  className={`font-display font-bold uppercase tracking-tight text-[12px] leading-tight truncate ${
                    yo ? "text-white" : "text-zinc-300"
                  }`}
                >
                  {row.nombre}
                </span>
              </div>
              <span className="text-right font-mono text-[11px] text-zinc-400 tabular-nums">{row.pj}</span>
              <span className="text-right font-mono text-[11px] text-[#34C759] tabular-nums">{row.v}</span>
              <span className="text-right font-mono text-[11px] text-[#FFCC00] tabular-nums">{row.e}</span>
              <span className="text-right font-mono text-[11px] text-[#FF3B30] tabular-nums">{row.d}</span>
              <span
                data-testid={`clasif-pts-${row.equipoId}`}
                className="text-right font-display font-extrabold tabular-nums text-sm text-white"
              >
                {row.pts}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
