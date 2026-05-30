import { Sparkles } from "lucide-react";

// Banner publicitario simulado (AdMob mock). Fijo encima de la bottom-nav
// para que esté presente en todas las pantallas de la app.
export default function AdBanner() {
  return (
    <div
      data-testid="ad-banner"
      className="fixed bottom-[120px] sm:bottom-[56px] left-1/2 -translate-x-1/2 w-full max-w-md px-3 z-30 pointer-events-none"
    >
      <div className="bg-[#101824] border border-white/10 px-3 py-2 flex items-center gap-3 pointer-events-auto shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
        <span className="text-[9px] uppercase tracking-[0.18em] font-bold text-zinc-500 border border-zinc-700 px-1.5 py-0.5">
          Anuncio
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-display font-extrabold uppercase tracking-tight text-[13px] leading-tight text-white truncate">
            ⚡ Energy Boost Pro
          </p>
          <p className="text-[10px] text-zinc-500 leading-tight truncate">
            Recupera fuerzas más rápido · Descarga gratis
          </p>
        </div>
        <button
          data-testid="ad-banner-cta"
          onClick={(e) => e.preventDefault()}
          className="inline-flex items-center gap-1 bg-[#34C759] hover:bg-[#2fb350] text-black text-[10px] font-bold uppercase tracking-[0.15em] px-2.5 py-1.5 transition-colors"
        >
          <Sparkles className="w-3 h-3" />
          Probar
        </button>
      </div>
    </div>
  );
}
