import { useMemo, useState } from "react";
import { Swords } from "lucide-react";
import { promedioConFormacion, getFormacion, promedioBase } from "@/lib/formaciones";
import PartidoModal from "@/components/fm/PartidoModal";
import Classification from "@/components/fm/Classification";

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

export default function PartidoTab({
  equipo,
  formacionId,
  rival,
  jornada,
  tabla,
  miEquipoId,
  onTerminarPartido,
}) {
  const [open, setOpen] = useState(false);
  const formacion = getFormacion(formacionId);

  const miPromedio = useMemo(
    () => promedioConFormacion(equipo.plantilla, formacionId).ajustado,
    [equipo.plantilla, formacionId]
  );
  const rivalPromedio = useMemo(
    () => promedioBase(rival.plantilla),
    [rival]
  );

  const handleFinalizar = (resumen) => {
    onTerminarPartido(resumen);
  };

  return (
    <section data-testid="tab-content-partido" className="anim-in">
      <div className="px-5 pt-6 pb-3">
        <p className="label-tracked text-[#007AFF]">Partido</p>
        <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight mt-1">
          Jornada {jornada + 1}
        </h2>
        <p className="text-xs text-zinc-500 mt-1">
          Te enfrentas al rival asignado en esta fecha de liga.
        </p>
      </div>

      {/* Rival */}
      <div className="px-5">
        <div className="border border-white/10 bg-[#141414] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="label-tracked text-zinc-500">Rival</p>
              <p
                data-testid="partido-rival-nombre"
                className="font-display text-2xl font-extrabold uppercase tracking-tight mt-1 leading-tight"
              >
                {rival.nombre}
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                {rival.ciudad} · {rival.estadio}
              </p>
            </div>
            <div className="text-right">
              <p className="label-tracked text-zinc-500 text-[9px]">Media rival</p>
              <p className="font-display text-3xl font-extrabold tabular-nums">
                {Math.round(
                  (rivalPromedio.ataque +
                    rivalPromedio.creacion +
                    rivalPromedio.defensa +
                    rivalPromedio.energia) /
                    4
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mi setup */}
      <div className="px-5 mt-3">
        <div className="border border-white/10 bg-[#141414] p-5">
          <div className="flex items-baseline justify-between">
            <p className="label-tracked text-zinc-500">Mi setup</p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl font-extrabold tracking-tight">
                {formacion.nombre}
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#007AFF]">
                {formacion.estilo}
              </span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 border-t border-white/5 pt-4">
            <Stat label="Ataque"   value={miPromedio.ataque}   color="#FF3B30" />
            <Stat label="Creación" value={miPromedio.creacion} color="#007AFF" />
            <Stat label="Defensa"  value={miPromedio.defensa}  color="#FFCC00" />
            <Stat label="Energía"  value={miPromedio.energia}  color="#34C759" />
          </div>
        </div>

        <button
          data-testid="jugar-partido-btn"
          onClick={() => setOpen(true)}
          className="mt-6 w-full inline-flex items-center justify-center gap-3 px-6 py-6 bg-[#007AFF] hover:bg-[#0a84ff] text-white transition-colors"
        >
          <Swords className="w-6 h-6" />
          <span className="font-display text-2xl font-extrabold uppercase tracking-tight">
            Jugar Próximo Partido
          </span>
        </button>

        <p className="text-[11px] text-zinc-600 text-center mt-3 uppercase tracking-[0.18em]">
          Simulación de 90 minutos en vivo
        </p>
      </div>

      {/* Clasificación */}
      <div className="px-5 mt-7">
        <p className="label-tracked text-zinc-500 mb-3">Clasificación</p>
        <Classification tabla={tabla} miEquipoId={miEquipoId} />
      </div>

      {open && (
        <PartidoModal
          miNombre={equipo.nombre}
          miPromedio={miPromedio}
          rivalNombre={rival.nombre}
          rivalPromedio={rivalPromedio}
          formacion={formacion}
          onClose={() => setOpen(false)}
          onFinalizar={handleFinalizar}
        />
      )}
    </section>
  );
}
