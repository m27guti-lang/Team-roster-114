import { useEffect, useRef, useCallback } from "react";

// Mantiene una callback siempre actualizada en una ref, devolviendo una
// función estable que NO cambia de identidad entre renders.
// Útil para pasar callbacks a useEffect sin re-disparar el efecto cuando
// el padre crea una nueva closure en cada render.
//
// Patrón inspirado en el RFC oficial de useEvent (React 19).
export function useStableCallback(fn) {
  const ref = useRef(fn);

  useEffect(() => {
    ref.current = fn;
  });

  return useCallback((...args) => ref.current(...args), []);
}
