import { POSICION_LABEL, getMediaJugador } from "@/data/teams";

const POS_COLOR = {
  POR: "#FFCC00",
  DEF: "#34C759",
  MED: "#007AFF",
  DEL: "#FF3B30",
};

const energyTone = (e) => {
  if (e >= 85) return "#34C759";
  if (e >= 70) return "#FFCC00";
  return "#FF3B30";
};

const PlayerRow = ({ jugador, index }) => {
  const color = POS_COLOR[jugador.posicion];
  const eColor = energyTone(jugador.energia);
  return (
    <li
      data-testid={`plantilla-row-${jugador.id}`}
      className="row-zebra px-5 py-3 flex items-center gap-3 border-b border-white/5 last:border-b-0"
    >
      <span className="font-mono text-[11px] text-zinc-600 w-6">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span
        className="inline-flex items-center justify-center w-9 h-6 text-[10px] font-bold tracking-wider"
        style={{
          color,
          borderTop: `1px solid ${color}`,
          borderBottom: `1px solid ${color}`,
        }}
      >
        {jugador.posicion}
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-display font-bold uppercase tracking-tight text-[15px] leading-tight truncate">
          {jugador.nombre}
        </p>
        <p className="text-[11px] text-zinc-500">
          {POSICION_LABEL[jugador.posicion]} · {jugador.edad} años · Media {getMediaJugador(jugador)}
        </p>
      </div>
      <div className="text-right w-24">
        <div className="flex items-center justify-end gap-2 mb-1">
          <span className="label-tracked text-zinc-500 text-[9px]">Energía</span>
          <span
            className="font-mono text-sm tabular-nums"
            style={{ color: eColor }}
          >
            {jugador.energia}
          </span>
        </div>
        <div className="attr-bar">
          <span style={{ width: `${jugador.energia}%`, background: eColor }} />
        </div>
      </div>
    </li>
  );
};

export default function PlantillaTab({ equipo }) {
  return (
    <section data-testid="tab-content-plantilla" className="anim-in">
      <div className="px-5 pt-6 pb-3">
        <p className="label-tracked text-[#007AFF]">Plantilla</p>
        <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight mt-1">
          {equipo.plantilla.length} Jugadores
        </h2>
        <p className="text-xs text-zinc-500 mt-1">
          Energía en tiempo real para decidir titulares y suplentes.
        </p>
      </div>

      <ul className="border-y border-white/10 bg-[#141414]">
        {equipo.plantilla.map((j, idx) => (
          <PlayerRow key={j.id} jugador={j} index={idx} />
        ))}
      </ul>
    </section>
  );
}
