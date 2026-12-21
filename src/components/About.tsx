
import { motion } from "framer-motion";
import { ArrowRight, Brain, Code2, Infinity as InfinityIcon, Lightbulb, Quote, Video, Smartphone, Globe } from "lucide-react";

function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-[#020812] px-4 py-8 text-white sm:px-6 sm:py-16 md:py-12 lg:px-8 lg:py-14"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-[10%] h-64 w-64 rounded-full bg-blue-600/10 blur-[100px] sm:-left-48 sm:h-[400px] sm:w-[400px] lg:h-[500px] lg:w-[500px] lg:blur-[140px]" />
        <div className="absolute right-[-10%] top-[20%] h-64 w-64 rounded-full bg-purple-600/10 blur-[100px] sm:h-[400px] sm:w-[400px] lg:h-[500px] lg:w-[500px] lg:blur-[150px]" />
        <div className="absolute bottom-[-100px] left-[20%] h-64 w-64 rounded-full bg-cyan-500/5 blur-[100px] sm:h-[400px] sm:w-[400px] lg:bottom-[-200px] lg:left-[35%] lg:h-[500px] lg:w-[500px] lg:blur-[140px]" />
      </div>

      {/* Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Main Content */}
        <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 xl:gap-12 2xl:gap-16">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative z-20 min-w-0"
          >
            {/* Section Label */}
            <div className="mb-3 flex items-center gap-3 sm:gap-4">
              <span className="h-[3px] w-8 shrink-0 bg-gradient-to-r from-cyan-400 to-purple-500 sm:w-9" />
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-300 sm:text-sm sm:tracking-[0.3em]">
                About Me
              </p>
            </div>

            {/* Heading */}
            <h2 className="max-w-2xl text-3xl font-black leading-[1.08] tracking-[-0.04em] sm:text-4xl md:text-5xl">
              Passionate about
              <br />
              Building Digital
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Experiences
              </span>
            </h2>

            {/* Paragraph 1 */}
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:mt-5 sm:text-base sm:leading-7">
              I'm Kshirod, a Frontend Developer with 1+ year of
              professional experience at Evatril. I specialize in building
              modern, responsive web applications, Android applications,
              and AI-powered video experiences using React, TypeScript,
              Remotion, and modern web technologies.
            </p>

            {/* Paragraph 2 */}
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:mt-4 sm:text-base sm:leading-7">
              I enjoy transforming ideas into practical digital products,
              from interactive user interfaces and music streaming
              applications to API-integrated platforms and dynamic
              video-generation workflows. I'm continuously learning
              and passionate about building useful, impactful solutions.
            </p>

            {/* Feature Cards */}

            <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">

              {/* Frontend */}
              <motion.div
                whileHover={{ y: -3 }}
                className="group rounded-2xl border border-cyan-400/40 bg-[#0a1424]/80 p-3 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/80 hover:shadow-[0_0_30px_rgba(34,211,238,0.12)] sm:p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                    <Code2 className="text-cyan-400" size={19} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-white sm:text-base">
                      Frontend Development
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                      Building responsive and interactive web applications
                      with React, TypeScript and Tailwind CSS.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Video */}
              <motion.div
                whileHover={{ y: -3 }}
                className="group rounded-2xl border border-purple-400/50 bg-[#0a1424]/80 p-3 backdrop-blur-xl transition-all duration-300 hover:border-purple-400/80 hover:shadow-[0_0_30px_rgba(168,85,247,0.12)] sm:p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-400/10">
                    <Video className="text-purple-400" size={19} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-white sm:text-base">
                      Video & Animation
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                      Creating dynamic video experiences and programmatic
                      video workflows using Remotion.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* AI */}
              <motion.div
                whileHover={{ y: -3 }}
                className="group rounded-2xl border border-purple-400/50 bg-[#0a1424]/80 p-3 backdrop-blur-xl transition-all duration-300 hover:border-purple-400/80 hover:shadow-[0_0_30px_rgba(168,85,247,0.12)] sm:p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-400/10">
                    <Brain className="text-purple-400" size={19} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-white sm:text-base">
                      AI Integration
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                      Integrating AI APIs and building intelligent
                      features for modern applications.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Android Development */}
              <motion.div
                whileHover={{ y: -3 }}
                className="group rounded-2xl border border-green-400/50 bg-[#0a1424]/80 p-3 backdrop-blur-xl transition-all duration-300 hover:border-green-400/80 hover:shadow-[0_0_30px_rgba(34,197,94,0.12)] sm:p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-400/10">
                    <Smartphone className="text-green-400" size={19} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-white sm:text-base">
                      Android Development
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                      Building Android applications using Capacitor
                      and native Android integrations.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* API Integration */}
              <motion.div
                whileHover={{ y: -3 }}
                className="group rounded-2xl border border-blue-400/50 bg-[#0a1424]/80 p-3 backdrop-blur-xl transition-all duration-300 hover:border-blue-400/80 hover:shadow-[0_0_30px_rgba(59,130,246,0.12)] sm:p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-400/10">
                    <Globe className="text-blue-400" size={19} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-white sm:text-base">
                      API Integration
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                      Integrating REST APIs and backend services
                      to build connected applications.
                    </p>
                  </div>
                </div>
              </motion.div>

            </div>
          </motion.div>

          {/* RIGHT IMAGE AND STATS */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
            className="relative mx-auto flex w-full min-w-0 max-w-2xl flex-col items-center md:mt-4 lg:mt-0"
          >
            {/* Image and Decorations */}
            <div className="relative w-full">
              {/* Main Image */}
              <motion.img
                src="/Image2.1.png"
                alt="Kshirod working on a laptop"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="relative z-10 mx-auto block h-auto w-full max-w-full object-contain sm:scale-100 md:scale-105 lg:scale-110"
              />

              {/* Code / Create / Automate / Repeat */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute left-[1%] top-[3%] z-20 -rotate-6 sm:left-[5%] sm:top-[6%]"
              >
                <p
                  className="text-xs leading-[1.35] text-blue-200 sm:text-base md:text-lg lg:text-xl"
                  style={{
                    fontFamily: "'Lucida Handwriting', cursive",
                  }}
                >
                  Code
                  <br />
                  Create
                  <br />
                  Automate
                  <br />
                  Repeat
                </p>
                <div className="ml-5 mt-1 h-[2px] w-10 rotate-[-8deg] bg-gradient-to-r from-cyan-400 to-purple-500 sm:ml-10 sm:w-16 sm:h-[3px]" />
              </motion.div>

              {/* Quote Card */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute right-0 top-0 z-30 w-[100px] rounded-xl border border-purple-400/40 bg-[#0b1424]/90 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:w-[190px] sm:rounded-2xl sm:p-2 md:w-[210px] lg:w-[190px]"
              >
                <Quote size={8} className="mb-0.5 text-purple-400 sm:mb-2 sm:size-4" />
                <p className="text-[8px] leading-3 text-slate-200 sm:text-xs sm:leading-4.5">
                  I believe in building products that make people's{" "}
                  <span className="font-semibold text-purple-300 text-[8px] sm:text-xs">
                    ideas come to life.
                  </span>
                </p>
                <p className="mt-0.5 text-[10px] text-slate-400 sm:mt-2 sm:text-sm font-semibold">
                  - Kshirod
                </p>
              </motion.div>
            </div>

            {/* Stats and Opportunity */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-30 mt-5 w-full sm:mt-8 lg:mt-6"
            >
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3">
                {/* Stat 1 */}
                <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#0b1424]/80 p-3 text-center backdrop-blur-xl sm:p-3">
                  <p className="text-2xl font-black text-purple-400">1+</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400"> Years Experience </p>
                </div>

                {/* Stat 2 */}
                <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#0b1424]/80 p-3 backdrop-blur-xl sm:p-3">
                  <p className="text-2xl font-black text-white">10+</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Projects Completed
                  </p>
                </div>

                {/* Stat 3 */}
                <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#0b1424]/80 p-3 backdrop-blur-xl sm:p-3">
                  <p className="text-2xl font-black text-white">100%</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Commitment
                  </p>
                </div>

                {/* Stat 4 */}
                <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#0b1424]/80 p-3 backdrop-blur-xl sm:p-3">
                  <p className="flex items-center text-2xl font-black text-white">
                    <InfinityIcon size={30} />
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Learning Everyday
                  </p>
                </div>
              </div>

              {/* Opportunity Card */}
              <motion.div
                whileHover={{ y: -3 }}
                className="md:flex md:items-center md:justify-between  mt-3 rounded-2xl border border-blue-400/30 bg-[#0b1424]/80 p-3 backdrop-blur-xl sm:p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/10">
                    <Lightbulb size={18} className="text-cyan-400" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold leading-5 text-white sm:text-sm">
                      Currently open to new opportunities
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Let's build something amazing together!
                    </p>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="group mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:scale-[1.02] sm:w-auto sm:px-4"
                >
                  Get In Touch
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
