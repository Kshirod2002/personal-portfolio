
import { motion } from "framer-motion";
import { ArrowRight, Code2, Lightbulb, Paintbrush, } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { lazy, Suspense } from "react";
const PortfolioBot = lazy(() => import("./PortfolioBot"));
const Landing3DScene = lazy(() => import("./Landing3DScene"));

const floatTransition = {
  duration: 4,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

function CrystalCard({
  icon: Icon,
  title,
  subtitle,
  className = "",
  delay = 0,
}: {
  icon: typeof Code2;
  title: string;
  subtitle: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      className={`absolute z-10 flex flex-col items-center gap-1 scale-50 sm:scale-75 md:scale-90 lg:flex-row lg:items-center lg:gap-3 lg:scale-100 ${className}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0], rotateY: [0, 8, 0] }}
        transition={{ ...floatTransition, delay }}
        className="relative flex h-28 w-28 shrink-0 items-center justify-center"
        style={{ perspective: 500 }}
      >
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 rounded-full border border-cyan-400/40"
        />

        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-2 rounded-full border border-blue-400/50"
        />

        <div
          className="absolute h-[76px] w-[76px] rotate-45 rounded-xl border border-cyan-200/70 bg-gradient-to-br from-blue-400/70 via-blue-900/90 to-cyan-500/30 shadow-[0_0_25px_rgba(0,153,255,0.65),inset_0_0_20px_rgba(96,220,255,0.3)]"
          style={{
            clipPath:
              "polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)",
          }}
        />

        <div className="absolute inset-[24px] flex items-center justify-center text-cyan-50 drop-shadow-[0_0_12px_rgba(56,189,248,1)]">
          <Icon size={34} strokeWidth={1.8} />
        </div>

        <span className="absolute right-1 top-5 h-2 w-2 rounded-full bg-white shadow-[0_0_12px_4px_rgba(56,189,248,0.8)]" />
        <span className="absolute bottom-4 left-2 h-1.5 w-1.5 rounded-full bg-cyan-200" />
      </motion.div>

      <div className="rounded-xl border border-cyan-400/50 bg-[#061a2c]/75 px-3 py-2 text-center shadow-[0_0_20px_rgba(0,153,255,0.12)] backdrop-blur-md sm:px-4 sm:py-3 lg:text-left">
        <p className="text-xs font-medium text-white sm:text-sm">{title}</p>
        <p className="mt-0.5 text-[10px] text-cyan-100/80 sm:text-xs">{subtitle}</p>
      </div>
    </motion.div>
  );
}

function EnterPortal({ onEnter }: { onEnter: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, delay: 1.2 }}
      whileHover={{
        scale: 0.9,
        transition: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
      whileTap={{
        scale: 0.85,
      }}
      onClick={onEnter}
      aria-label="Enter portfolio"
      className="group relative z-20 mt-1 flex h-32 w-52 cursor-pointer items-center justify-center border-0 bg-transparent outline-none sm:mt-5 sm:h-48 sm:w-72 md:h-52 md:w-80"
    >
      {/* Portal illumination */}
      <motion.div
        animate={{ opacity: [0.3, 0.8, 0.3], scale: [0.8, 1.1, 0.8] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute left-1/2 top-1/2 h-36 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/30 blur-3xl"
      />

      {/* Orbital ring one */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-1/2 top-1/2 h-[38%] w-[125%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9),inset_0_0_12px_rgba(34,211,238,0.4)]"
      />

      {/* Orbital ring two */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-1/2 top-1/2 h-[42%] w-[128%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.9)]"
        style={{ transform: "translate(-50%, -50%) rotateX(48deg)" }}
      />

      {/* Glass energy sphere */}
      <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-cyan-200/90 bg-gradient-to-br from-blue-400/60 via-blue-800/95 to-[#020b30] shadow-[inset_0_0_24px_rgba(255,255,255,0.35),0_0_20px_rgba(0,195,255,0.9),0_0_55px_rgba(37,99,235,0.75)] backdrop-blur-md sm:h-36 sm:w-36">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-2 rounded-full border border-cyan-200/60 border-t-white"
        />

        <span className="absolute left-5 top-4 h-5 w-12 rotate-[-35deg] rounded-full bg-white/60 blur-md" />

        <span className="relative z-10 flex flex-col items-center gap-2 text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]">
          <span className="text-xl font-bold tracking-[0.18em] sm:text-2xl">
            ENTER
          </span>
          <ArrowRight size={30} strokeWidth={1.8} />
        </span>
      </div>

      {/* Floating energy particles */}
      {[0, 1, 2, 3, 4, 5].map((item) => (
        <motion.span
          key={item}
          animate={{
            y: [0, -12 - (item % 3) * 5, 0],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 2 + item * 0.3,
            repeat: Infinity,
            delay: item * 0.25,
          }}
          className="absolute h-1.5 w-1.5 rounded-full bg-cyan-100 shadow-[0_0_12px_4px_rgba(34,211,238,0.8)]"
          style={{
            left: `${12 + ((item * 17) % 76)}%`,
            top: `${18 + ((item * 23) % 64)}%`,
          }}
        />
      ))}
    </motion.button>
  );
}

function Landing() {
  const navigate = useNavigate();

  const handleEnter = () => {
    navigate("/home");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative isolate flex h-dvh min-h-0 w-full flex-col items-center overflow-hidden bg-[#020713] text-white md:min-h-screen"
    >
      {/* Full-screen 3D environment */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Suspense fallback={null}>
          <Landing3DScene />
        </Suspense>
      </div>

      {/* Deep-space background */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_50%_35%,rgba(10,54,125,0.35),transparent_55%),linear-gradient(180deg,rgba(2,7,19,0.2),rgba(1,5,15,0.6))]" />

      {/* Huge background orbital arcs */}
      <div className="pointer-events-none absolute left-1/2 top-[-45%] z-[1] h-[120vh] w-[75vw] -translate-x-1/2 rounded-[50%] border border-blue-500/20 shadow-[0_0_50px_rgba(37,99,235,0.06)]" />
      <div className="pointer-events-none absolute left-1/2 top-[-42%] z-[1] h-[115vh] w-[70vw] -translate-x-1/2 rounded-[50%] border border-cyan-400/10" />

      {/* Stars */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        {Array.from({ length: 65 }, (_, i) => (
          <motion.span
            key={i}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.7, 1.3, 0.7],
            }}
            transition={{
              duration: 2 + (i % 5),
              delay: (i % 7) * 0.3,
              repeat: Infinity,
            }}
            className="absolute h-0.5 w-0.5 rounded-full bg-cyan-100 shadow-[0_0_7px_2px_rgba(96,165,250,0.7)]"
            style={{
              left: `${(i * 37 + 7) % 100}%`,
              top: `${(i * 23 + 5) % 78}%`,
            }}
          />
        ))}
      </div>

      {/* Top-right tagline */}
      <motion.div
        initial={{ opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute right-4 top-3 z-20 text-right sm:right-8 sm:top-8 md:right-10"
      >
        <p className="text-[9px] uppercase tracking-[0.22em] text-slate-300 sm:text-xs sm:tracking-[0.28em]">
          Code <span className="mx-1 text-cyan-400">•</span>
          Create <span className="mx-1 text-cyan-400">•</span>
          Innovate
        </p>

        <div className="relative ml-auto mt-1.5 h-px w-36 bg-gradient-to-r from-transparent via-cyan-400 to-transparent sm:w-52">
          <motion.span
            animate={{ x: [-30, 180, -30] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute left-0 top-[-1px] h-[3px] w-8 bg-cyan-300 shadow-[0_0_12px_3px_rgba(34,211,238,0.7)]"
          />
        </div>
      </motion.div>

      {/* Left-side floating cards */}
      <CrystalCard
        icon={Code2}
        title="Web"
        subtitle="Development"
        className="left-[0%] md:left-[2%] top-[10%] md:top-[15%] lg:top-[25%] lg:left-[3%]"
        delay={0.3}
      />

      <CrystalCard
        icon={Paintbrush}
        title="UI/UX"
        subtitle="Design"
        className="left-[0%] md:left-[2%] top-[49%] md:top-[65%] lg:top-[59%] lg:left-[6%]"
        delay={0.6}
      />

      {/* Right-side floating card */}
      <CrystalCard
        icon={Lightbulb}
        title="Creative"
        subtitle="Solutions"
        className="right-[0%] md:right-[2%] top-[18%] md:top-[28%] lg:top-[34%] lg:right-[3%]"
        delay={0.5}
      />

      {/* Center hero content */}
      <main className="relative z-10 flex min-h-0 w-full max-w-[1500px] flex-1 flex-col items-center justify-evenly overflow-hidden px-3 py-2 text-center sm:px-4 sm:py-4 md:min-h-screen md:flex-none md:justify-center md:pt-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 sm:gap-5"
        >
          <span className="hidden h-px w-8 bg-gradient-to-r from-transparent to-cyan-300 sm:block md:w-12" />

          <p className="text-[12px] mt-4 font-medium uppercase tracking-[0.4em] text-slate-100 sm:text-sm sm:tracking-[0.65em] md:text-base">
            Welcome To
          </p>

          <span className="hidden h-px w-8 bg-gradient-to-l from-transparent to-cyan-300 sm:block md:w-12" />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 1.1,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="whitespace-nowrap text-[clamp(2.6rem,10vw,8.5rem)] font-black leading-none tracking-[-0.075em]"
        >
          <span
            className="mr-[-0.02em] inline-block bg-gradient-to-br from-white via-cyan-200 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(0,153,255,0.5)]"
            style={{ fontFamily: "'Lucida Handwriting', cursive" }}
          >
            K
          </span>

          <span className="bg-gradient-to-b from-white via-slate-100 to-blue-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(59,130,246,0.2)]">
            shirod
          </span>

          <span className="text-blue-500 drop-shadow-[0_0_22px_rgba(0,119,255,0.9)]">
            .
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-2 text-[10px] font-medium uppercase tracking-[0.3em] text-slate-300 sm:mt-5 sm:text-sm sm:tracking-[0.55em] md:text-base"
        >
          My Personal Portfolio
        </motion.p>

        {/* Skills strip */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-2 flex items-center gap-2 rounded-full border border-blue-500/60 bg-[#041226]/60 px-3 py-2 text-[8px] uppercase tracking-[0.12em] text-slate-200 backdrop-blur-md sm:mt-5 sm:gap-5 sm:px-7 sm:py-3 sm:text-xs sm:tracking-[0.25em] md:gap-7"
        >
          <span>Developer</span>

          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_3px_rgba(34,211,238,0.6)]" />

          <span>Designer</span>

          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_3px_rgba(34,211,238,0.6)]" />

          <span>Learner</span>
        </motion.div>

        {/* ENTER portal */}
        <EnterPortal onEnter={handleEnter} />

        {/* Bottom 3D platform */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 z-[-1] h-24 w-[120vw] -translate-x-1/2 sm:h-32 md:h-40">
          <div className="absolute bottom-[-45%] left-1/2 h-40 w-[85%] -translate-x-1/2 rounded-[50%] border border-cyan-300/70 bg-gradient-to-b from-blue-500/15 to-transparent shadow-[0_-8px_30px_rgba(0,153,255,0.25)] sm:h-52" />

          <div className="absolute bottom-[-50%] left-1/2 h-28 w-[65%] -translate-x-1/2 rounded-[50%] border-2 border-blue-400/80 shadow-[0_0_22px_rgba(0,110,255,0.8),inset_0_0_20px_rgba(0,110,255,0.3)] sm:h-36" />

          <motion.div
            animate={{ opacity: [0.4, 1, 0.4], scaleX: [0.9, 1, 0.9] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute bottom-[5%] left-1/2 h-1 w-[60%] -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_20px_5px_rgba(34,211,238,0.7)]"
          />
        </div>

        {/* Mobile portfolio assistant */}
        <div className="relative z-20 mt-0 flex w-full justify-center md:hidden sm:mt-4">
          <Suspense fallback={null}>
            <PortfolioBot />
          </Suspense>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-0 text-[9px] uppercase tracking-[0.18em] text-slate-500 sm:tracking-[0.35em]"
        >
          Let&apos;s build something amazing
        </motion.p>
      </main>

      {/* Bottom atmospheric fog */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-[2] h-32 w-full bg-gradient-to-t from-[#020713] via-blue-950/20 to-transparent" />

      {/* Desktop portfolio assistant */}
      <div className="relative z-30 hidden md:block">
        <Suspense fallback={null}>
          <PortfolioBot />
        </Suspense>
      </div>
    </motion.div>
  );
}

export default Landing;
