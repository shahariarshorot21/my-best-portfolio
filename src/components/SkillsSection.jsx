import { useState } from "react";
import {
  Cpu,
  Layout,
  Server,
  Database,
  Wrench,
  ShieldCheck,
} from "lucide-react";

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Skills" },
    { id: "frontend", label: "Frontend", icon: Layout },
    { id: "backend", label: "Backend & Authentication", icon: Server },
    { id: "database", label: "Databases", icon: Database },
    { id: "tools", label: "Tools & Workflow", icon: Wrench },
  ];

  const skillGroups = [
    {
      category: "frontend",
      title: "Frontend Development",
      icon: Layout,
      borderColor: "border-cyan-500/60",
      hoverBorder: "hover:border-cyan-400",
      cardBackground:
        "bg-gradient-to-br from-cyan-950/70 via-zinc-900/95 to-blue-950/70",
      glowColor: "bg-cyan-500/20",
      iconColor: "text-cyan-400",
      skills: [
        {
          name: "HTML5",
          level: "Learning",
          desc: "Semantic HTML, page structure, and accessible markup",
        },
        {
          name: "CSS3",
          level: "Learning",
          desc: "Styling, layouts, Flexbox, Grid, and responsive design",
        },
        {
          name: "JavaScript (ES6+)",
          level: "Learning",
          desc: "Modern JavaScript, DOM, functions, and async programming",
        },
        {
          name: "TypeScript",
          level: "Learning",
          desc: "Types, interfaces, and type-safe application development",
        },
        {
          name: "React.js",
          level: "Project Experience",
          desc: "Components, props, hooks, and reusable UI development",
        },
        {
          name: "Next.js",
          level: "Project Experience",
          desc: "Building modern web applications with React and Next.js",
        },
        {
          name: "Tailwind CSS",
          level: "Project Experience",
          desc: "Utility-first styling and responsive user interfaces",
        },
        {
          name: "GSAP & Motion",
          level: "Learning",
          desc: "Animations, scroll effects, and interactive UI experiences",
        },
      ],
    },
    {
      category: "backend",
      title: "Backend & Authentication",
      icon: Server,
      borderColor: "border-emerald-500/60",
      hoverBorder: "hover:border-emerald-400",
      cardBackground:
        "bg-gradient-to-br from-emerald-950/80 via-zinc-900/95 to-teal-950/70",
      glowColor: "bg-emerald-500/25",
      iconColor: "text-emerald-400",
      skills: [
        {
          name: "Node.js",
          level: "Project Experience",
          desc: "JavaScript runtime for backend application development",
        },
        {
          name: "Express.js",
          level: "Project Experience",
          desc: "Building backend applications and REST API endpoints",
        },
        {
          name: "REST API",
          level: "Learning",
          desc: "API routes, HTTP methods, and request-response handling",
        },
        {
          name: "Better Auth",
          level: "Project Experience",
          desc: "Email/password authentication and Google sign-in integration",
        },
        {
          name: "Authentication & Roles",
          level: "Learning",
          desc: "User authentication and role-based access control",
        },
      ],
    },
    {
      category: "database",
      title: "Databases",
      icon: Database,
      borderColor: "border-purple-500/60",
      hoverBorder: "hover:border-purple-400",
      cardBackground:
        "bg-gradient-to-br from-purple-950/80 via-zinc-900/95 to-indigo-950/70",
      glowColor: "bg-purple-500/25",
      iconColor: "text-purple-400",
      skills: [
        {
          name: "MongoDB",
          level: "Project Experience",
          desc: "Working with NoSQL databases and document-based data",
        },
        {
          name: "Mongoose",
          level: "Learning",
          desc: "MongoDB schemas, models, and database operations",
        },
      ],
    },
    {
      category: "tools",
      title: "Tools & Development Workflow",
      icon: Wrench,
      borderColor: "border-amber-500/60",
      hoverBorder: "hover:border-amber-400",
      cardBackground:
        "bg-gradient-to-br from-amber-950/70 via-zinc-900/95 to-orange-950/70",
      glowColor: "bg-amber-500/20",
      iconColor: "text-amber-400",
      skills: [
        {
          name: "Git",
          level: "Learning",
          desc: "Version control and managing code changes",
        },
        {
          name: "GitHub",
          level: "Project Experience",
          desc: "Source code hosting and project collaboration",
        },
        {
          name: "Vercel",
          level: "Project Experience",
          desc: "Deploying and hosting frontend web applications",
        },
      ],
    },
  ];

  const filteredGroups =
    activeCategory === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.category === activeCategory);

  return (
    <section
      id="skills"
      className="py-24 bg-zinc-950 relative border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <Cpu className="w-3.5 h-3.5" />
            Technical Skills
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">
              Technologies
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Technologies and tools I am learning and using to build modern,
            responsive, and functional web applications.
          </p>

          {/* Interactive Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? "bg-cyan-400 text-black shadow-lg shadow-cyan-400/25 scale-105"
                    : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredGroups.map((group, idx) => {
            const Icon = group.icon;

            return (
              <div
                key={idx}
                className={`relative isolate overflow-hidden rounded-2xl ${group.cardBackground} border ${group.borderColor} ${group.hoverBorder} p-6 sm:p-8 backdrop-blur-sm transition-all duration-500 group shadow-lg hover:shadow-2xl`}
              >
                {/* Background Glow */}
                <div
                  className={`absolute -bottom-20 -right-16 w-72 h-52 ${group.glowColor} rounded-full blur-[80px] pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="absolute top-0 right-0 w-48 h-48 bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

                {/* Card Content */}
                <div className="relative z-10">
                  {/* Group Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl bg-black/30 border border-white/10 flex items-center justify-center ${group.iconColor} group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {group.title}
                      </h3>

                      <p className="text-xs text-zinc-400">
                        {group.skills.length} technical skills
                      </p>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {group.skills.map((skill, sIdx) => {
                      const isLastOddSkill =
                        group.skills.length % 2 !== 0 &&
                        sIdx === group.skills.length - 1;

                      return (
                        <div
                          key={sIdx}
                          className={`p-3.5 rounded-xl bg-black/50 border border-white/[0.07] hover:border-white/20 hover:bg-black/70 transition-all duration-300 ${
                            isLastOddSkill ? "sm:col-span-2" : ""
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-sm text-zinc-200">
                              {skill.name}
                            </span>

                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 whitespace-nowrap">
                              {skill.level}
                            </span>
                          </div>

                          <p className="text-xs text-zinc-400 mt-1.5 leading-snug">
                            {skill.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Backend Development Highlight */}
                  {group.category === "backend" && (
                    <div className="relative overflow-hidden mt-3.5 rounded-xl border border-emerald-500/50 bg-gradient-to-r from-emerald-950/90 via-emerald-900/50 to-teal-950/90 shadow-lg shadow-emerald-500/10">
                      <div className="absolute -bottom-16 right-0 w-64 h-32 bg-emerald-500/25 blur-3xl rounded-full pointer-events-none" />

                      <div className="relative z-10 flex items-center gap-4 p-4 sm:p-5">
                        <div className="w-14 h-14 shrink-0 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                          <ShieldCheck className="w-9 h-9" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="text-base font-bold text-white">
                            Backend Development
                          </h4>

                          <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                            Building secure, scalable and functional
                            server-side applications.
                          </p>
                        </div>

                        <span className="shrink-0 text-[10px] sm:text-xs px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-medium">
                          Learning & Building
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Data Management Highlight */}
                  {group.category === "database" && (
                    <div className="relative overflow-hidden mt-3.5 rounded-xl border border-purple-500/50 bg-gradient-to-r from-purple-950/90 via-purple-900/50 to-indigo-950/90 shadow-lg shadow-purple-500/10">
                      <div className="absolute -bottom-16 right-0 w-64 h-32 bg-purple-500/25 blur-3xl rounded-full pointer-events-none" />

                      <div className="relative z-10 flex items-center gap-4 p-4 sm:p-5">
                        <div className="w-14 h-14 shrink-0 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                          <Database className="w-9 h-9" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="text-base font-bold text-white">
                            Data Management
                          </h4>

                          <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                            Storing, organizing and managing application data
                            efficiently.
                          </p>
                        </div>

                        <span className="shrink-0 text-[10px] sm:text-xs px-3 py-1.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 font-medium">
                          Learning & Building
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
