import { useEffect, useRef, useState, useCallback } from "react";
import { useStableCallback } from "@/hooks/useStableCallback";

// Reproduce una lista de eventos del partido a un ritmo definido.
// Garantiza:
// - Limpieza del timer en cada re-render y al desmontar (sin fugas de memoria)
// - Notificación `onFinish` exactamente una vez
// - `skipToEnd` revela todos los eventos restantes y detiene el bucle
//
// Estado expuesto: { revealed, running, currentMinute, score, skipToEnd }
export function useMatchPlayback({ events, tickMs = 700, onFinish }) {
  const [revealed, setRevealed] = useState([]);
  const [idx, setIdx] = useState(0);
  const [running, setRunning] = useState(true);

  const stableOnFinish = useStableCallback(onFinish || (() => {}));
  const notifiedRef = useRef(false);

  // Bucle principal — un único setTimeout activo por iteración.
  useEffect(() => {
    if (!running) return undefined;
    if (idx >= events.length) {
      setRunning(false);
      return undefined;
    }

    const handle = setTimeout(() => {
      setRevealed((prev) => [...prev, events[idx]]);
      setIdx((i) => i + 1);
    }, tickMs);

    // Cleanup: cancela el timer si el componente se desmonta o se
    // re-ejecuta el efecto (cambio de idx, running, events o tickMs).
    return () => clearTimeout(handle);
  }, [idx, running, events, tickMs]);

  // Notificar finalización exactamente una vez.
  useEffect(() => {
    if (!running && idx >= events.length && !notifiedRef.current) {
      notifiedRef.current = true;
      stableOnFinish();
    }
  }, [running, idx, events.length, stableOnFinish]);

  const skipToEnd = useCallback(() => {
    setRevealed(events);
    setIdx(events.length);
    setRunning(false);
  }, [events]);

  const last = revealed[revealed.length - 1];
  const score = last
    ? { local: last.golesLocal, visitante: last.golesVisitante }
    : { local: 0, visitante: 0 };
  const currentMinute = last ? last.minuto : 0;
  const finished = !running && idx >= events.length;

  return { revealed, running, finished, currentMinute, score, skipToEnd };
}
