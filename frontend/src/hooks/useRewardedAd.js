import { useEffect, useRef, useState } from "react";
import { useStableCallback } from "@/hooks/useStableCallback";

// Simula un anuncio recompensado: LOADING → PLAYING (countdown) → DONE.
// Todos los timers se cancelan en cleanup → cero fugas si el modal se
// desmonta a mitad de la simulación.
//
// `onReward` se invoca exactamente una vez al pasar a DONE.
export const FASES_AD = {
  LOADING: "loading",
  PLAYING: "playing",
  DONE: "done",
};

export function useRewardedAd({
  loadMs = 1100,
  videoSeconds = 5,
  onReward,
}) {
  const [phase, setPhase] = useState(FASES_AD.LOADING);
  const [seconds, setSeconds] = useState(videoSeconds);

  const stableReward = useStableCallback(onReward || (() => {}));
  const rewardedRef = useRef(false);

  // Fase carga → reproducción
  useEffect(() => {
    if (phase !== FASES_AD.LOADING) return undefined;
    const handle = setTimeout(() => setPhase(FASES_AD.PLAYING), loadMs);
    return () => clearTimeout(handle);
  }, [phase, loadMs]);

  // Countdown en reproducción
  useEffect(() => {
    if (phase !== FASES_AD.PLAYING) return undefined;
    if (seconds <= 0) {
      setPhase(FASES_AD.DONE);
      return undefined;
    }
    const handle = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(handle);
  }, [phase, seconds]);

  // Aplicar recompensa una sola vez
  useEffect(() => {
    if (phase === FASES_AD.DONE && !rewardedRef.current) {
      rewardedRef.current = true;
      stableReward();
    }
  }, [phase, stableReward]);

  return {
    phase,
    seconds,
    totalSeconds: videoSeconds,
    isLoading: phase === FASES_AD.LOADING,
    isPlaying: phase === FASES_AD.PLAYING,
    isDone: phase === FASES_AD.DONE,
  };
}
