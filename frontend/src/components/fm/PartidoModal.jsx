import { useMemo } from "react";
import { X, Trophy, Frown, Equal, Swords } from "lucide-react";
import { simularPartido } from "@/lib/matchEngine";
import { useMatchPlayback } from "@/hooks/useMatchPlayback";

const TICK_MS = 700;

const ICONO_RESULTADO = {
  victoria: Trophy,
  derrota: Frown,
  empate: Equal,
};

const TONO_RESULTADO = {
  victoria: { color: "#34C759", label: "Victoria" },
  derrota:  { color: "#FF3B30", label: "Derrota" },
  empate:   { color: "#FFCC00", label: "Empate" },
};

const ICONO_EVENTO = {
  "gol-local":         { dot: "#34C759" },
  "gol-visitante":     { dot: "#FF3B30" },
  "ocasion-local":     { dot: "#007AFF" },
  "ocasion-visitante": { dot: "#FFCC00" },
  "neutro":            { dot: "#52525B" },
  "final":             { dot: "#FFFFFF" },
};

// Modal puro: la simulación del partido se calcula una sola vez con useMemo
// y el bucle se delega al hook useMatchPlayback (con cleanup garantizado).
export default function PartidoModal({
  miNombre,
  miPromedio,
  rivalNombre,
  rivalPromedio,
  formacion,
  onClose,
  onFinalizar,
}) {
  const partido = useMemo(
    () =>
      simularPartido({
        miNombre,
        miPromedio,
        rivalNombre,
        rivalPromedio,
      }),
    // Los promedios cambian solo entre partidos distintos; useMemo evita
    // recalcular y mantiene la lista de eventos estable durante el modal.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const playback = useMatchPlayback({
    events: partido.eventos,
    tickMs: TICK_MS,
    onFinish: () =>
      onFinalizar({
        resultado: partido.resultado,
        golesLocal: partido.golesLocal,
        golesVisitante: partido.golesVisitante,
      }),
  });

  const tono = playback.finished ? TONO_RESULTADO[partido.resultado] : null;
  const IconRes = playback.finished ? ICONO_RESULTADO[partido.resultado] : null;

  return (
    <div
      data-testid="partido-modal"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-stretch sm:items-center justify-center sm:p-4 anim-in"
    >
      <div className="w-full max-w-md bg-[#0A0A0A] border border-white/10 flex flex-col max-h-screen sm:max-h-[90vh]">
        {/* Cabecera con marcador */}
        <div className="px-5 pt-5 pb-4 border-b border-white/10 bg-[#141414] relative">
          <button
            data-testid="partido-modal-close"
            onClick={onClose}
            className="absolute top-3 right-3 text-zinc-500 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>

          <p className="label-tracked text-[#007AFF]">En vivo</p>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 mt-3">
            <div className="text-left min-w-0">
              <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">Local</p>
              <p className="font-display font-extrabold uppercase tracking-tight text-sm leading-tight truncate">
                {miNombre}
              </p>
            </div>
            <div
              data-testid="partido-marcador"
              className="font-display text-4xl font-extrabold tabular-nums text-white flex items-center gap-2"
            >
              <span data-testid="goles-local">{playback.score.local}</span>
              <span className="text-zinc-700">·</span>
              <span data-testid="goles-visitante">{playback.score.visitante}</span>
            </div>
            <div className="text-right min-w-0">
              <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">Visitante</p>
              <p className="font-display font-extrabold uppercase tracking-tight text-sm leading-tight truncate">
                {rivalNombre}
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500">
            <span>
              Formación{" "}
              <span className="text-white font-mono">{formacion.nombre}</span> · {formacion.estilo}
            </span>
            <span
              data-testid="partido-minuto"
              className="font-mono tabular-nums text-zinc-300"
            >
              {playback.currentMinute}&apos;
            </span>
          </div>

          <div className="attr-bar mt-2">
            <span
              style={{
                width: `${Math.min(100, (playback.currentMinute / 90) * 100)}%`,
                background: "#007AFF",
              }}
            />
          </div>
        </div>

        {/* Log de eventos con auto-scroll por CSS */}
        <div
          data-testid="partido-log"
          className="flex-1 overflow-y-auto px-5 py-4 space-y-2 bg-[#0A0A0A] flex flex-col"
          style={{ minHeight: "260px" }}
        >
          {playback.revealed.length === 0 && (
            <p className="text-xs text-zinc-500 uppercase tracking-[0.18em]">
              Arranca el partido...
            </p>
          )}
          {playback.revealed.map((ev, i) => {
            const meta = ICONO_EVENTO[ev.tipo] || ICONO_EVENTO.neutro;
            const esGol = ev.tipo.startsWith("gol-");
            return (
              <div
                key={i}
                data-testid={`partido-evento-${i}`}
                className={`flex items-start gap-3 anim-in ${
                  esGol
                    ? "border-l-2 pl-3 py-1"
                    : ev.tipo === "final"
                    ? "border-l-2 pl-3 py-2 border-white"
                    : ""
                }`}
                style={
                  esGol
                    ? {
                        borderLeftColor: meta.dot,
                        background:
                          ev.tipo === "gol-local"
                            ? "rgba(52,199,89,0.06)"
                            : "rgba(255,59,48,0.06)",
                      }
                    : {}
                }
              >
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: meta.dot }}
                />
                <p
                  className={`text-sm leading-snug ${
                    esGol
                      ? "text-white font-display font-bold uppercase tracking-tight"
                      : ev.tipo === "final"
                      ? "text-white font-display font-extrabold uppercase tracking-tight"
                      : "text-zinc-400"
                  }`}
                >
                  {ev.mensaje}
                </p>
              </div>
            );
          })}
        </div>

        <div className="border-t border-white/10 bg-[#141414] px-5 py-4">
          {!playback.finished ? (
            <button
              data-testid="partido-skip-btn"
              onClick={playback.skipToEnd}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 border border-white/10 hover:border-white/30 hover:bg-white/5 text-xs uppercase tracking-[0.2em] text-zinc-300 transition-colors"
            >
              <Swords className="w-3.5 h-3.5" />
              Saltar al final
            </button>
          ) : (
            <div data-testid="partido-resultado" className="space-y-3">
              <div className="flex items-center gap-3">
                {IconRes && <IconRes className="w-6 h-6" style={{ color: tono.color }} />}
                <div className="flex-1">
                  <p
                    className="font-display text-2xl font-extrabold uppercase tracking-tight"
                    style={{ color: tono.color }}
                  >
                    {tono.label}
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    Aplicado: −10 energía a toda la plantilla
                    {partido.resultado === "victoria" && " · +3 puntos clasificación"}
                    {partido.resultado === "empate" && " · +1 punto clasificación"}
                  </p>
                </div>
              </div>
              <button
                data-testid="partido-ok-btn"
                onClick={onClose}
                className="w-full px-4 py-3 bg-white text-black font-semibold text-xs uppercase tracking-[0.2em] hover:bg-zinc-200 transition-colors"
              >
                Continuar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
