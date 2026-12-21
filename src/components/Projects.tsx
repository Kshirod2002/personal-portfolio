
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Sonexa Music",
    description:
      "A modern music streaming application built for web and Android. Features music discovery, search, playlists, background playback, lock-screen media controls, offline-friendly PWA support and a native voice assistant.",
    category: "Full stack + Android music application ",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "JioSaavn API",
      "Audius API",
      "Capacitor",
      "Android Media3",
      "PWA",
    ],
    githubUrl: "https://github.com/Kshirod2002/sonexa-music",
    liveUrl: "https://sonexa-music.swainkunal164.workers.dev/",
    number: "01",
  },
  {
    title: "Weather Forecast App",
    description:
      "A responsive weather application that provides real-time weather information and forecast data using a weather API.",
    category: "Frontend + API Integration",
    technologies: [
      "React",
      "JavaScript",
      "REST APIs",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/Kshirod2002/Forcast_Web",
    liveUrl: "https://forcast-website.onrender.com",
    number: "02",
  },
  {
    title: "Personal Portfolio",
    description:
      "A modern responsive portfolio website showcasing frontend development, AI integration, programmatic video and interactive animations.",
    category: "Frontend + Creative Development",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    githubUrl: "https://github.com/Kshirod2002/personal-portfolio",
    liveUrl: "https://personal-portfolio-cpd.pages.dev/",
    number: "03",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-black px-4 py-8 sm:px-6 sm:py-16 md:py-12 lg:px-8 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-blue-400 sm:text-sm">
            Featured Projects
          </p>

          <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Things I've
            <span className="text-gray-500"> built.</span>
          </h2>

          <p className="mt-2 max-w-5xl text-[13px] leading-5 text-gray-400 sm:mt-5 sm:text-[16px] sm:leading-7 lg:text-lg lg:leading-8">
            A selection of projects combining frontend engineering,
            full-stack development, AI, APIs and programmatic video technology.
          </p>
        </motion.div>

        <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition duration-500 hover:border-white/20 hover:bg-white/[0.05] sm:rounded-3xl"
            >
              <div className="pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px] transition duration-500 group-hover:bg-blue-500/20" />

              <div className="relative grid min-w-0 grid-cols-1 gap-4 p-4 sm:gap-5 sm:p-6 md:grid-cols-[64px_minmax(0,1fr)_auto] md:gap-5 lg:grid-cols-[100px_minmax(0,1fr)_auto] lg:gap-6 lg:p-7">
                <div className="text-3xl font-bold text-white/10 transition group-hover:text-white/20 sm:text-4xl md:pt-1 lg:text-5xl">
                  {project.number}
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-blue-400 sm:text-sm">
                    {project.category}
                  </p>

                  <h3 className="mt-2 break-words text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 max-w-2xl break-words text-sm leading-6 text-gray-400 sm:mt-4 sm:text-base sm:leading-7">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 sm:mt-6">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="max-w-full break-words rounded-full border border-white/10 bg-black/40 px-2.5 py-1.5 text-[10px] text-gray-400 transition hover:border-white/20 hover:text-white sm:px-3 sm:text-xs"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 md:items-start md:pt-1">
                  <a
                    href={
                      project.githubUrl ?? "#"
                    }
                    target={
                      project.githubUrl ? "_blank" : undefined
                    }
                    rel={
                      project.githubUrl
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-gray-400 transition hover:border-white/30 hover:bg-white hover:text-black sm:h-11 sm:w-11"
                    aria-label={`${project.title} GitHub`}
                  >
                    <FaGithub size={18} />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-gray-400 transition hover:border-white/30 hover:bg-white hover:text-black sm:h-11 sm:w-11"
                    aria-label={`${project.title} live demo`}
                  >
                    <ExternalLink size={18} />
                  </a>

                </div>
              </div>

              <div className="absolute bottom-0 left-0 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="mt-6 flex justify-center sm:mt-8"
        >
          <a
            href="#contact"
            className="group flex max-w-full items-center justify-center gap-2 rounded-full border border-white/10 px-4 py-3 text-center text-xs font-medium text-gray-300 transition hover:border-white/30 hover:bg-white hover:text-black sm:px-6 sm:text-sm"
          >
            Let's build something

            <ArrowUpRight
              size={17}
              className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
