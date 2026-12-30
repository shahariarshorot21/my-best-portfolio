
import { Briefcase, Calendar, MapPin, CheckCircle2, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  badge: string;
  badgeColor: string;
  cardBackground: string;
  borderColor: string;
  hoverBorder: string;
  glowColor: string;
  hoverTitle: string;
  companyColor: string;
  iconColor: string;
  description: string;
  achievements: string[];
  skills: string[];
}

export default function ExperienceSection() {
  const experiences: ExperienceItem[] = [
    {
      role: "Secondary School Certificate (SSC)",
      company: "Nandina M.H.K Govt. Pilot High School",
      period: "Completed",
      location: "Jamalpur, Bangladesh",
      badge: "Academic Background",
      badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
      cardBackground:
        "bg-gradient-to-br from-amber-950/40 via-yellow-950/20 to-zinc-900/80",
      borderColor: "border-amber-500/30",
      hoverBorder: "hover:border-amber-400/60",
      glowColor: "bg-amber-500/15",
      hoverTitle: "group-hover:text-amber-300",
      companyColor: "text-amber-400",
      iconColor: "text-amber-400",
      description:
        "Completed my Secondary School Certificate (SSC) with a Science background, building a foundation in science, mathematics, and analytical thinking.",
      achievements: [
        "Completed secondary-level education in the Science group.",
        "Achieved a GPA of 4.83.",
        "Developed foundational knowledge in science and mathematics.",
      ],
      skills: ["Science", "Mathematics", "Analytical Thinking"],
    },
    {
      role: "Diploma in Engineering – Computer Science & Technology",
      company: "Mymensingh Polytechnic Institute",
      period: "Currently Studying",
      location: "Mymensingh, Bangladesh",
      badge: "Education",
      badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
      cardBackground:
        "bg-gradient-to-br from-cyan-950/40 via-blue-950/20 to-zinc-900/80",
      borderColor: "border-cyan-500/30",
      hoverBorder: "hover:border-cyan-400/60",
      glowColor: "bg-cyan-500/15",
      hoverTitle: "group-hover:text-cyan-300",
      companyColor: "text-cyan-400",
      iconColor: "text-cyan-400",
      description:
        "Currently pursuing a Diploma in Engineering in Computer Science & Technology, developing a strong foundation in programming, software development, and computer science.",
      achievements: [
        "Learning programming fundamentals and software development concepts.",
        "Building knowledge of web development and modern technologies.",
        "Practicing problem-solving and improving technical skills.",
      ],
      skills: [
        "Computer Science",
        "Programming",
        "Web Development",
        "Problem Solving",
      ],
    },
    {
      role: "Full Stack Web Developer",
      company: "SliceHub – Pizza Ordering Platform",
      period: "Personal Project",
      location: "Independent Development",
      badge: "Featured Project",
      badgeColor: "bg-teal-500/10 text-teal-400 border-teal-500/30",
      cardBackground:
        "bg-gradient-to-br from-emerald-950/40 via-teal-950/20 to-zinc-900/80",
      borderColor: "border-emerald-500/30",
      hoverBorder: "hover:border-emerald-400/60",
      glowColor: "bg-emerald-500/15",
      hoverTitle: "group-hover:text-emerald-300",
      companyColor: "text-emerald-400",
      iconColor: "text-emerald-400",
      description:
        "Developed a pizza ordering and delivery platform with customer, vendor, and admin functionalities using modern frontend and backend technologies.",
      achievements: [
        "Built responsive user interfaces using Next.js, React, TypeScript, and Tailwind CSS.",
        "Worked with Express.js, MongoDB, and Better Auth for backend and authentication.",
        "Implemented role-based dashboards and pizza ordering functionality.",
      ],
      skills: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "MongoDB",
        "Express.js",
        "Better Auth",
      ],
    },
    {
      role: "Web Developer",
      company: "WinterCare – Community Winter Donation Platform",
      period: "Personal Project",
      location: "Independent Development",
      badge: "Featured Project",
      badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
      cardBackground:
        "bg-gradient-to-br from-purple-950/40 via-indigo-950/20 to-zinc-900/80",
      borderColor: "border-purple-500/30",
      hoverBorder: "hover:border-purple-400/60",
      glowColor: "bg-purple-500/15",
      hoverTitle: "group-hover:text-purple-300",
      companyColor: "text-purple-400",
      iconColor: "text-purple-400",
      description:
        "Built a community-focused winter donation platform designed to connect donors with people in need through donation events and responsive web experiences.",
      achievements: [
        "Developed responsive interfaces using Next.js, React, TypeScript, and Tailwind CSS.",
        "Implemented email and Google authentication using Better Auth.",
        "Worked with MongoDB and event management functionality.",
      ],
      skills: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "MongoDB",
        "Better Auth",
      ],
    },
  ];

  return (
    <section
      id="education"
      className="py-24 bg-black relative scroll-mt-24"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            Learning & Development
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            My Learning Journey &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">
              Projects
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            My educational journey, practical project experience, and continuous growth as a web developer.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8 relative before:absolute before:inset-0 before:left-8 md:before:left-1/2 before:w-0.5 before:bg-white/10 before:-translate-x-1/2 before:hidden md:before:block">
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={idx}
                className={`flex flex-col md:flex-row gap-8 items-start ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: 0.15 }}
                  transition={{
                    duration: 1.1,
                    delay: idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="w-full md:w-[calc(50%-2rem)]"
                >
                  <div
                    className={`relative isolate overflow-hidden rounded-2xl ${exp.cardBackground} border ${exp.borderColor} ${exp.hoverBorder} p-6 sm:p-8 backdrop-blur-sm transition-all duration-500 group shadow-xl hover:shadow-2xl`}
                  >
                    {/* Card Glow */}
                    <div
                      className={`absolute -bottom-12 -right-12 w-48 h-48 ${exp.glowColor} rounded-full blur-[65px] opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                    />

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${exp.badgeColor}`}
                        >
                          {exp.badge}
                        </span>

                        <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                          <Calendar className={`w-3.5 h-3.5 ${exp.iconColor}`} />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <h3
                        className={`text-xl sm:text-2xl font-bold text-white ${exp.hoverTitle} transition-colors`}
                      >
                        {exp.role}
                      </h3>

                      <div
                        className={`text-sm font-semibold ${exp.companyColor} mt-1 flex items-center gap-2`}
                      >
                        <span>{exp.company}</span>
                        <span className="text-zinc-600">•</span>
                        <span className="text-zinc-400 font-normal flex items-center gap-1 text-xs">
                          <MapPin className={`w-3 h-3 ${exp.iconColor}`} />
                          {exp.location}
                        </span>
                      </div>

                      <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Bullet Highlights */}
                      <div className="mt-4 space-y-2">
                        {exp.achievements.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-zinc-400"
                          >
                            <CheckCircle2
                              className={`w-4 h-4 ${exp.iconColor} shrink-0 mt-0.5`}
                            />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Badges */}
                      <div className="mt-6 pt-5 border-t border-white/5 flex flex-wrap gap-1.5">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 text-zinc-300 border border-white/5"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Central Node for Timeline */}
                <div className="hidden md:flex items-center justify-center w-16 shrink-0 relative mt-8">
                  <div
                    className={`w-5 h-5 rounded-full border-4 border-black shadow-lg ${exp.iconColor.replace("text-", "bg-")} ${exp.iconColor.replace("text-", "shadow-")}/50`}
                  />
                </div>

                {/* Empty opposite half for spacing */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </div>
            );
          })}
        </div>

        {/* Transition prompt to About Canvas */}
        <div className="mt-16 text-center">
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/40 hover:bg-white/10 text-xs sm:text-sm font-semibold text-zinc-300 hover:text-white transition-all shadow-lg"
          >
            <span>Discover Vision & Philosophy</span>
            <ArrowDown className="w-4 h-4 text-cyan-400" />
          </a>
        </div>
      </div>
    </section>
  );
}
