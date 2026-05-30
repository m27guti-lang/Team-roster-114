import { useState } from "react";
import { Swords, X, Clock } from "lucide-react";
import { promedioConFormacion, getFormacion } from "@/lib/formaciones";

const Stat = ({ label, value, color }) => (
  <div className="flex-1 text-center">
    <p className="label-tracked text-zinc-500 text-[9px]">{label}</p>
    <p
      className="font-display text-2xl font-extrabold tabular-nums mt-1"
      style={{ color }}
    >
      {value}
    </p>
  </div>
);

export default function PartidoTab({ equipo, formacionId }) {
  const [open, setOpen] = useState(false);
  const { ajustado } = promedioConFormacion(equipo.plantilla, formacionId);
  const formacion = getFormacion(formacionId);

  return (
    <section data-testid="tab-content-partido" className="anim-in">
      <div className="px-5 pt-6 pb-3">
        <p className="label-tracked text-[#007AFF]">Partido</p>
        <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight mt-1">
          Próximo encuentro
        </h2>
        <p className="text-xs text-zinc-500 mt-1">
          Revisa tu setup táctico y entra al campo cuando estés listo.
        </p>
      </div>

      <div className="px-5">
        <div className="border border-white/10 bg-[#141414] p-5">
          <p className="label-tracked text-zinc-500">Setup actual</p>
          <div className="flex items-baseline gap-3 mt-2">
            <span className="font-display text-4xl font-extrabold tracking-tight">
              {formacion.nombre}
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#007AFF]">
              {formacion.estilo}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-1 border-t border-white/5 pt-4">
            <Stat label="Ataque"   value={ajustado.ataque}   color="#FF3B30" />
            <Stat label="Creación" value={ajustado.creacion} color="#007AFF" />
            <Stat label="Defensa"  value={ajustado.defensa}  color="#FFCC00" />
            <Stat label="Energía"  value={ajustado.energia}  color="#34C759" />
          </div>
        </div>

        <button
          data-testid="jugar-partido-btn"
          onClick={() => setOpen(true)}
          className="mt-6 w-full inline-flex items-center justify-center gap-3 px-6 py-6 bg-[#007AFF] hover:bg-[#0a84ff] text-white transition-colors group"
        >
          <Swords className="w-6 h-6" />
          <span className="font-display text-2xl font-extrabold uppercase tracking-tight">
            Jugar Próximo Partido
          </span>
        </button>

        <p className="text-[11px] text-zinc-600 text-center mt-3 uppercase tracking-[0.18em]">
          Pulsa para entrar al simulador
        </p>
      </div>

      {open && (
        <div
          data-testid="partido-modal"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 anim-in"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#0F0F0F] border border-white/10 p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              data-testid="partido-modal-close"
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-zinc-500 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-12 h-12 bg-[#007AFF]/15 border border-[#007AFF]/40 flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#007AFF]" />
            </div>
            <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight mt-4 leading-tight">
              Próximamente en<br />Fase 3
            </h3>
            <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
              La pantalla completa de simulación de partido llegará en la próxima fase:
              rival aleatorio, narración minuto a minuto, marcador en vivo
              y consumo de energía por jugador.
            </p>
            <div className="mt-5 border border-white/10 bg-[#141414] px-4 py-3">
              <p className="label-tracked text-zinc-500 mb-2">Tu lectura previa</p>
              <p className="text-xs text-zinc-300">
                Saldrás con <span className="text-white font-display font-bold">{formacion.nombre}</span> ({formacion.estilo}).
                Tu mejor atributo es{" "}
                <span className="text-white font-display font-bold">
                  {(() => {
                    const entries = Object.entries(ajustado);
                    entries.sort((a, b) => b[1] - a[1]);
                    return entries[0][0].toUpperCase();
                  })()}
                </span>.
              </p>
            </div>
            <button
              data-testid="partido-modal-ok"
              onClick={() => setOpen(false)}
              className="mt-5 w-full px-4 py-3 bg-white text-black font-semibold text-xs uppercase tracking-[0.2em] hover:bg-zinc-200 transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
