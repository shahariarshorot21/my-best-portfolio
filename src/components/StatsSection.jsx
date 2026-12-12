import { Layers, Code, Sparkles } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      icon: Code,
      value: "Full Stack",
      label: "Development Skills",
      desc: "Learning frontend and backend development through practical projects",
      cardBackground:
        "bg-gradient-to-br from-cyan-950/70 via-zinc-900/95 to-blue-950/70",
      borderColor: "border-cyan-500/50",
      hoverBorder: "hover:border-cyan-400",
      glowColor: "bg-cyan-500/20",
      iconColor: "text-cyan-400",
      iconBackground: "bg-cyan-500/10 border-cyan-500/20",
      hoverText: "group-hover:text-cyan-300",
    },
    {
      icon: Layers,
      value: "02+",
      label: "Completed Projects",
      desc: "Built projects like SliceHub and WinterCare using modern web technologies",
      cardBackground:
        "bg-gradient-to-br from-emerald-950/80 via-zinc-900/95 to-teal-950/70",
      borderColor: "border-emerald-500/50",
      hoverBorder: "hover:border-emerald-400",
      glowColor: "bg-emerald-500/25",
      iconColor: "text-emerald-400",
      iconBackground: "bg-emerald-500/10 border-emerald-500/20",
      hoverText: "group-hover:text-emerald-300",
    },
    {
      icon: Code,
      value: "08+",
      label: "Technologies Learned",
      desc: "HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS and MongoDB",
      cardBackground:
        "bg-gradient-to-br from-purple-950/80 via-zinc-900/95 to-indigo-950/70",
      borderColor: "border-purple-500/50",
      hoverBorder: "hover:border-purple-400",
      glowColor: "bg-purple-500/25",
      iconColor: "text-purple-400",
      iconBackground: "bg-purple-500/10 border-purple-500/20",
      hoverText: "group-hover:text-purple-300",
    },
    {
      icon: Sparkles,
      value: "100%",
      label: "Learning Mindset",
      desc: "Continuously improving my coding skills and exploring new technologies",
      cardBackground:
        "bg-gradient-to-br from-amber-950/70 via-zinc-900/95 to-orange-950/70",
      borderColor: "border-amber-500/50",
      hoverBorder: "hover:border-amber-400",
      glowColor: "bg-amber-500/20",
      iconColor: "text-amber-400",
      iconBackground: "bg-amber-500/10 border-amber-500/20",
      hoverText: "group-hover:text-amber-300",
    },
  ];

  return (
    <section className="relative z-20 py-16 bg-zinc-950 border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;

            return (
              <div
                key={i}
                className={`relative isolate overflow-hidden rounded-2xl ${stat.cardBackground} border ${stat.borderColor} ${stat.hoverBorder} p-6 transition-all duration-500 group shadow-lg hover:shadow-2xl`}
              >
                {/* Background Glow */}
                <div
                  className={`absolute -right-8 -bottom-8 w-40 h-40 ${stat.glowColor} rounded-full blur-[65px] pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

                {/* Card Content */}
                <div className="relative z-10">
                  <div
                    className={`w-12 h-12 rounded-xl ${stat.iconBackground} border flex items-center justify-center ${stat.iconColor} mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <div
                    className={`text-3xl font-extrabold text-white tracking-tight ${stat.hoverText} transition-colors`}
                  >
                    {stat.value}
                  </div>

                  <div className="text-sm font-semibold text-zinc-200 mt-1">
                    {stat.label}
                  </div>

                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
