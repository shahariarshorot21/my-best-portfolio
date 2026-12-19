import { useState } from "react";
import {
  Cpu,
  Layout,
  Server,
  Database,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

type SkillCategory = "all" | "frontend" | "backend" | "database" | "tools";

interface SkillCategoryOption {
  id: SkillCategory;
  label: string;
  icon?: LucideIcon;
}

interface Skill {
  name: string;
  level: string;
  desc: string;
}

interface SkillGroup {
  category: Exclude<SkillCategory, "all">;
  title: string;
  icon: LucideIcon;
  borderColor: string;
  hoverBorder: string;
  cardBackground: string;
  glowColor: string;
  iconColor: string;
  skills: Skill[];
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("all");

  const categories: SkillCategoryOption[] = [
    { id: "all", label: "All Skills" },
    { id: "frontend", label: "Frontend Development", icon: Layout },
    { id: "backend", label: "Backend & Authentication", icon: Server },
    { id: "database", label: "Databases", icon: Database },
    { id: "tools", label: "Tools & Development Workflow", icon: Wrench },
  ];

  const skillGroups: SkillGroup[] = [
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
        {
          name: "HeroUI",
          level: "Project Experience",
          desc: "Building responsive interfaces using reusable UI components",
        },
        {
          name: "shadcn/ui",
          level: "Project Experience",
          desc: "Building customizable and reusable UI components",
        },
        {
          name: "DaisyUI",
          level: "Project Experience",
          desc: "Creating UI components and layouts with Tailwind CSS",
        },
        {
          name: "Framer Motion",
          level: "Project Experience",
          desc: "Creating smooth animations and interactive UI transitions",
        },
        {
          name: "Recharts",
          level: "Project Experience",
          desc: "Creating responsive charts and data visualizations",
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
        {
          name: "Resend",
          level: "Project Experience",
          desc: "Email delivery and application email integration",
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
          name: "mongos",
          level: "Learning",
          desc: "MongoDB sharding router for routing queries and operations across sharded clusters",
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
        {
          name: "Sonner",
          level: "Project Experience",
          desc: "Displaying toast notifications and user feedback",
        },
        {
          name: "Netlify",
          level: "Project Experience",
          desc: "Deploying and hosting frontend web applications",
        },
        {
          name: "Figma",
          level: "Learning",
          desc: "Exploring UI/UX design, wireframes, and design prototypes",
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

        {/* Staggered Timeline Cards */}
        <div className="relative flex flex-col gap-6 md:gap-8">
          {/* Timeline Line */}
          <div className="absolute left-[9px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-emerald-400 via-purple-400 to-amber-400 opacity-40 md:-translate-x-1/2" />

          {filteredGroups.map((group) => {
            const Icon = group.icon;

            const isRight =
              group.category === "frontend" || group.category === "database";

            return (
              <div
                key={group.category}
                className="relative w-full pl-8 md:pl-0"
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute left-[2px] md:left-1/2 top-8 z-20 w-[15px] h-[15px] rounded-full border-[3px] border-zinc-950 shadow-[0_0_15px_currentColor] ${
                    group.category === "frontend"
                      ? "bg-cyan-400 text-cyan-400"
                      : group.category === "backend"
                        ? "bg-emerald-400 text-emerald-400"
                        : group.category === "database"
                          ? "bg-purple-400 text-purple-400"
                          : "bg-amber-400 text-amber-400"
                  } md:-translate-x-1/2`}
                />

                {/* Skill Card */}
                <div
                  className={`relative isolate overflow-hidden w-full md:w-[48%] rounded-2xl ${group.cardBackground} border ${group.borderColor} ${group.hoverBorder} p-6 sm:p-8 backdrop-blur-sm transition-all duration-500 group shadow-lg hover:shadow-2xl ${
                    isRight ? "md:ml-auto" : "md:mr-auto"
                  }`}
                >
                  {/* Background Glow */}
                  <div
                    className={`absolute -bottom-20 -right-16 w-72 h-52 ${group.glowColor} rounded-full blur-[80px] pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  <div className="absolute top-0 right-0 w-48 h-48 bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

                  <div className="relative z-10">
                    {/* Group Header */}
                    <motion.div
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ amount: 0.2 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="flex items-center gap-3 mb-6"
                    >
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
                    </motion.div>

                    {/* Skills Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {group.skills.map((skill, sIdx) => {
                        const isLastOddSkill =
                          group.skills.length % 2 !== 0 &&
                          sIdx === group.skills.length - 1;

                        return (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ amount: 0.15 }}
                            transition={{
                              duration: 0.55,
                              delay: sIdx * 0.06,
                              ease: "easeOut",
                            }}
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
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
