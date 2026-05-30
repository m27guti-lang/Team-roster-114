import { Users, Crosshair, Store, Swords } from "lucide-react";

const TABS = [
  { id: "plantilla", label: "Plantilla", icon: Users },
  { id: "tacticas",  label: "Tácticas",  icon: Crosshair },
  { id: "mercado",   label: "Mercado",   icon: Store },
  { id: "partido",   label: "Partido",   icon: Swords },
];

export default function BottomNav({ active, onChange }) {
  return (
    <nav
      data-testid="bottom-nav"
      className="fixed bottom-[64px] sm:bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-[#0A0A0A]/95 backdrop-blur-md border-t border-white/10 z-40"
    >
      <ul className="grid grid-cols-4">
        {TABS.map((t) => {
          const Icon = t.icon;
          const activo = t.id === active;
          return (
            <li key={t.id}>
              <button
                data-testid={`tab-${t.id}`}
                onClick={() => onChange(t.id)}
                className={`w-full py-3 flex flex-col items-center gap-1 transition-colors relative ${
                  activo ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <Icon className={`w-5 h-5 ${activo ? "text-[#007AFF]" : ""}`} />
                <span className="text-[10px] uppercase tracking-[0.18em] font-medium">
                  {t.label}
                </span>
                {activo && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[#007AFF]" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
