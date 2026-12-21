
import { motion } from "framer-motion"
import { ArrowUpRight, Mail, Send,} from "lucide-react"

function Contact() {
  return (
    <section
      id="contact"
      className="relative z-0 overflow-hidden bg-black px-4 py-2 sm:px-6 sm:py-6 md:py-4 lg:px-8 lg:py-6"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[120px] lg:h-125 lg:w-125 lg:blur-[130px]" />

      <div className="relative mx-auto w-full max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400 sm:text-sm sm:tracking-[0.3em]">
            Get In Touch
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-5xl">
            Let's build something
            <span className="text-gray-500"> great.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-400 sm:mt-6 sm:text-base sm:leading-7 md:text-lg md:leading-8">
            Have a project, idea or opportunity in mind?
            I'd love to hear about it.
          </p>
        </motion.div>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-8 w-full max-w-4xl rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl sm:mt-10 sm:rounded-3xl sm:p-8 md:mt-14 md:p-10"
        >

          {/* Email */}
          <div className="flex flex-col items-center text-center">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-blue-400 sm:h-14 sm:w-14 sm:rounded-2xl">
              <Mail size={22} className="sm:hidden" />
              <Mail size={25} className="hidden sm:block" />
            </div>

            <p className="mt-4 text-sm text-gray-500 sm:mt-5">
              Email me at
            </p>

            <a
              href="mailto:kshirodswain2002@gmail.com"
              className="mt-2 break-all text-base font-semibold text-white transition hover:text-blue-400 sm:text-xl md:text-2xl"
            >
              kshirodswain2002@gmail.com
            </a>

          </div>

          {/* Divider */}
          <div className="my-7 h-px bg-white/10 sm:my-10" />

          {/* Actions */}
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=kshirodswain2002@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-105 sm:w-auto sm:px-6 sm:text-base"
            >
              Send me an email
              <Send
                size={17}
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="https://github.com/Kshirod2002"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white hover:text-black sm:w-auto sm:px-6 sm:text-base"
            >
              View GitHub
              <ArrowUpRight size={17} className="shrink-0" />
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  )
}

export default Contact
