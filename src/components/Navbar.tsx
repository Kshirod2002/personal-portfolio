import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const mobileLinkClass = (isActive: boolean, activeColor: string) =>
    `block w-full rounded-lg px-4 py-3 text-sm transition-all duration-300 ${isActive
      ? `bg-white/5 font-semibold ${activeColor}`
      : "text-gray-300 hover:bg-white/5 hover:text-blue-400"
    }`;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[9999] border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        {/* Logo */}
        <NavLink
          to="/"
          onClick={closeMenu}
          className="flex items-center text-3xl font-black tracking-[-0.04em]"
        >
          <span className="relative overflow-hidden">
            <span
              className="mr-0.5 inline-block text-4xl text-blue-400"
              style={{
                fontFamily: "'Lucida Handwriting', cursive",
              }}
            >
              K
            </span>

            <span className="bg-linear-to-r from-white via-blue-200 to-blue-500 bg-clip-text text-transparent">
              shirod<span className="text-blue-500">.</span>
            </span>

            {/* Light only over logo text */}
            <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/4 rotate-12 bg-linear-to-r from-transparent via-white/80 to-transparent blur-sm animate-[logoShine_2.2s_linear_infinite]" />
          </span>
        </NavLink>

        {/* Desktop Navigation — unchanged */}
        <div className="hidden items-center gap-8 md:flex">
          {/* Home */}
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `text-sm transition-all duration-300 ${isActive
                ? "scale-110 font-semibold text-blue-400"
                : "text-gray-300 hover:scale-105 hover:text-blue-400"
              }`
            }
          >
            Home
          </NavLink>

          {/* About */}
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `text-sm transition-all duration-300 ${isActive
                ? "scale-110 font-semibold text-purple-400"
                : "text-gray-300 hover:scale-105 hover:text-purple-400"
              }`
            }
          >
            About
          </NavLink>

          {/* Skills */}
          <NavLink
            to="/skills"
            className={({ isActive }) =>
              `text-sm transition-all duration-300 ${isActive
                ? "scale-110 font-semibold text-cyan-400"
                : "text-gray-300 hover:scale-105 hover:text-cyan-400"
              }`
            }
          >
            Skills
          </NavLink>

          {/* Experience */}
          <NavLink
            to="/experience"
            className={({ isActive }) =>
              `text-sm transition-all duration-300 ${isActive
                ? "scale-110 font-semibold text-green-400"
                : "text-gray-300 hover:scale-105 hover:text-green-400"
              }`
            }
          >
            Experience
          </NavLink>

          {/* Projects */}
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `text-sm transition-all duration-300 ${isActive
                ? "scale-110 font-semibold text-orange-400"
                : "text-gray-300 hover:scale-105 hover:text-orange-400"
              }`
            }
          >
            Projects
          </NavLink>

          {/* Contact */}
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `rounded-full border px-5 py-2 text-sm transition-all duration-300 ${isActive
                ? "scale-110 border-pink-400 bg-pink-400/10 font-semibold text-pink-400"
                : "border-white/20 text-white hover:scale-105 hover:border-pink-400 hover:bg-pink-400/10 hover:text-pink-400"
              }`
            }
          >
            Contact
          </NavLink>
        </div>

        {/* Mobile Hamburger Button — mobile only */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-all duration-300 hover:border-blue-400/60 hover:bg-blue-400/10 md:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <Menu size={24} />
        </button>
      </div>
      {/* Mobile Side Panel — slides in from the left */}
      <div
        className={`fixed inset-0 z-[9998] md:hidden ${isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        aria-hidden={!isMenuOpen}
      >
        {/* Background overlay */}
        <div
          onClick={closeMenu}
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isMenuOpen ? "opacity-100" : "opacity-0"
            }`}
        />

        {/* Left-side panel */}
        <div
          id="mobile-navigation"
          className={`absolute left-0 top-0 flex h-dvh w-[58%] max-w-[320px] flex-col border-r border-cyan-400/20 bg-[#020713]/95 shadow-[10px_0_40px_rgba(0,153,255,0.15)] backdrop-blur-2xl transition-transform duration-300 ease-in-out ${isMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
        >
          {/* Panel header with Close button */}
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
              CONTENTS
            </span>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="group flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
            >
              <X
                size={15}
                className="transition-transform duration-300 group-hover:rotate-90"
              />
            </button>
          </div>

          {/* Vertical navigation links */}
          <div className="flex flex-col gap-2 overflow-y-auto px-4 py-5">
            <NavLink
              to="/home"
              onClick={closeMenu}
              className={({ isActive }) =>
                mobileLinkClass(isActive, "text-blue-400")
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={closeMenu}
              className={({ isActive }) =>
                mobileLinkClass(isActive, "text-purple-400")
              }
            >
              About
            </NavLink>

            <NavLink
              to="/skills"
              onClick={closeMenu}
              className={({ isActive }) =>
                mobileLinkClass(isActive, "text-cyan-400")
              }
            >
              Skills
            </NavLink>

            <NavLink
              to="/experience"
              onClick={closeMenu}
              className={({ isActive }) =>
                mobileLinkClass(isActive, "text-green-400")
              }
            >
              Experience
            </NavLink>

            <NavLink
              to="/projects"
              onClick={closeMenu}
              className={({ isActive }) =>
                mobileLinkClass(isActive, "text-orange-400")
              }
            >
              Projects
            </NavLink>

            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={({ isActive }) =>
                `block w-full rounded-lg border px-4 py-3 text-sm transition-all duration-300 ${isActive
                  ? "border-pink-400 bg-pink-400/10 font-semibold text-pink-400"
                  : "border-white/15 text-white hover:border-pink-400 hover:bg-pink-400/10 hover:text-pink-400"
                }`
              }
            >
              Contact
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;