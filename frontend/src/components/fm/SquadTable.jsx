import { getMediaJugador } from "@/data/teams";

const POS_COLOR = {
  POR: "#FFCC00",
  DEF: "#34C759",
  MED: "#007AFF",
  DEL: "#FF3B30",
};

const PositionPill = ({ pos }) => (
  <span
    className="inline-flex items-center justify-center w-9 h-6 text-[11px] font-bold tracking-wider"
    style={{
      color: POS_COLOR[pos],
      borderTop: `1px solid ${POS_COLOR[pos]}`,
      borderBottom: `1px solid ${POS_COLOR[pos]}`,
    }}
  >
    {pos}
  </span>
);

const MicroBar = ({ value, color }) => (
  <div className="flex items-center gap-2">
    <div className="attr-bar w-16">
      <span style={{ width: `${value}%`, background: color }} />
    </div>
    <span className="font-mono text-xs text-zinc-300 w-6 text-right">{value}</span>
  </div>
);

export default function SquadTable({ plantilla, jugadorId, onSelect }) {
  return (
    <div
      data-testid="squad-table"
      className="border border-white/10 bg-[#141414]"
    >
      <div className="grid grid-cols-[40px_50px_1fr_50px_repeat(4,minmax(0,1fr))_60px] px-4 py-3 border-b border-white/10 label-tracked text-zinc-500">
        <span>#</span>
        <span>Pos</span>
        <span>Nombre</span>
        <span>Edad</span>
        <span>Ataque</span>
        <span>Creación</span>
        <span>Defensa</span>
        <span>Energía</span>
        <span className="text-right">Media</span>
      </div>

      <ul>
        {plantilla.map((j, idx) => {
          const activo = j.id === jugadorId;
          return (
            <li key={j.id} className="row-zebra">
              <button
                data-testid={`player-row-${j.id}`}
                onClick={() => onSelect(j.id)}
                className={`w-full grid grid-cols-[40px_50px_1fr_50px_repeat(4,minmax(0,1fr))_60px] items-center px-4 py-3 text-left transition-colors ${
                  activo
                    ? "bg-[#007AFF]/10 border-l-2 border-[#007AFF]"
                    : "hover:bg-white/[0.02] border-l-2 border-transparent"
                }`}
              >
                <span className="font-mono text-zinc-500 text-xs">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <PositionPill pos={j.posicion} />
                <span className="font-display font-bold uppercase tracking-tight text-white truncate">
                  {j.nombre}
                </span>
                <span className="font-mono text-sm text-zinc-300">{j.edad}</span>
                <MicroBar value={j.ataque} color="#FF3B30" />
                <MicroBar value={j.creacion} color="#007AFF" />
                <MicroBar value={j.defensa} color="#FFCC00" />
                <MicroBar value={j.energia} color="#34C759" />
                <span className="font-display font-extrabold text-xl text-white text-right tabular-nums">
                  {getMediaJugador(j)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
