import { useEffect, useRef, useState } from "react";
import { X, Loader2, Check, CreditCard, ShieldCheck } from "lucide-react";
import { formatoMoneda } from "@/data/teams";

// Simulación de pago in-app: PROCESSING → SUCCESS.
// onPurchase() se invoca al completar el pago.

const FASES = {
  CONFIRM: "confirm",
  PROCESSING: "processing",
  SUCCESS: "success",
};

export default function IAPModal({
  onClose,
  onPurchase,
  monto, // cantidad de presupuesto a añadir
  precio, // string "4.99 USD"
}) {
  const [fase, setFase] = useState(FASES.CONFIRM);
  const yaCompradoRef = useRef(false);

  // Transición PROCESSING → SUCCESS
  useEffect(() => {
    if (fase !== FASES.PROCESSING) return undefined;
    const t = setTimeout(() => setFase(FASES.SUCCESS), 1800);
    return () => clearTimeout(t);
  }, [fase]);

  // Aplicar compra al entrar en SUCCESS
  useEffect(() => {
    if (fase === FASES.SUCCESS && !yaCompradoRef.current) {
      yaCompradoRef.current = true;
      onPurchase();
    }
  }, [fase, onPurchase]);

  return (
    <div
      data-testid="iap-modal"
      className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 anim-in"
    >
      <div className="w-full max-w-md bg-[#0A0A0A] border border-white/10 relative">
        {fase !== FASES.PROCESSING && (
          <button
            data-testid="iap-close"
            onClick={onClose}
            className="absolute top-3 right-3 text-zinc-500 hover:text-white p-1 z-10"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {fase === FASES.CONFIRM && (
          <div className="p-6">
            <div className="w-12 h-12 bg-[#007AFF]/15 border border-[#007AFF]/40 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-[#007AFF]" />
            </div>
            <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight mt-4 leading-tight">
              Confirmar compra
            </h3>
            <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
              Añadirás {formatoMoneda(monto)} a tu presupuesto disponible.
            </p>

            <div className="mt-5 border border-white/10 bg-[#141414] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="label-tracked text-zinc-500">Producto</span>
                <span className="text-white text-sm font-display font-bold uppercase tracking-tight">
                  Pack +{formatoMoneda(monto)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="label-tracked text-zinc-500">Precio</span>
                <span className="font-display text-xl font-extrabold tabular-nums text-white">
                  {precio}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="label-tracked text-zinc-500">Pago</span>
                <span className="text-xs text-zinc-300 inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#34C759]" />
                  Compra integrada
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                data-testid="iap-cancel"
                onClick={onClose}
                className="px-4 py-3 border border-white/10 hover:border-white/30 hover:bg-white/5 text-xs uppercase tracking-[0.2em] text-zinc-300 transition-colors"
              >
                Cancelar
              </button>
              <button
                data-testid="iap-confirm"
                onClick={() => setFase(FASES.PROCESSING)}
                className="px-4 py-3 bg-[#007AFF] hover:bg-[#0a84ff] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                Pagar {precio}
              </button>
            </div>

            <p className="text-[10px] text-zinc-600 text-center mt-4 uppercase tracking-[0.15em]">
              Demostración · No se cargará ningún importe real
            </p>
          </div>
        )}

        {fase === FASES.PROCESSING && (
          <div data-testid="iap-processing" className="p-10 text-center">
            <Loader2 className="w-10 h-10 text-[#007AFF] animate-spin mx-auto" />
            <p className="font-display text-2xl font-extrabold uppercase tracking-tight text-white mt-5">
              Procesando pago
            </p>
            <p className="text-xs text-zinc-500 mt-2 uppercase tracking-[0.18em]">
              Verificando con la tienda...
            </p>
          </div>
        )}

        {fase === FASES.SUCCESS && (
          <div data-testid="iap-success" className="p-6">
            <div className="w-12 h-12 bg-[#34C759]/15 border border-[#34C759]/40 flex items-center justify-center">
              <Check className="w-6 h-6 text-[#34C759]" />
            </div>
            <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight mt-4 leading-tight text-[#34C759]">
              ¡Pago aceptado!
            </h3>
            <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
              Tu presupuesto se ha incrementado en{" "}
              <span className="text-white font-mono">{formatoMoneda(monto)}</span>. Ya puedes
              acelerar tus fichajes.
            </p>
            <button
              data-testid="iap-ok"
              onClick={onClose}
              className="mt-6 w-full px-4 py-3 bg-white text-black font-semibold text-xs uppercase tracking-[0.2em] hover:bg-zinc-200 transition-colors"
            >
              Continuar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
