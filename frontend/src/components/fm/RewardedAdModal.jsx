import { X, Loader2, Play, Check, Volume2 } from "lucide-react";
import { useRewardedAd } from "@/hooks/useRewardedAd";

const SEGUNDOS_VIDEO = 5;
const LOAD_MS = 1100;

// Modal presentacional puro. Toda la lógica de fases + timers + cleanup
// vive en el hook useRewardedAd.
export default function RewardedAdModal({ onClose, onReward, recompensa }) {
  const ad = useRewardedAd({
    loadMs: LOAD_MS,
    videoSeconds: SEGUNDOS_VIDEO,
    onReward,
  });

  return (
    <div
      data-testid="rewarded-ad-modal"
      className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 anim-in"
    >
      <div className="w-full max-w-md bg-[#0A0A0A] border border-white/10">
        <div className="relative bg-gradient-to-br from-[#0a1a2f] to-[#0a0a0a] aspect-video flex items-center justify-center overflow-hidden">
          <div className="text-center px-6">
            <p className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white leading-none">
              Energy<br />
              <span className="text-[#34C759]">Boost Pro</span>
            </p>
            <p className="text-xs text-zinc-400 mt-3 uppercase tracking-[0.2em]">
              La app #1 para recuperar tu energía
            </p>
          </div>

          <span className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.18em] font-bold bg-[#FFCC00]/90 text-black px-1.5 py-0.5">
            Ad
          </span>

          {ad.isDone ? (
            <button
              data-testid="rewarded-ad-close"
              onClick={onClose}
              className="absolute top-2 right-2 text-white/80 hover:text-white p-1.5 bg-black/40"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <span className="absolute top-3 right-3 text-[10px] text-white/60 inline-flex items-center gap-1">
              <Volume2 className="w-3 h-3" />
              {ad.isLoading ? "..." : `${ad.seconds}s`}
            </span>
          )}

          {ad.isPlaying && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
              <div
                className="h-full bg-[#34C759] transition-all duration-1000 linear"
                style={{
                  width: `${((ad.totalSeconds - ad.seconds) / ad.totalSeconds) * 100}%`,
                }}
              />
            </div>
          )}

          {ad.isLoading && (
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

        <div className="px-5 py-4 border-t border-white/10 bg-[#141414]">
          {ad.isLoading && (
            <p className="text-xs text-zinc-400 text-center">
              Conectando con la red de anuncios...
            </p>
          )}
          {ad.isPlaying && (
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 inline-flex items-center gap-2">
                <Play className="w-3.5 h-3.5 text-[#34C759]" />
                Reproduciendo...
              </span>
              <span className="font-mono text-sm text-white tabular-nums">
                {ad.seconds}s
              </span>
            </div>
          )}
          {ad.isDone && (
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
                onClick={onClose}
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
