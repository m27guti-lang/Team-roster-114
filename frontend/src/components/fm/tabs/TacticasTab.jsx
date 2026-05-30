import { FORMACIONES, promedioConFormacion } from "@/lib/formaciones";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const ATTRS = [
  { key: "ataque",   label: "Ataque",   color: "#FF3B30" },
  { key: "creacion", label: "Creación", color: "#007AFF" },
  { key: "defensa",  label: "Defensa",  color: "#FFCC00" },
  { key: "energia",  label: "Energía",  color: "#34C759" },
];

const DeltaIcon = ({ value }) => {
  if (value > 0) return <TrendingUp className="w-3.5 h-3.5 text-[#34C759]" />;
  if (value < 0) return <TrendingDown className="w-3.5 h-3.5 text-[#FF3B30]" />;
  return <Minus className="w-3.5 h-3.5 text-zinc-600" />;
};

const FormacionCard = ({ formacion, activo, onSelect }) => (
  <button
    data-testid={`formacion-${formacion.id}`}
    onClick={() => onSelect(formacion.id)}
    className={`w-full text-left border transition-all px-4 py-3 ${
      activo
        ? "border-[#007AFF] bg-[#007AFF]/8"
        : "border-white/10 bg-[#141414] hover:border-white/30"
    }`}
  >
    <div className="flex items-center justify-between">
      <span className="font-display text-2xl font-extrabold tabular-nums tracking-tight">
        {formacion.nombre}
      </span>
      <span
        className={`text-[10px] uppercase tracking-[0.18em] ${
          activo ? "text-[#007AFF]" : "text-zinc-500"
        }`}
      >
        {formacion.estilo}
      </span>
    </div>
    <p className="text-[11px] text-zinc-500 mt-1 leading-snug">
      {formacion.descripcion}
    </p>
  </button>
);

const AttrCompare = ({ label, color, base, ajustado, delta }) => (
  <div data-testid={`tactica-attr-${label.toLowerCase()}`} className="py-3 border-b border-white/5 last:border-b-0">
    <div className="flex items-center justify-between mb-2">
      <span className="label-tracked text-zinc-400">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono text-zinc-500 tabular-nums">{base}</span>
        <span className="text-zinc-700">→</span>
        <span
          className="font-display text-xl font-extrabold tabular-nums"
          style={{ color }}
        >
          {ajustado}
        </span>
        <span className="inline-flex items-center gap-0.5 w-12 justify-end">
          <DeltaIcon value={delta} />
          <span
            className={`text-[11px] font-mono tabular-nums ${
              delta > 0
                ? "text-[#34C759]"
                : delta < 0
                ? "text-[#FF3B30]"
                : "text-zinc-600"
            }`}
          >
            {delta > 0 ? `+${delta}` : delta}
          </span>
        </span>
      </div>
    </div>
    <div className="attr-bar">
      <span style={{ width: `${ajustado}%`, background: color }} />
    </div>
  </div>
);

export default function TacticasTab({ equipo, formacionId, onChange }) {
  const { base, ajustado, bonus } = promedioConFormacion(equipo.plantilla, formacionId);

  return (
    <section data-testid="tab-content-tacticas" className="anim-in">
      <div className="px-5 pt-6 pb-3">
        <p className="label-tracked text-[#007AFF]">Tácticas</p>
        <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight mt-1">
          Alineación
        </h2>
        <p className="text-xs text-zinc-500 mt-1">
          Cada formación reconfigura los atributos globales del equipo.
        </p>
      </div>

      <div className="px-5 space-y-2">
        {FORMACIONES.map((f) => (
          <FormacionCard
            key={f.id}
            formacion={f}
            activo={f.id === formacionId}
            onSelect={onChange}
          />
        ))}
      </div>

      <div className="px-5 mt-6">
        <p className="label-tracked text-zinc-500 mb-3">Atributos globales</p>
        <div className="border border-white/10 bg-[#141414] px-4 py-2">
          {ATTRS.map((a) => (
            <AttrCompare
              key={a.key}
              label={a.label}
              color={a.color}
              base={base[a.key]}
              ajustado={ajustado[a.key]}
              delta={bonus[a.key]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
