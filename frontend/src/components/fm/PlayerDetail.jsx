import { Hash } from "lucide-react";

const ATTRS = [
  { key: "ataque",   label: "Ataque",   color: "#FF3B30" },
  { key: "creacion", label: "Creación", color: "#007AFF" },
  { key: "defensa",  label: "Defensa",  color: "#FFCC00" },
  { key: "energia",  label: "Energía",  color: "#34C759" },
];

const AttrRow = ({ label, value, color, testId }) => (
  <div data-testid={testId} className="py-3 border-b border-white/5 last:border-b-0">
    <div className="flex items-center justify-between mb-2">
      <span className="label-tracked text-zinc-400">{label}</span>
      <span className="font-display text-2xl font-extrabold tabular-nums" style={{ color }}>
        {value}
      </span>
    </div>
    <div className="attr-bar">
      <span style={{ width: `${value}%`, background: color }} />
    </div>
  </div>
);

export default function PlayerDetail({ jugador, equipo, media, posicionLabel }) {
  return (
    <aside
      data-testid="player-detail"
      className="border border-white/10 bg-[#141414] p-6 lg:p-7 h-fit lg:sticky lg:top-6 anim-in"
    >
      <p className="label-tracked text-[#007AFF]">Ficha del jugador</p>

      <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight mt-2 leading-tight">
        {jugador.nombre}
      </h3>

      <div className="mt-1 flex items-center gap-3 text-sm text-zinc-400">
        <span>{posicionLabel}</span>
        <span className="w-1 h-1 bg-zinc-600 rounded-full" />
        <span>{jugador.edad} años</span>
        <span className="w-1 h-1 bg-zinc-600 rounded-full" />
        <span className="font-mono inline-flex items-center gap-1 text-zinc-500">
          <Hash className="w-3 h-3" />
          {jugador.id}
        </span>
      </div>

      <div className="mt-5 p-4 border border-white/10 bg-[#0A0A0A]">
        <div className="flex items-baseline justify-between">
          <span className="label-tracked text-zinc-500">Media global</span>
          <span className="font-display text-5xl font-extrabold tabular-nums text-white">
            {media}
          </span>
        </div>
        <p className="text-[11px] text-zinc-600 mt-1">
          {equipo.nombre}
        </p>
      </div>

      <div className="mt-5">
        {ATTRS.map((a) => (
          <AttrRow
            key={a.key}
            label={a.label}
            value={jugador[a.key]}
            color={a.color}
            testId={`attr-${a.key}`}
          />
        ))}
      </div>
    </aside>
  );
}
