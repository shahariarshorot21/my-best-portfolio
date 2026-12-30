import { useState, type FormEvent, type MouseEvent as ReactMouseEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Copy,
  Check,
  Send,
  Phone,
} from "lucide-react";
import { GithubIcon } from "./Icons";

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface SocialIconProps {
  className?: string;
}

// Facebook Icon
function FacebookIcon({ className }: SocialIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M24 12a12 12 0 1 0-13.875 11.85v-8.39H7.08V12h3.045V9.36c0-3.005 1.79-4.665 4.53-4.665 1.312 0 2.686.235 2.686.235v2.95h-1.513c-1.49 0-1.955.925-1.955 1.875V12h3.328l-.532 3.46h-2.796v8.39A12.002 12.002 0 0 0 24 12Z" />
    </svg>
  );
}

// LinkedIn Icon
function LinkedinIcon({ className }: SocialIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.266 2.37 4.266 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const [formState, setFormState] = useState<ContactFormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const email = "mdshahariarhossenshorot21@gmail.com";

  // Mobile: Open phone dialer
  // Desktop/Laptop: Open WhatsApp chat
  const handlePhoneClick = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(
      navigator.userAgent
    );

    if (isMobile) {
      window.location.href = "tel:+8801812708893";
    } else {
      e.preventDefault();

      window.open(
        "https://wa.me/8801812708893",
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(formState.subject);

    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="py-24 bg-black relative border-t border-white/5"
    >
      {/* Background Glow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <Mail className="w-3.5 h-3.5" />
            Get In Touch
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let's Build Something{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">
              Extraordinary
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Have a web development project, a job opportunity, or want to collaborate?
            Feel free to reach out. I'd be happy to connect and discuss how we can
            build something together.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-8 lg:gap-10 items-start">

          {/* LEFT SIDE: CONTACT INFORMATION */}
          <div className="min-w-0 space-y-6">

            {/* Status Card */}
            <motion.div
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: 0,
                ease: "easeOut",
              }}
              className="rounded-3xl bg-gradient-to-br from-cyan-500/10 via-zinc-900/70 to-teal-500/10 border border-cyan-500/20 p-6 sm:p-8 backdrop-blur-sm shadow-lg shadow-cyan-500/5"
            >

              <div className="flex items-center gap-3 mb-4">
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />

                <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold">
                  Open to Opportunities
                </span>
              </div>

              <h3 className="text-xl font-bold text-white">
                Open for Full-Stack Web Development Opportunities
              </h3>

              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                I am a Full-Stack Web Developer and Computer Science & Technology
                student, building modern web applications using React.js, Next.js,
                Node.js, Express.js, and MongoDB. I am open to internship and
                entry-level opportunities.
              </p>
            </motion.div>

            {/* Contact Cards */}
            <div className="space-y-3">

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: 0.08,
                  ease: "easeOut",
                }}
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-blue-500/10 to-sky-500/5 border border-blue-500/20 hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/10 group"
              >

                <div className="flex items-center gap-3 min-w-0">

                  <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-500/15 flex items-center justify-center text-blue-400">
                    <Mail className="w-5 h-5" />
                  </div>

                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                      Direct Email
                    </div>

                    <a
                      href={`mailto:${email}`}
                      className="text-sm font-semibold text-white hover:text-blue-300 transition-colors break-all"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  type="button"
                  className="p-2 shrink-0 text-zinc-400 hover:text-blue-300 rounded-lg hover:bg-blue-500/10 transition-colors relative"
                  title="Copy email"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}

                  {copied && (
                    <span className="absolute -top-7 right-0 text-[10px] bg-emerald-500 text-black font-bold px-2 py-0.5 rounded shadow">
                      Copied!
                    </span>
                  )}
                </button>
              </motion.div>

              {/* Phone */}
              <motion.div
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: 0.16,
                  ease: "easeOut",
                }}
              >
                <a
                  href="tel:+8801812708893"
                  onClick={handlePhoneClick}
                  className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-green-500/5 border border-emerald-500/20 hover:border-emerald-400/50 hover:shadow-lg hover:shadow-emerald-500/10 group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">

                    <div className="w-10 h-10 shrink-0 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400">
                      <Phone className="w-5 h-5" />
                    </div>

                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                        Phone & WhatsApp Number
                      </div>

                      <div className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                        +880 1812-708893
                      </div>
                    </div>
                  </div>

                  <span className="text-xs shrink-0 text-zinc-400 group-hover:text-emerald-300 transition-colors">
                    Contact →
                  </span>
                </a>
              </motion.div>

              {/* Facebook */}
              <motion.div
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: 0.24,
                  ease: "easeOut",
                }}
              >
                <a
                  href="https://www.facebook.com/profile.php?id=61594243635571"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-blue-500/5 border border-indigo-500/20 hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-500/10 group"
                >
                  <div className="flex items-center gap-3 min-w-0">

                    <div className="w-10 h-10 shrink-0 rounded-xl bg-indigo-500/15 flex items-center justify-center text-indigo-400">
                      <FacebookIcon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">
                      <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                        Facebook Profile
                      </div>

                      <div className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        Visit My Facebook
                      </div>
                    </div>
                  </div>

                  <span className="text-xs shrink-0 text-zinc-400 group-hover:text-indigo-300 transition-colors">
                    Visit →
                  </span>
                </a>
              </motion.div>

              {/* GitHub */}
              <motion.div
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: 0.32,
                  ease: "easeOut",
                }}
              >
                <a
                  href="https://github.com/shahariarshorot21"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-violet-500/10 to-purple-500/5 border border-violet-500/20 hover:border-violet-400/50 hover:shadow-lg hover:shadow-violet-500/10 group"
                >
                  <div className="flex items-center gap-3 min-w-0">

                    <div className="w-10 h-10 shrink-0 rounded-xl bg-violet-500/15 flex items-center justify-center text-violet-400">
                      <GithubIcon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">
                      <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                        GitHub Profile
                      </div>

                      <div className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors break-all">
                        github.com/shahariarshorot21
                      </div>
                    </div>
                  </div>

                  <span className="text-xs shrink-0 text-zinc-400 group-hover:text-violet-300 transition-colors">
                    Visit →
                  </span>
                </a>
              </motion.div>

              {/* LinkedIn */}
              <motion.div
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: 0.40,
                  ease: "easeOut",
                }}
              >
                <a
                  href="https://www.linkedin.com/in/shahariar-shorot-294139431"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-sky-500/10 to-cyan-500/5 border border-sky-500/20 hover:border-sky-400/50 hover:shadow-lg hover:shadow-sky-500/10 group"
                >
                  <div className="flex items-center gap-3 min-w-0">

                    <div className="w-10 h-10 shrink-0 rounded-xl bg-sky-500/15 flex items-center justify-center text-sky-400">
                      <LinkedinIcon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">
                      <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                        LinkedIn Profile
                      </div>

                      <div className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors break-all">
                        linkedin.com/in/shahariar-shorot
                      </div>
                    </div>
                  </div>

                  <span className="text-xs shrink-0 text-zinc-400 group-hover:text-sky-300 transition-colors">
                    Visit →
                  </span>
                </a>
              </motion.div>

              {/* Location */}
              <motion.div
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: 0.48,
                  ease: "easeOut",
                }}
                className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-teal-500/10 to-green-500/5 border border-teal-500/20 hover:border-teal-400/40"
              >

                <div className="w-10 h-10 shrink-0 rounded-xl bg-teal-500/15 flex items-center justify-center text-teal-400">
                  <MapPin className="w-5 h-5" />
                </div>

                <div>
                  <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                    Location & Timezone
                  </div>

                  <div className="text-sm font-semibold text-white">
                    Bangladesh (GMT+6) • Remote Worldwide
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

          {/* RIGHT SIDE: CONTACT FORM */}
          <div className="min-w-0">

            <motion.div
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: 0.08,
                ease: "easeOut",
              }}
              className="rounded-3xl bg-zinc-900/70 border border-white/10 p-6 sm:p-8 lg:p-9 backdrop-blur-sm shadow-2xl"
            >

              {/* Form Header */}
              <div className="mb-7">

                <div className="text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-2">
                  Let's Connect
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Send Me a Message
                </h3>

                <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                  Have a question or an opportunity? Fill out the form below and
                  I'll get back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      Your Name
                    </label>

                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          name: e.target.value,
                        })
                      }
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      Your Email
                    </label>

                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          email: e.target.value,
                        })
                      }
                      placeholder="john@example.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                    />
                  </div>

                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    Subject
                  </label>

                  <input
                    type="text"
                    required
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        subject: e.target.value,
                      })
                    }
                    placeholder="Job Opportunity / Project Inquiry"
                    className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                  />
                </div>

                {/* Message */}
                <div>

                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Your Message
                    </label>

                    <span className="text-[11px] text-zinc-500">
                      Feel free to share details
                    </span>
                  </div>

                  <textarea
                    rows={9}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        message: e.target.value,
                      })
                    }
                    placeholder="Tell me about your project, timeline, or objectives..."
                    className="w-full h-[260px] min-h-[220px] max-h-[360px] px-4 py-4 rounded-xl bg-black/60 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm resize-y leading-relaxed"
                  />
                </div>

                {/* Send Message Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-500 text-black font-bold text-sm tracking-wide shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>

                <p className="text-center text-xs text-zinc-500">
                  I'll usually respond as soon as possible.
                </p>

              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}