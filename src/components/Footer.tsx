
import { ArrowUp, Heart, Sparkles } from "lucide-react"
import { FaGithub, FaLinkedinIn } from "react-icons/fa"
import { useNavigate } from "react-router-dom"

function Footer() {
  const currentYear = new Date().getFullYear()
  const navigate = useNavigate()
  const scrollToTop = () => {
    if (window.location.pathname !== "/home") {
      navigate("/home")
      return
    }
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    })
  }

  return (
    <footer className="relative overflow-hidden border-t border-cyan-400/20 bg-[#020812] px-4 py-6 mt-6 sm:px-6 sm:py-10 lg:px-8">
      {/* Background glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[100px] sm:w-96" />

      {/* Gradient top accent */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Main footer content */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 md:grid-cols-[0.5fr_1fr_auto] md:gap-6 lg:gap-8">

          {/* Developer identity */}
          <div className="min-w-0">
            <div className="grid grid-cols-2 gap-x-3 gap-y-4 md:block">

              {/* Left side: Developer identity */}
              <div className="min-w-0 space-y-4">
                <a
                  href="/home"
                  className="group inline-flex items-center gap-3"
                  aria-label="Kshirod home"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-lg font-bold text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.08)] transition duration-300 group-hover:border-cyan-300/70 group-hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] sm:h-12 sm:w-12 sm:text-xl">
                    K.
                  </span>

                  <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                    Kshirod
                    <span className="text-cyan-400">.</span>
                  </span>
                </a>

                <p className="text-sm text-slate-400">
                  Frontend Developer <span className="text-cyan-400">×</span>{" "}
                  AI Engineer
                </p>
                {/* Desktop-only availability */}
                <div className="hidden items-center gap-2 text-xs text-emerald-400 md:flex sm:text-sm">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  Available for opportunities
                </div>
              </div>

              {/* Right side: Mobile social links */}
              <div className="min-w-0 space-y-4 md:hidden">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Connect with me
                </p>

                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/Kshirod2002"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 sm:h-11 sm:w-11"
                  >
                    <FaGithub size={16} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/kshirod-chandra-swain-784707328/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 sm:h-11 sm:w-11"
                  >
                    <FaLinkedinIn size={16} />
                  </a>

                  <button
                    type="button"
                    onClick={scrollToTop}
                    aria-label="Back to home"
                    className="group flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] sm:h-11 sm:w-11"
                  >
                    <ArrowUp
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5"
                    />
                  </button>
                </div>

                <p className="text-xs text-slate-500">
                  Let's connect and create.
                </p>
              </div>
              {/* Mobile-only centered availability */}
              <div className="col-span-2 flex items-center justify-center gap-2 text-xs text-emerald-400 sm:text-sm md:hidden">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                Available for opportunities
              </div>
            </div>
          </div>

          {/* Message and technology badges */}
          <div className="min-w-0 space-y-4">

            {/* Mobile-only glassmorphism card */}
            <div className="relative isolate overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.07] via-[#071525]/90 to-blue-500/[0.06] p-4 shadow-[0_8px_35px_rgba(0,0,0,0.2)] sm:hidden text-center">

              <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-36 w-36 rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="mb-4 flex items-center justify-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  LET'S BUILD SOMETHING GREAT
                </p>
              </div>

              <h3 className="text-xl font-bold leading-snug text-white">
                Ideas into{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  experiences.
                </span>
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Thanks for exploring my digital space. Let's create
                something meaningful together.
              </p>

              <div className="my-4 h-px bg-gradient-to-r from-cyan-400/30 via-white/10 to-transparent" />

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                TECH I WORK WITH
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "React", "JavaScript", "TypeScript", "Tailwind CSS", "Remotion", "Framer Motion", "REST APIs", "Redux", "React Query", "Supabase", "Capacitor", "Android", "AI Video", "Git & GitHub",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-[11px] font-medium text-slate-300 transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Original laptop and desktop design — unchanged */}
            <div className="hidden space-y-4 sm:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-xs sm:tracking-[0.25em]">
                LET'S BUILD SOMETHING GREAT
              </p>

              <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl md:text-3xl">
                Ideas into experiences.
              </h3>

              <p className="text-sm leading-6 text-slate-400">
                Thanks for exploring my digital space. Let's create
                something meaningful together.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "React", "JavaScript", "TypeScript", "Tailwind CSS",
                  "Remotion", "Framer Motion", "Redux", "React Query",
                  "Supabase", "REST APIs", "Capacitor", "Android",
                  "AI Video", "Git & GitHub",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/5 hover:text-cyan-300 sm:px-3 sm:text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Social links */}
          <div className="hidden md:flex md:flex-col md:col-start-3 md:row-start-1 min-w-0 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Connect with me
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Kshirod2002"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 sm:h-11 sm:w-11"
              >
                <FaGithub size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/kshirod-chandra-swain-784707328/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 sm:h-11 sm:w-11"
              >
                <FaLinkedinIn size={18} />
              </a>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to home"
                className="group flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] sm:h-11 sm:w-11"
              >
                <ArrowUp
                  size={19}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5"
                />
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Let's connect and create.
            </p>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="my-2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent sm:my-8" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:flex-wrap sm:text-left lg:flex-nowrap">
          <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500 sm:justify-start">
            Built with
            <Heart
              size={13}
              className="shrink-0 fill-pink-500/20 text-pink-400"
            />
            using React
          </p>

          <p className="text-xs text-slate-500">
            © {currentYear} Kshirod. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Sparkles size={14} className="text-cyan-400" />
            <span>React × AI × Creativity</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
