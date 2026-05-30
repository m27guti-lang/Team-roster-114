import { formatoMoneda, POSICION_LABEL } from "@/data/teams";
import { RefreshCw, Plus, Lock } from "lucide-react";

const POS_COLOR = {
  POR: "#FFCC00",
  DEF: "#34C759",
  MED: "#007AFF",
  DEL: "#FF3B30",
};

const MicroAttr = ({ label, value, color }) => (
  <div className="flex-1">
    <div className="flex items-center justify-between mb-1">
      <span className="text-[9px] uppercase tracking-[0.15em] text-zinc-500">{label}</span>
      <span className="font-mono text-[11px] tabular-nums" style={{ color }}>
        {value}
      </span>
    </div>
    <div className="attr-bar">
      <span style={{ width: `${value}%`, background: color }} />
    </div>
  </div>
);

const AgenteCard = ({ agente, asequible, onFichar }) => {
  const color = POS_COLOR[agente.posicion];
  return (
    <div
      data-testid={`mercado-card-${agente.id}`}
      className="border border-white/10 bg-[#141414] p-4"
    >
      <div className="flex items-start gap-3">
        <span
          className="inline-flex items-center justify-center w-10 h-7 text-[11px] font-bold tracking-wider"
          style={{
            color,
            borderTop: `1px solid ${color}`,
            borderBottom: `1px solid ${color}`,
          }}
        >
          {agente.posicion}
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-display font-extrabold uppercase tracking-tight text-base leading-tight">
            {agente.nombre}
          </p>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            {POSICION_LABEL[agente.posicion]} · {agente.edad} años · Media{" "}
            <span className="text-white font-mono">{agente.media}</span>
          </p>
        </div>
        <div className="text-right">
          <p className="label-tracked text-zinc-500 text-[9px]">Precio</p>
          <p className="font-mono text-sm tabular-nums text-white mt-0.5">
            {formatoMoneda(agente.precio)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <MicroAttr label="Ataque"   value={agente.ataque}   color="#FF3B30" />
        <MicroAttr label="Creación" value={agente.creacion} color="#007AFF" />
        <MicroAttr label="Defensa"  value={agente.defensa}  color="#FFCC00" />
        <MicroAttr label="Energía"  value={agente.energia}  color="#34C759" />
      </div>

      <button
        data-testid={`fichar-btn-${agente.id}`}
        onClick={() => onFichar(agente)}
        disabled={!asequible}
        className={`mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors ${
          asequible
            ? "bg-[#007AFF] hover:bg-[#0a84ff] text-white"
            : "bg-white/[0.03] text-zinc-600 border border-white/10 cursor-not-allowed"
        }`}
      >
        {asequible ? (
          <>
            <Plus className="w-3.5 h-3.5" /> Fichar
          </>
        ) : (
          <>
            <Lock className="w-3.5 h-3.5" /> Presupuesto bajo
          </>
        )}
      </button>
    </div>
  );
};

export default function MercadoTab({ mercado, presupuesto, onFichar, onRefrescar }) {
  return (
    <section data-testid="tab-content-mercado" className="anim-in">
      <div className="px-5 pt-6 pb-3 flex items-end justify-between">
        <div>
          <p className="label-tracked text-[#007AFF]">Mercado</p>
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight mt-1">
            Agentes libres
          </h2>
          <p className="text-xs text-zinc-500 mt-1">
            3 jugadores disponibles. Decide rápido antes de que firmen con otros.
          </p>
        </div>
        <button
          data-testid="refrescar-mercado-btn"
          onClick={onRefrescar}
          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-zinc-400 hover:text-white border border-white/10 hover:border-white/30 px-2.5 py-1.5"
        >
          <RefreshCw className="w-3 h-3" />
          Refrescar
        </button>
      </div>

      <div className="px-5 space-y-3">
        {mercado.length === 0 ? (
          <div className="border border-dashed border-white/10 px-5 py-12 text-center">
            <p className="text-sm text-zinc-400">No quedan agentes libres.</p>
            <p className="text-[11px] text-zinc-600 mt-1">
              Pulsa "Refrescar" para generar nuevos.
            </p>
          </div>
        ) : (
          mercado.map((a) => (
            <AgenteCard
              key={a.id}
              agente={a}
              asequible={a.precio <= presupuesto}
              onFichar={onFichar}
            />
          ))
        )}
      </div>
    </section>
  );
}
