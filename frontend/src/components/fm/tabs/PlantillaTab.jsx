import { useState } from "react";
import { POSICION_LABEL, getMediaJugador } from "@/data/teams";
import { Battery, Play } from "lucide-react";
import RewardedAdModal from "@/components/fm/RewardedAdModal";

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
            data-testid={`energia-${jugador.id}`}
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

export default function PlantillaTab({ equipo, onRecargarEnergia }) {
  const [adOpen, setAdOpen] = useState(false);

  const energiaPromedio = Math.round(
    equipo.plantilla.reduce((acc, j) => acc + j.energia, 0) / equipo.plantilla.length
  );

  const handleReward = () => {
    onRecargarEnergia();
  };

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

      {/* Tarjeta de energía global + botón anuncio recompensado */}
      <div className="px-5 mb-3">
        <div className="border border-white/10 bg-[#141414] p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#34C759]/10 border border-[#34C759]/30 flex items-center justify-center shrink-0">
              <Battery className="w-5 h-5 text-[#34C759]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="label-tracked text-zinc-500 text-[10px]">Energía media del equipo</p>
              <p
                data-testid="energia-promedio"
                className="font-display text-2xl font-extrabold tabular-nums leading-none mt-1"
                style={{ color: energyTone(energiaPromedio) }}
              >
                {energiaPromedio}
              </p>
            </div>
          </div>
          <button
            data-testid="recargar-energia-btn"
            onClick={() => setAdOpen(true)}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#34C759] hover:bg-[#2fb350] text-black text-xs font-bold uppercase tracking-[0.2em] transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Ver anuncio para recuperar Energía
          </button>
          <p className="text-[10px] text-zinc-600 text-center mt-2 uppercase tracking-[0.15em]">
            Vídeo recompensado · ~5 segundos
          </p>
        </div>
      </div>

      <ul className="border-y border-white/10 bg-[#141414]">
        {equipo.plantilla.map((j, idx) => (
          <PlayerRow key={j.id} jugador={j} index={idx} />
        ))}
      </ul>

      {adOpen && (
        <RewardedAdModal
          onClose={() => setAdOpen(false)}
          onReward={handleReward}
          recompensa="Energía de toda tu plantilla restaurada al 100%."
        />
      )}
    </section>
  );
}
