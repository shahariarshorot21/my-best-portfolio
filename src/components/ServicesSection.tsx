
import {
  Cloud,
  Zap,
  ShieldCheck,
  GraduationCap,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  highlights: string[];
  badge: string;
  cardBackground: string;
  borderColor: string;
  hoverBorder: string;
  glowColor: string;
  iconColor: string;
  iconBackground: string;
  hoverTitle: string;
  dotColor: string;
  linkColor: string;
}

export default function ServicesSection() {
  const services: ServiceItem[] = [
    {
      icon: ShieldCheck,
      title: "Full-Stack Web Applications",
      description:
        "Developing full-stack web applications by connecting frontend interfaces with backend APIs, authentication systems, and database solutions.",
      highlights: [
        "Node.js and Express.js APIs",
        "MongoDB database integration",
        "Authentication and role-based access",
      ],
      badge: "Full-Stack Development",
      cardBackground:
        "bg-gradient-to-br from-cyan-950/40 via-blue-950/20 to-zinc-900/80",
      borderColor: "border-cyan-500/30",
      hoverBorder: "hover:border-cyan-400/60",
      glowColor: "bg-cyan-500/15",
      iconColor: "text-cyan-400",
      iconBackground: "bg-cyan-500/10 border-cyan-500/20",
      hoverTitle: "group-hover:text-cyan-300",
      dotColor: "bg-cyan-400",
      linkColor: "text-cyan-400 group-hover:text-cyan-300",
    },
    {
      icon: Zap,
      title: "Interactive Web Experiences",
      description:
        "Creating engaging web experiences with modern UI techniques, smooth animations, and interactive elements that make websites more enjoyable to use.",
      highlights: [
        "Interactive UI elements",
        "GSAP and scroll-based animations",
        "Mobile-friendly web experiences",
      ],
      badge: "Creative Development",
      cardBackground:
        "bg-gradient-to-br from-emerald-950/40 via-teal-950/20 to-zinc-900/80",
      borderColor: "border-emerald-500/30",
      hoverBorder: "hover:border-emerald-400/60",
      glowColor: "bg-emerald-500/15",
      iconColor: "text-emerald-400",
      iconBackground: "bg-emerald-500/10 border-emerald-500/20",
      hoverTitle: "group-hover:text-emerald-300",
      dotColor: "bg-emerald-400",
      linkColor: "text-emerald-400 group-hover:text-emerald-300",
    },
    {
      icon: GraduationCap,
      title: "Learning & Problem Solving",
      description:
        "Continuously improving my development skills through practical projects, exploring modern technologies, and solving real-world programming challenges.",
      highlights: [
        "Learning modern web technologies",
        "Building practical development projects",
        "Improving coding and debugging skills",
      ],
      badge: "Continuous Learning",
      cardBackground:
        "bg-gradient-to-br from-purple-950/40 via-indigo-950/20 to-zinc-900/80",
      borderColor: "border-purple-500/30",
      hoverBorder: "hover:border-purple-400/60",
      glowColor: "bg-purple-500/15",
      iconColor: "text-purple-400",
      iconBackground: "bg-purple-500/10 border-purple-500/20",
      hoverTitle: "group-hover:text-purple-300",
      dotColor: "bg-purple-400",
      linkColor: "text-purple-400 group-hover:text-purple-300",
    },
    {
      icon: Cloud,
      title: "Modern Frontend Development",
      description:
        "Building responsive and user-friendly web interfaces using modern frontend technologies, with a focus on clean layouts and smooth user experiences.",
      highlights: [
        "Responsive website development",
        "React.js and Next.js applications",
        "Reusable UI components",
      ],
      badge: "Frontend Development",
      cardBackground:
        "bg-gradient-to-br from-amber-950/40 via-orange-950/20 to-zinc-900/80",
      borderColor: "border-amber-500/30",
      hoverBorder: "hover:border-amber-400/60",
      glowColor: "bg-amber-500/15",
      iconColor: "text-amber-400",
      iconBackground: "bg-amber-500/10 border-amber-500/20",
      hoverTitle: "group-hover:text-amber-300",
      dotColor: "bg-amber-400",
      linkColor: "text-amber-400 group-hover:text-amber-300",
    },
  ];

  return (
    <section
      id="services"
      className="py-24 bg-zinc-950 relative border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <Zap className="w-3.5 h-3.5" />
            What I Can Do
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            How I Can{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">
              Help You
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Exploring modern web technologies and building responsive,
            interactive, and functional web applications through practical
            development projects.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((srv, idx) => {
            const Icon = srv.icon;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.08,
                  ease: "easeOut",
                }}
                className={`relative isolate overflow-hidden rounded-3xl ${srv.cardBackground} border ${srv.borderColor} ${srv.hoverBorder} p-8 group flex flex-col justify-between shadow-xl hover:shadow-2xl`}
              >
                {/* Card Glow */}
                <div
                  className={`absolute -bottom-12 -right-12 w-56 h-56 ${srv.glowColor} rounded-full blur-[65px] opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-14 h-14 rounded-2xl ${srv.iconBackground} border flex items-center justify-center ${srv.iconColor} group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                      {srv.badge}
                    </span>
                  </div>

                  <h3
                    className={`text-2xl font-bold text-white ${srv.hoverTitle} transition-colors`}
                  >
                    {srv.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                    {srv.description}
                  </p>

                  <div className="mt-6 space-y-2 border-t border-white/5 pt-5">
                    {srv.highlights.map((item, hIdx) => (
                      <div
                        key={hIdx}
                        className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${srv.dotColor} shrink-0`}
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-8 pt-6 border-t border-white/5">
                  <a
                    href="#contact"
                    className={`inline-flex items-center gap-2 text-sm font-semibold ${srv.linkColor} transition-colors`}
                  >
                    <span>Discuss a Project</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
