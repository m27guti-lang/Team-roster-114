import { DollarSign, Users, MapPin, Calendar } from "lucide-react";

const Stat = ({ icon: Icon, label, value, testId }) => (
  <div
    data-testid={testId}
    className="border border-white/10 px-5 py-4 bg-[#141414]/70 backdrop-blur-sm"
  >
    <div className="flex items-center gap-2 text-zinc-500">
      <Icon className="w-3.5 h-3.5" />
      <span className="label-tracked">{label}</span>
    </div>
    <p className="mt-2 font-display font-extrabold text-2xl uppercase tracking-tight text-white">
      {value}
    </p>
  </div>
);

export default function TeamHeader({ equipo, mediaEquipo, presupuesto }) {
  return (
    <header
      data-testid="team-header"
      className="px-6 md:px-10 pt-14 pb-10 border-b border-white/5 anim-in"
    >
      <p className="label-tracked text-[#007AFF]">Equipo activo</p>
      <h1 className="font-display text-5xl md:text-7xl font-extrabold uppercase tracking-tight leading-[0.92] mt-2">
        {equipo.nombre}
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 max-w-4xl">
        <Stat
          icon={DollarSign}
          label="Presupuesto"
          value={presupuesto}
          testId="stat-presupuesto"
        />
        <Stat
          icon={Users}
          label="Plantilla"
          value={`${equipo.plantilla.length} JUG.`}
          testId="stat-plantilla"
        />
        <Stat
          icon={MapPin}
          label="Ciudad"
          value={equipo.ciudad}
          testId="stat-ciudad"
        />
        <Stat
          icon={Calendar}
          label="Media"
          value={mediaEquipo}
          testId="stat-media"
        />
      </div>
    </header>
  );
}
