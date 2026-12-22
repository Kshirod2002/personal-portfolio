import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";

const responsibilities = [
  "Developing modern web interfaces using React and TypeScript",
  "Building reusable and scalable frontend components",
  "Working with REST APIs and asynchronous data workflows",
  "Creating dynamic video experiences using React and Remotion",
  "Integrating AI-powered features and creative workflows",
  "Improving UI, performance and overall user experience",
];

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-black px-4 py-8 sm:px-6 sm:py-16 md:py-12 lg:px-8 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
            Experience
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Where I've
            <span className="text-gray-500"> built &amp; learned.</span>
          </h2>

          <p className="mt-1.5 max-w-5xl text-[13.5px] leading-5 text-gray-400 sm:text-[17px] sm:leading-7">
            My professional journey and the work I've been involved in
            across frontend development, video technology and AI.
          </p>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mt-5 sm:mt-8 md:mt-10"
        >
          {/* Timeline line */}
          <div className="absolute left-4 top-0 h-full w-px bg-white/10 sm:left-6" />

          <div className="relative pl-9 sm:pl-16">
            {/* Timeline Icon */}
            <div className="absolute left-0 top-0 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-black sm:h-12 sm:w-12">
              <Briefcase className="size-4 text-blue-400 md:size-5" />
            </div>

            {/* Card */}
            <div className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition hover:border-white/20 sm:rounded-3xl sm:p-6 lg:p-8">
              {/* Header */}
              <div className="flex min-w-0 flex-row items-start justify-between gap-2 sm:gap-4">
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-blue-400 sm:text-sm">
                    Professional Experience
                  </p>

                  <h3 className="mt-2 whitespace-nowrap text-[18px] font-bold text-white sm:text-3xl">
                    Software Developer
                  </h3>

                  <p className="mt-2 text-sm text-gray-400 sm:text-lg">
                    Evatril
                  </p>
                </div>

                <div className="shrink-0 rounded-full border border-white/10 bg-black/40 px-2 py-1.5 text-[10px] text-gray-400 sm:px-4 sm:text-sm">
                  1+ Year Experience
                </div>
              </div>

              {/* Divider */}
              <div className="my-4 h-px bg-white/10 sm:my-5" />

              {/* Description */}
              <p className="w-full text-sm leading-6 text-gray-400 sm:text-[15px] sm:leading-7">
                Working on frontend applications and creative technology
                solutions with a focus on React, programmatic video,
                API integrations and AI-powered workflows.
              </p>

              {/* Responsibilities */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300 sm:text-sm">
                  Key Responsibilities
                </h4>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
                  {responsibilities.map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.08,
                      }}
                      className="flex min-w-0 items-start gap-2"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-blue-400"
                      />

                      <p className="min-w-0 break-words text-[13px] leading-6 text-gray-400 sm:text-[14px]">
                        {item}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300 sm:text-sm">
                  Technologies
                </h4>

                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "React",
                    "TypeScript",
                    "JavaScript",
                    "Remotion",
                    "REST APIs",
                    "AI",
                    "Tailwind CSS",
                  ].map((technology) => (
                    <span
                      key={technology}
                      className="max-w-full break-words rounded-full border border-white/10 bg-black/40 px-3 py-2 text-[11px] text-gray-400 sm:px-4 sm:text-xs"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;