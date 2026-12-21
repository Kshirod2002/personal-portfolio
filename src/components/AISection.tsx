import { motion } from "framer-motion"
import {
  ArrowUpRight,
  BrainCircuit,
  Clapperboard,
  WandSparkles,
} from "lucide-react"

const features = [
  {
    icon: <BrainCircuit size={22} />,
    title: "AI Workflows",
    description:
      "Connecting AI capabilities with frontend applications and creative workflows.",
  },
  {
    icon: <Clapperboard size={22} />,
    title: "Programmatic Video",
    description:
      "Creating dynamic video content using React, Remotion and reusable compositions.",
  },
  {
    icon: <WandSparkles size={22} />,
    title: "Creative Automation",
    description:
      "Turning structured data and user inputs into personalized visual experiences.",
  },
]

function AISection() {
  return (
    <section
      id="ai"
      className="relative overflow-hidden bg-black px-6 py-24"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-150 w-150 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
            AI × Video
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Where code becomes
            <span className="text-gray-500"> creative.</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            I combine frontend engineering, AI technologies and
            programmatic video to create experiences that go beyond
            traditional web applications.
          </p>
        </motion.div>

        {/* Main Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mt-16 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
        >
          <div className="grid min-h-130 lg:grid-cols-2">

            {/* Visual */}
            <div className="relative min-h-100 overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r">

              {/* Grid */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Glow */}
              <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/20 blur-[100px]" />

              {/* Fake video frame */}
              <div className="absolute left-1/2 top-1/2 w-[75%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">

                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                  <div className="flex gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </div>

                  <span className="font-mono text-[10px] text-gray-600">
                    render.tsx
                  </span>
                </div>

                <div className="relative aspect-video p-6">

                  <div className="absolute inset-0 bg-linear-to-br from-purple-500/10 via-transparent to-blue-500/10" />

                  <div className="relative flex h-full flex-col items-center justify-center">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                      <Clapperboard
                        size={28}
                        className="text-purple-400"
                      />
                    </div>

                    <p className="mt-4 text-sm font-medium text-white">
                      AI Generated Video
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      React + Remotion
                    </p>

                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="absolute bottom-8 left-8 rounded-xl border border-white/10 bg-black/70 px-4 py-3 backdrop-blur-xl"
              >
                <p className="text-xs text-gray-500">
                  Rendering
                </p>

                <p className="mt-1 font-mono text-sm text-purple-400">
                  30 FPS
                </p>
              </motion.div>

            </div>

            {/* Content */}
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">

              <span className="w-fit rounded-full border border-purple-400/20 bg-purple-400/10 px-3 py-1 text-xs font-medium text-purple-300">
                Creative Engineering
              </span>

              <h3 className="mt-6 text-3xl font-bold text-white">
                Building intelligent video experiences.
              </h3>

              <p className="mt-5 leading-7 text-gray-400">
                From generating personalized content to building
                automated video pipelines, I enjoy combining
                software engineering with creative technology.
              </p>

              {/* Features */}
              <div className="mt-8 space-y-5">

                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="flex gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-purple-400">
                      {feature.icon}
                    </div>

                    <div>
                      <h4 className="font-semibold text-white">
                        {feature.title}
                      </h4>

                      <p className="mt-1 text-sm leading-6 text-gray-500">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                ))}

              </div>

              <a
                href="#projects"
                className="group mt-10 flex w-fit items-center gap-2 text-sm font-medium text-white"
              >
                Explore my projects

                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default AISection