import { lazy, Suspense, useEffect, useRef } from "react"
import { Route, Routes, useLocation, useNavigate } from "react-router-dom"

const About = lazy(() => import("./components/About"))
const Contact = lazy(() => import("./components/Contact"))
const Experience = lazy(() => import("./components/Experience"))
const Footer = lazy(() => import("./components/Footer"))
const Hero = lazy(() => import("./components/Hero"))
const Landing = lazy(() => import("./components/Landing"))
const Navbar = lazy(() => import("./components/Navbar"))
const Projects = lazy(() => import("./components/Projects"))
const Skills = lazy(() => import("./components/Skills"))
const PromptAssistant = lazy(() => import("./components/PromptAssistant"))

function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<Landing />} />

        {/* Full Portfolio */}
        <Route path="*" element={<PortfolioLayout />} />
      </Routes>
    </Suspense>
  )
}

function PortfolioLayout() {
  const location = useLocation()
  const navigate = useNavigate()

  // Prevent scroll detection from fighting with navbar navigation
  const isProgrammaticScroll = useRef(false)
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  // True when the URL changed because the user scrolled (not a navbar click)
  const isScrollDrivenNav = useRef(false)

  /*
   * =========================================================
   * Scroll to section when URL changes
   * =========================================================
   */

  useEffect(() => {
    if (isScrollDrivenNav.current) {
      isScrollDrivenNav.current = false
      return
    }
    const section = location.pathname.replace("/", "")
    // Ignore unknown routes
    const validSections = [
      "home",
      "about",
      "skills",
      "experience",
      "projects",
      "contact",
    ]

    if (!validSections.includes(section)) {
      return
    }

    // Clear previous timeout
    if (scrollTimeout.current) {
      clearTimeout(scrollTimeout.current)
    }

    // Tell scroll detector that this is a navbar/programmatic scroll
    isProgrammaticScroll.current = true

    if (section === "home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    } else {
      const element = document.getElementById(section)

      if (element) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
        }, 50)
      }
    }

    /*
     * Give the smooth scroll enough time to finish.
     * During this time the scroll listener will NOT
     * change the URL.
     */
    scrollTimeout.current = setTimeout(() => {
      isProgrammaticScroll.current = false
    }, 1000)

    return () => {
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current)
      }
    }
  }, [location.pathname])

  /*
   * =========================================================
   * Detect current section while manually scrolling
   * =========================================================
   */

  useEffect(() => {
    const sections = [
      "home",
      "about",
      "skills",
      "experience",
      "projects",
      "contact",
    ]

    const handleScroll = () => {
      /*
       * IMPORTANT:
       *
       * If the user clicked a navbar button and we are
       * currently performing smooth scrolling, don't
       * change the URL.
       */
      if (isProgrammaticScroll.current) {
        return
      }

      const scrollPosition = window.scrollY + 120

      let currentSection = "home"

      sections.forEach((id) => {
        const element = document.getElementById(id)

        if (!element) return

        const sectionTop = element.offsetTop

        if (scrollPosition >= sectionTop) {
          currentSection = id
        }
      })

      const currentPath =
        window.location.pathname.replace("/", "") || "home"

      /*
       * Don't update URL if already on the correct section.
       */
      if (currentSection === currentPath) {
        return
      }

      /*
       * Update URL when user manually scrolls.
       */
      isScrollDrivenNav.current = true
      navigate(
        currentSection === "home"
          ? "/home"
          : `/${currentSection}`,
        {
          replace: true,
        },
      )
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [navigate])

  return (
    <div className="min-h-screen bg-black text-white">

      {/* Navbar */}
      <Navbar />

      <main>

        {/* =================================================
            HOME
        ================================================== */}
        <section
          id="home"
          className="scroll-mt-24"
        >
          <Hero />
        </section>

        {/* =================================================
            ABOUT
        ================================================== */}
        <section
          id="about"
          className="scroll-mt-24"
        >
          <About />
        </section>

        {/* =================================================
            SKILLS
        ================================================== */}
        <section
          id="skills"
          className="scroll-mt-24"
        >
          <Skills />
        </section>

        {/* =================================================
            EXPERIENCE
        ================================================== */}
        <section
          id="experience"
          className="scroll-mt-24"
        >
          <Experience />
        </section>

        {/* =================================================
            PROJECTS
        ================================================== */}
        <section
          id="projects"
          className="scroll-mt-24"
        >
          <Projects />
        </section>

        {/* =================================================
            CONTACT
        ================================================== */}
        <section
          id="contact"
          className="scroll-mt-24"
        >
          <Contact />
        </section>

      </main>

      <Footer />
      <PromptAssistant />

    </div>
  )
}

export default App