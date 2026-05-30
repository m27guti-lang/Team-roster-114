import { useEffect, useRef, useState } from "react";
import { X, Loader2, Play, Check, Volume2 } from "lucide-react";

// Modal que simula un anuncio de video recompensado:
// 1. Carga (1s) → 2. Reproducción con countdown (5s) → 3. Recompensa otorgada
//
// onReward() se invoca exactamente una vez al completar.

const FASES = {
  LOADING: "loading",
  PLAYING: "playing",
  DONE: "done",
};

const SEGUNDOS_VIDEO = 5;

export default function RewardedAdModal({ onClose, onReward, recompensa }) {
  const [fase, setFase] = useState(FASES.LOADING);
  const [segundos, setSegundos] = useState(SEGUNDOS_VIDEO);
  const yaRecompensadoRef = useRef(false);

  // Fase 1 → 2 tras 1.1s
  useEffect(() => {
    if (fase !== FASES.LOADING) return undefined;
    const t = setTimeout(() => setFase(FASES.PLAYING), 1100);
    return () => clearTimeout(t);
  }, [fase]);

  // Countdown durante PLAYING
  useEffect(() => {
    if (fase !== FASES.PLAYING) return undefined;
    if (segundos <= 0) {
      setFase(FASES.DONE);
      return undefined;
    }
    const t = setTimeout(() => setSegundos((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [fase, segundos]);

  // Aplicar recompensa al llegar a DONE (una sola vez)
  useEffect(() => {
    if (fase === FASES.DONE && !yaRecompensadoRef.current) {
      yaRecompensadoRef.current = true;
      onReward();
    }
  }, [fase, onReward]);

  const cerrar = () => onClose();

  return (
    <div
      data-testid="rewarded-ad-modal"
      className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 anim-in"
    >
      <div className="w-full max-w-md bg-[#0A0A0A] border border-white/10">
        {/* Pantalla "video" */}
        <div className="relative bg-gradient-to-br from-[#0a1a2f] to-[#0a0a0a] aspect-video flex items-center justify-center overflow-hidden">
          {/* Fake brand "video" content */}
          <div className="text-center px-6">
            <p className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white leading-none">
              Energy<br />
              <span className="text-[#34C759]">Boost Pro</span>
            </p>
            <p className="text-xs text-zinc-400 mt-3 uppercase tracking-[0.2em]">
              La app #1 para recuperar tu energía
            </p>
          </div>

          {/* Esquina superior izquierda: badge AD */}
          <span className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.18em] font-bold text-white bg-[#FFCC00]/90 text-black px-1.5 py-0.5">
            Ad
          </span>

          {/* Esquina superior derecha: cierre (sólo cuando termina o se está cargando) */}
          {fase === FASES.DONE ? (
            <button
              data-testid="rewarded-ad-close"
              onClick={cerrar}
              className="absolute top-2 right-2 text-white/80 hover:text-white p-1.5 bg-black/40"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <span className="absolute top-3 right-3 text-[10px] text-white/60 inline-flex items-center gap-1">
              <Volume2 className="w-3 h-3" />
              {fase === FASES.LOADING ? "..." : `${segundos}s`}
            </span>
          )}

          {/* Barra de progreso inferior durante PLAYING */}
          {fase === FASES.PLAYING && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
              <div
                className="h-full bg-[#34C759] transition-all duration-1000 linear"
                style={{
                  width: `${
                    ((SEGUNDOS_VIDEO - segundos) / SEGUNDOS_VIDEO) * 100
                  }%`,
                }}
              />
            </div>
          )}

          {/* Overlay según fase */}
          {fase === FASES.LOADING && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <div className="flex items-center gap-3 text-white">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="text-xs uppercase tracking-[0.2em]">
                  Cargando anuncio
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer con estado */}
        <div className="px-5 py-4 border-t border-white/10 bg-[#141414]">
          {fase === FASES.LOADING && (
            <p className="text-xs text-zinc-400 text-center">
              Conectando con la red de anuncios...
            </p>
          )}
          {fase === FASES.PLAYING && (
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 inline-flex items-center gap-2">
                <Play className="w-3.5 h-3.5 text-[#34C759]" />
                Reproduciendo...
              </span>
              <span className="font-mono text-sm text-white tabular-nums">
                {segundos}s
              </span>
            </div>
          )}
          {fase === FASES.DONE && (
            <div className="space-y-3" data-testid="rewarded-ad-done">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#34C759]/15 border border-[#34C759]/40 flex items-center justify-center">
                  <Check className="w-5 h-5 text-[#34C759]" />
                </div>
                <div>
                  <p className="font-display text-xl font-extrabold uppercase tracking-tight text-[#34C759] leading-none">
                    ¡Recompensa otorgada!
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-1">
                    {recompensa}
                  </p>
                </div>
              </div>
              <button
                data-testid="rewarded-ad-claim"
                onClick={cerrar}
                className="w-full px-4 py-3 bg-[#34C759] hover:bg-[#2fb350] text-black font-semibold text-xs uppercase tracking-[0.2em] transition-colors"
              >
                Reclamar y continuar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
