import { motion } from "framer-motion"
import { Brain, Code2, Layers3, Rocket, Server, Target, Users, Wrench, } from "lucide-react"
import { FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaJs, FaReact, } from "react-icons/fa"
import { SiCss } from "react-icons/si"
import { SiClaude, SiGithubcopilot, SiGooglegemini, SiOpenaigym, SiReact, SiCloudflare, SiSupabase, SiCapacitor, SiAndroid, } from "react-icons/si"

const frontendSkills = [
  {
    name: "React",
    icon: <FaReact className="text-cyan-400" />,
  },
  {
    name: "JavaScript",
    icon: <FaJs className="text-yellow-400" />,
  },
  {
    name: "TypeScript",
    icon: <span className="font-black text-blue-400">TS</span>,
  },
  {
    name: "Tailwind CSS",
    icon: <span className="font-black text-cyan-400">TW</span>,
  },
  {
    name: "HTML5",
    icon: <FaHtml5 className="text-orange-500" />,
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt className="text-blue-500" />,
  },
]
const videoSkills = [
  {
    name: "Remotion",
    icon: (
      <span className="font-black text-blue-400">
        R
      </span>
    ),
  },
  {
    name: "Framer Motion",
    icon: <span className="font-black text-purple-400">FM</span>,
  },
  {
    name: "CSS Animations",
    icon: <SiCss className="text-cyan-400" />,
  },
  {
    name: "React Animation",
    icon: <SiReact className="text-sky-400" />,
  },
]
const aiSkills = [
  {
    name: "ChatGPT",
    icon: <SiOpenaigym className="text-white" />,
  },
  {
    name: "Gemini",
    icon: <SiGooglegemini className="text-blue-400" />,
  },
  {
    name: "Codex",
    icon: <SiOpenaigym className="text-green-400" />,
  },
  {
    name: "Claude",
    icon: <SiClaude className="text-orange-400" />,
  },
  {
    name: "GitHub Copilot",
    icon: <SiGithubcopilot className="text-purple-400" />,
  },
  {
    name: "REST APIs",
    icon: <Server className="text-cyan-400" />,
  },
]
const stateSkills = [
  {
    name: "Redux",
    icon: (
      <span className="font-black text-purple-400">
        R
      </span>
    ),
  },
  {
    name: "React Query",
    icon: (
      <Layers3 className="text-red-400" />
    ),
  },
]
const toolSkills = [
  {
    name: "Git",
    icon: <FaGitAlt className="text-orange-400" />,
  },
  {
    name: "GitHub",
    icon: <FaGithub className="text-white" />,
  },
  {
    name: "VS Code",
    icon: <Code2 className="text-blue-400" />,
  },
  {
    name: "Postman",
    icon: (<span className="font-black text-orange-400"> P </span>),
  },
  {
    name: "Netlify",
    icon: (<span className="font-black text-cyan-400"> N </span>),
  },
  {
    name: "Render",
    icon: (
      <span className="font-black text-purple-400">
        R
      </span>
    ),
  },

  {
    name: "Cloudflare",
    icon: <SiCloudflare className="text-orange-400" />,
  },
  {
    name: "Supabase",
    icon: <SiSupabase className="text-green-400" />,
  },
  {
    name: "Capacitor",
    icon: <SiCapacitor className="text-blue-400" />,
  },
  {
    name: "Android",
    icon: <SiAndroid className="text-green-400" />,
  },
  {
    name: "Android Media3",
    icon: <SiAndroid className="text-green-400" />,
  },

]
type SkillItem = {
  name: string
  icon: React.ReactNode
}
type SkillCardProps = {
  title: string
  icon: React.ReactNode
  skills: SkillItem[]
  className?: string
  accent?: "blue" | "purple"
}
function SkillCard({ title, icon, skills, className = "", accent = "blue", }: SkillCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.6,
      }}
      whileHover={{
        y: -4,
      }}
      className={`group relative min-w-0 overflow-hidden rounded-2xl border bg-[#07111f]/90 p-3 backdrop-blur-xl transition-all duration-300 sm:p-4 ${accent === "purple"
        ? "border-purple-400/40 hover:border-purple-400/70"
        : "border-blue-400/40 hover:border-blue-400/70"
        } ${className}`}
    >
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full blur-3xl ${accent === "purple"
          ? "bg-purple-500/10"
          : "bg-blue-500/10"
          }`}
      />
      <div className="relative z-10 mb-2 flex items-center gap-2">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${accent === "purple"
            ? "bg-purple-500/10 text-purple-400"
            : "bg-cyan-400/10 text-cyan-400"
            }`}
        >
          {icon}
        </div>
        <h3 className="text-sm font-bold text-white">
          {title}
        </h3>

      </div>
      <div
        className={`relative z-10 grid ${title === "Tools, Deployment & Mobile"
            ? "grid-cols-6 md:grid-cols-11"
            : skills.length >= 5
              ? "grid-cols-3 sm:grid-cols-6"
              : "grid-cols-2 sm:grid-cols-4"
          } gap-x-2 gap-y-4 sm:gap-3`}
      >
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.4,
              delay: index * 0.05,
            }}
            className="group/item flex min-w-0 flex-col items-center justify-center"
          >
            <div className="flex h-10 w-full items-center justify-center text-[26px] transition-transform duration-300 group-hover/item:scale-110 sm:w-10 sm:text-[28px]">
              {skill.icon}
            </div>
            <span className="mt-1 max-w-full break-words text-center text-[9px] leading-tight text-slate-300 sm:text-[10px]">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

function MovingLeftToRight({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <motion.div
        animate={{ x: ["-15%", "15%"] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear",
        }}
        className="w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

function MovingRightToLeft({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative w-full overflow-hidden">

      <motion.div
        animate={{
          x: ["15%", "-15%"],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear",
        }}
        className="w-full"
      >
        {children}
      </motion.div>

    </div>
  )
}

function MovingMobileRightToLeft({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative w-full overflow-hidden">
      <motion.div
        animate={{ x: ["15%", "-15%"] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear",
        }}
        className="w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
function Skills() {
  return (
    <section
      id="skills"
      className="relative min-h-screen overflow-hidden bg-[#020812] px-4 py-8 sm:px-6 sm:py-8 md:py-12 lg:px-8 lg:py-14"
    >
      <div className="pointer-events-none absolute left-0 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />
      <div className="relative z-10 mx-auto w-full max-w-[1500px]">
        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mb-6 sm:mb-8"
        >
          <div className="mb-3 flex items-center gap-3">
            <div className="h-[2px] w-11 bg-gradient-to-r from-purple-500 to-cyan-400" />
            <span className="text-sm font-medium tracking-[0.2em] text-slate-300">
              TECH STACK
            </span>
          </div>
          <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Tools{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              I Work With
            </span>
          </h2>
          <p className="mt-3 max-w-6xl text-sm leading-6 text-slate-400 sm:text-base">
            A modern set of technologies to build, create and innovate.
            <br />
            From frontend development to AI-powered video generation,
            I use the right tools to turn ideas into real-world solutions.
          </p>
        </motion.div>
        <div className="grid min-w-0 items-start gap-3 sm:gap-4">
          <div className="min-w-0 space-y-3 sm:space-y-4">
            <div className="space-y-3 md:hidden">
              <MovingLeftToRight>
                <SkillCard
                  title="Frontend"
                  icon={<Code2 size={20} />}
                  skills={frontendSkills}
                  accent="blue"
                />
              </MovingLeftToRight>
              <MovingMobileRightToLeft>
                <SkillCard
                  title="Video & Animation"
                  icon={
                    <span className="text-purple-400">
                      ▶
                    </span>
                  }
                  skills={videoSkills}
                  accent="purple"
                />
              </MovingMobileRightToLeft>
            </div>
            <div className="hidden md:block">
              <MovingLeftToRight>
                <div className="grid min-w-0 grid-cols-2 gap-4">
                  <SkillCard
                    title="Frontend"
                    icon={<Code2 size={20} />}
                    skills={frontendSkills}
                    accent="blue"
                  />
                  <SkillCard
                    title="Video & Animation"
                    icon={
                      <span className="text-purple-400">
                        ▶
                      </span>
                    }
                    skills={videoSkills}
                    accent="purple"
                  />
                </div>
              </MovingLeftToRight>
            </div>
            <div className="md:hidden">
              <MovingLeftToRight>
                <div className="grid min-w-0 grid-cols-1 gap-3 sm:gap-4">
                  <SkillCard
                    title="AI & APIs"
                    icon={<Brain size={20} />}
                    skills={aiSkills}
                    accent="purple"
                  />
                </div>
              </MovingLeftToRight>
            </div>
            <div className="hidden md:block">
              <MovingRightToLeft>
                <div className="grid min-w-0 grid-cols-1 gap-4">
                  <SkillCard
                    title="AI & APIs"
                    icon={<Brain size={20} />}
                    skills={aiSkills}
                    accent="purple"
                  />
                </div>
              </MovingRightToLeft>
            </div>
            <div className="space-y-3 md:hidden">
              <MovingMobileRightToLeft>
                <SkillCard
                  title="State Management"
                  icon={<Layers3 size={20} />}
                  skills={stateSkills}
                  accent="purple"
                />
              </MovingMobileRightToLeft>
              <MovingLeftToRight>
                <SkillCard
                  title="Tools, Deployment & Mobile"
                  icon={<Wrench size={20} />}
                  skills={toolSkills}
                  accent="blue"
                />
              </MovingLeftToRight>
            </div>
            <div className="hidden md:block">
              <MovingLeftToRight>
                <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-[0.8fr_1.2fr]">
                  <SkillCard
                    title="State Management"
                    icon={<Layers3 size={20} />}
                    skills={stateSkills}
                    accent="purple"
                  />
                  <SkillCard
                    title="Tools, Deployment & Mobile"
                    icon={<Wrench size={20} />}
                    skills={toolSkills}
                    accent="blue"
                  />
                </div>
              </MovingLeftToRight>
            </div>
            <motion.div
              initial={{
                opacity: 0,
                y: 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
              }}
              className="mt-4 rounded-2xl border border-purple-400/30 bg-[#07111f]/90 p-3 backdrop-blur-xl sm:mt-6 sm:p-4"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
                <div className="flex min-w-0 items-center gap-3 border-white/10 sm:border-r sm:pr-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-500/10">
                    <Rocket
                      size={21}
                      className="text-purple-400"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Continuous Learning
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Exploring new tools and technologies every day.
                    </p>
                  </div>
                </div>
                <div className="flex min-w-0 items-center gap-3 border-white/10 lg:border-r lg:pr-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-400/10">
                    <Target
                      size={21}
                      className="text-cyan-400"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Build Real Projects
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Turning ideas into real-world solutions.
                    </p>
                  </div>
                </div>
                <div className="flex min-w-0 flex-col items-start justify-between gap-4 border-t border-white/10 pt-4 sm:col-span-2 sm:flex-row sm:items-center lg:col-span-1 lg:border-t-0 lg:pt-0">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-400/10">
                      <Users
                        size={21}
                        className="text-blue-400"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Open to Opportunities
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-400">
                        Let's build something amazing together.
                      </p>
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="group flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-purple-500/20 transition duration-300 hover:scale-[1.03] sm:w-auto"
                  >
                    Let's Connect

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills