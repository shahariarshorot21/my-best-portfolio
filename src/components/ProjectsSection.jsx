import { useState } from "react";
import { FolderGit2, ExternalLink, Check, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";

export default function ProjectsSection() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: "slicehub",
      title: "SliceHub - Pizza Ordering & Delivery Platform",
      category: "fullstack",
      categoryLabel: "Full-Stack Web Application",
      tagline: "A complete pizza ordering and delivery platform",
      description:
        "SliceHub is a pizza ordering and delivery platform where customers can explore pizzas, manage their cart, and place orders. It includes separate customer, vendor, and admin experiences with role-based access.",
      features: [
        "Browse pizzas and explore available menu items",
        "Add products to cart and place orders",
        "Separate customer, vendor, and admin dashboards",
        "Authentication with email/password and Google sign-in",
        "Order management and role-based access control",
      ],
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Better Auth",
      ],
      github: "https://github.com/shahariarshorot21",
      demo: "https://slicehub-rosy.vercel.app",
      accent: "from-cyan-500/20 via-blue-500/10 to-slate-950/30",
      badgeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
      cardBorder: "border-cyan-500/20",
      cardHover: "hover:border-cyan-400/50",
      titleHover: "group-hover:text-cyan-300",
      taglineColor: "text-cyan-200/80",
      iconColor: "text-cyan-400",
      ctaColor: "text-cyan-400 hover:text-cyan-300",
      glowColor: "bg-cyan-500/10",
      buttonHover: "hover:border-cyan-400/40",
    },
    {
      id: "wintercare",
      title: "WinterCare - Community Winter Donation Platform",
      category: "fullstack",
      categoryLabel: "Community Platform",
      tagline: "Connecting communities through winter donation initiatives",
      description:
        "WinterCare is a community winter donation platform designed to support donation events and help people participate in winter assistance initiatives through a responsive web application.",
      features: [
        "Winter donation event management",
        "Email/password and Google authentication",
        "Responsive interface for desktop and mobile devices",
        "Modern user interface with reusable components",
        "MongoDB integration for application data",
      ],
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "MongoDB",
        "Better Auth",
      ],
      github: "https://github.com/shahariarshorot21",
      demo: "https://wintercare-client.vercel.app",
      accent: "from-emerald-500/20 via-teal-500/10 to-green-950/30",
      badgeColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
      cardBorder: "border-emerald-500/20",
      cardHover: "hover:border-emerald-400/50",
      titleHover: "group-hover:text-emerald-300",
      taglineColor: "text-emerald-200/80",
      iconColor: "text-emerald-400",
      ctaColor: "text-emerald-400 hover:text-emerald-300",
      glowColor: "bg-emerald-500/10",
      buttonHover: "hover:border-emerald-400/40",
    },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="py-24 bg-black relative border-t border-white/5"
    >
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            My Work
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">
              Projects
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            A selection of web applications I have built using modern frontend and backend technologies.
          </p>

          {/* Filter Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {[
              { id: "all", label: "All Projects" },
              { id: "fullstack", label: "Full-Stack Web" },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  filter === btn.id
                    ? "bg-cyan-400 text-black shadow-lg shadow-cyan-400/25 scale-105"
                    : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`relative flex flex-col justify-between rounded-3xl bg-zinc-900/60 border ${project.cardBorder} ${project.cardHover} overflow-hidden backdrop-blur-sm hover:bg-zinc-900/90 transition-all duration-500 group shadow-2xl`}
            >
              {/* Card Glow */}
              <div
                className={`absolute -top-20 -right-20 w-64 h-64 ${project.glowColor} rounded-full blur-[90px] opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />

              {/* Card Header & Preview Banner */}
              <div
                className={`relative p-6 sm:p-8 bg-gradient-to-br ${project.accent} border-b border-white/5`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full border ${project.badgeColor}`}
                  >
                    {project.categoryLabel}
                  </span>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-full bg-black/40 text-zinc-300 hover:text-white hover:bg-black/80 transition-colors border border-white/10"
                      title="GitHub Profile"
                      aria-label="GitHub Profile"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>

                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className={`p-2 rounded-full bg-black/40 text-zinc-300 hover:text-white hover:bg-black/80 transition-colors border border-white/10 ${project.buttonHover}`}
                      title="Live Project"
                      aria-label="Live Project"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <h3
                  className={`text-2xl sm:text-3xl font-extrabold text-white ${project.titleHover} transition-colors duration-300`}
                >
                  {project.title}
                </h3>

                <p className={`mt-2 text-sm font-medium ${project.taglineColor}`}>
                  {project.tagline}
                </p>
              </div>

              {/* Card Body */}
              <div className="relative p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <div className="mt-5 space-y-2.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Key Features:
                    </div>

                    {project.features.map((feat, fIdx) => (
                      <div
                        key={fIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${project.iconColor}`}
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Chips & CTA */}
                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 text-zinc-300 border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Live Project Link */}
                  <div className="mt-6 flex items-center justify-between">
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors ${project.ctaColor}`}
                    >
                      <span>View Live Project</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
