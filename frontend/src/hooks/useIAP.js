import { useEffect, useRef, useState, useCallback } from "react";
import { useStableCallback } from "@/hooks/useStableCallback";

// Simula un pago in-app: CONFIRM → PROCESSING (timer) → SUCCESS.
// Cleanup del timer asegurado, sin fugas si el modal se cierra antes.
// `onPurchase` se invoca una vez al entrar en SUCCESS.
export const FASES_IAP = {
  CONFIRM: "confirm",
  PROCESSING: "processing",
  SUCCESS: "success",
};

export function useIAP({ processingMs = 1800, onPurchase }) {
  const [phase, setPhase] = useState(FASES_IAP.CONFIRM);

  const stablePurchase = useStableCallback(onPurchase || (() => {}));
  const purchasedRef = useRef(false);

  useEffect(() => {
    if (phase !== FASES_IAP.PROCESSING) return undefined;
    const handle = setTimeout(() => setPhase(FASES_IAP.SUCCESS), processingMs);
    return () => clearTimeout(handle);
  }, [phase, processingMs]);

  useEffect(() => {
    if (phase === FASES_IAP.SUCCESS && !purchasedRef.current) {
      purchasedRef.current = true;
      stablePurchase();
    }
  }, [phase, stablePurchase]);

  const startPayment = useCallback(() => setPhase(FASES_IAP.PROCESSING), []);

  return {
    phase,
    isConfirm: phase === FASES_IAP.CONFIRM,
    isProcessing: phase === FASES_IAP.PROCESSING,
    isSuccess: phase === FASES_IAP.SUCCESS,
    startPayment,
  };
}
