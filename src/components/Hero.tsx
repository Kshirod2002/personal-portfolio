import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Code2, Download, Heart, Image as ImageIcon, Play, Sparkles, Zap, } from "lucide-react";
import { FaReact } from "react-icons/fa";

const letters = [
    "A", "g", "u", "R", "x", "K", "b", "M", "e", "T",
    "q", "L", "n", "Y", "c", "P", "v", "H", "j", "W",
];

function Hero() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 639px)");

        const updateScreenSize = () => {
            setIsMobile(mediaQuery.matches);
        };

        updateScreenSize();
        mediaQuery.addEventListener("change", updateScreenSize);

        return () => {
            mediaQuery.removeEventListener("change", updateScreenSize);
        };
    }, []);
    return (
        <section
            id="home"
            className="relative min-h-screen overflow-hidden bg-[#020617] px-4 pb-6 pt-20 text-white sm:px-6 sm:pt-28 md:pt-22 lg:px-8 lg:pb-12 lg:pt-0 xl:pt-26 2xl:pt-20"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute left-1/3 top-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[100px] sm:h-96 sm:w-96 lg:h-[600px] lg:w-[600px] lg:blur-[150px]" />

            <div className="pointer-events-none absolute right-0 top-20 h-64 w-64 rounded-full bg-purple-600/10 blur-[100px] sm:h-96 sm:w-96 lg:h-[500px] lg:w-[500px] lg:blur-[140px]" />

            {/* Subtle grid */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            <div className="relative mx-auto flex min-h-[calc(100vh-120px)] max-w-7xl items-center">
                <div className="grid w-full grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 xl:gap-12 2xl:gap-16">

                    {/* LEFT CONTENT */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative z-10 min-w-0 lg:-translate-y-4 xl:-translate-y-6"
                    >
                        {/* Intro */}
                        <div className="flex items-center gap-3">
                            <span className="text-xl sm:text-2xl">👋</span>
                            <p className="text-xs font-medium uppercase tracking-[0.25em] text-blue-300 sm:text-sm sm:tracking-[0.3em]">
                                Hello, I'm
                            </p>
                        </div>

                        {/* Name */}
                        <h1
                            className="mt-4 text-5xl font-black leading-tight tracking-[-0.05em] sm:text-6xl md:text-6xl lg:text-6xl xl:text-6xl"
                            style={{
                                fontFamily: "'Lucida Handwriting', cursive",
                                fontWeight: 700,
                            }}
                        >
                            {"Kshirod".split("").map((letter, index) => (
                                <motion.span
                                    key={index}
                                    initial={{
                                        opacity: 0,
                                        x: (index % 2 === 0 ? -1 : 1) * (40 + Math.random() * 80),
                                        y: -60 - Math.random() * 80,
                                        rotate: (Math.random() - 0.5) * 40,
                                        scale: 0.5,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        x: 0,
                                        y: 0,
                                        rotate: 0,
                                        scale: 1,
                                    }}
                                    transition={{
                                        duration: 0.7,
                                        delay: index * 0.12,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="inline-block"
                                >
                                    {letter}
                                </motion.span>
                            ))}
                        </h1>

                        {/* Role */}
                        <h2 className="mt-3 max-w-xl text-2xl font-bold leading-tight sm:mt-5 md:mt-2 sm:text-3xl md:text-4xl xl:text-[36px] 2xl:text-[38px]">
                            <span className="bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                                Frontend Developer
                            </span>

                            <span className="mt-1 block bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                                & AI Engineer
                            </span>
                        </h2>

                        {/* Description */}
                        <p className="mt-4 max-w-xl text-[12px] leading-5 text-slate-400 sm:mt-5 sm:text-[10px] md:text-[14px] sm:leading-7 lg:text-base xl:text-[14px]">
                            I build modern, responsive web and Android applications using React, TypeScript, and modern technologies. I also create AI-powered video experiences and dynamic video workflows with Remotion, APIs, and creative development tools.
                        </p>

                        {/* Buttons */}
                        <div className="mt-4 flex flex-wrap gap-3 sm:mt-7 sm:gap-4">
                            <a
                                href="#projects"
                                className="group flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-500 to-purple-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:scale-[1.03] sm:gap-3 sm:px-5 sm:text-base"
                            >
                                View My Work
                                <ArrowRight
                                    size={18}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </a>

                            <a
                                href="/resume.pdf"
                                download="resume.pdf"
                                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-3 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:border-white/30 hover:bg-white/[0.08] sm:gap-3 sm:px-4 sm:text-base"
                            >
                                <Download size={18} />
                                Download Resume
                            </a>
                        </div>

                        {/* Technology row */}
                        <div className="mt-4 w-full overflow-hidden sm:mt-8">
                            <motion.div
                                animate={isMobile ? { x: ["0%", "-50%"] } : { x: "0%" }}
                                transition={
                                    isMobile
                                        ? {
                                            duration: 18,
                                            repeat: Infinity,
                                            ease: "linear",
                                        }
                                        : { duration: 0 }
                                }
                                className="flex w-max"
                            >
                                {(isMobile ? [0, 1] : [0]).map((group) => (
                                    <div
                                        key={group}
                                        className="flex shrink-0 items-center gap-12 pr-12 md:gap-5 md:pr-5"
                                    >
                                        <div className="flex shrink-0 items-center gap-2">
                                            <FaReact className="text-2xl text-cyan-400 sm:text-3xl" />
                                            <span className="text-sm text-slate-300">React</span>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-2">
                                            <span className="text-2xl font-black text-blue-400 sm:text-3xl">TS</span>
                                            <span className="text-sm text-slate-300">TypeScript</span>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-2">
                                            <span className="text-2xl font-black text-blue-400 sm:text-3xl">R</span>
                                            <span className="text-sm text-slate-300">Remotion</span>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-2">
                                            <Sparkles className="text-purple-400" size={23} />
                                            <span className="text-sm text-slate-300">AI</span>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-2">
                                            <Code2 className="text-blue-400" size={23} />
                                            <span className="text-sm text-slate-300">APIs</span>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-2">
                                            <span className="text-2xl font-black text-green-400">A</span>
                                            <span className="text-sm text-slate-300">Android</span>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Stats */}
                        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 sm:mt-8 sm:gap-5 sm:pt-5 lg:gap-3 xl:gap-6">
                            <div className="min-w-0 flex flex-col items-center justify-center">
                                <p className="text-xl font-bold text-white sm:text-2xl">1+</p>
                                <p className="mt-1 text-[10px] leading-4 text-slate-500 sm:text-sm">
                                    Years Experience
                                </p>
                            </div>

                            <div className="min-w-0 border-l border-white/10 pl-3 sm:pl-5 lg:pl-3 xl:pl-5 flex flex-col items-center justify-center">
                                <p className="text-xl font-bold text-white sm:text-2xl">10+</p>
                                <p className="mt-1 text-[10px] leading-4 text-slate-500 sm:text-sm">
                                    Projects Completed
                                </p>
                            </div>

                            <div className="min-w-0 border-l border-white/10 pl-2 sm:pl-5 lg:pl-3 xl:pl-5 flex flex-col items-center justify-center">
                                <p className="text-xl font-bold text-white sm:text-2xl">100%</p>
                                <p className="mt-1 text-[10px] leading-4 text-slate-500 sm:text-sm">
                                    Passion for Building
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT VISUAL */}
                    <motion.div
                        initial={{ opacity: 0, x: 30, scale: 0.97 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="relative mx-auto flex min-h-[280px] w-full max-w-xl items-center justify-center sm:min-h-[400px] md:min-h-[480px] lg:min-h-[440px] lg:max-w-none xl:min-h-[540px] 2xl:min-h-[600px]"
                    >
                        {/* Background glow */}
                        <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[80px] sm:h-80 sm:w-80 lg:h-96 lg:w-96 lg:blur-[120px]" />

                        {/* Main image */}
                        <motion.img
                            src="/Image1.1.png"
                            alt="Developer working on AI video projects"
                            animate={{ y: [0, -8, 0] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="relative z-10 w-full max-w-full object-contain drop-shadow-[0_25px_60px_rgba(37,99,235,0.25)] sm:scale-105 lg:scale-110 xl:scale-115"
                        />

                        {/* Animated letters */}
                        <div className="pointer-events-none absolute left-[36%] top-[4%] z-30 h-24 w-28 overflow-hidden sm:left-[35%] sm:h-36 sm:w-40 lg:left-[25%] lg:top-[5%]">
                            {letters.map((letter, index) => {
                                const randomLeft = Math.random() * 80;
                                const randomSize = 14 + Math.random() * 12;
                                const randomRotate = -15 + Math.random() * 30;
                                const randomDuration = 3 + Math.random() * 2;
                                const randomDelay = index * 0.35;

                                return (
                                    <motion.span
                                        key={`${letter}-${index}`}
                                        initial={{
                                            left: `${randomLeft}%`,
                                            y: 100,
                                            opacity: 0,
                                            scale: 0.6,
                                            rotate: randomRotate,
                                        }}
                                        animate={{
                                            y: -50,
                                            opacity: [0, 1, 1, 0],
                                            scale: [0.6, 1, 0.8],
                                            rotate: [
                                                randomRotate,
                                                randomRotate + 8,
                                                randomRotate - 8,
                                            ],
                                        }}
                                        transition={{
                                            duration: randomDuration,
                                            delay: randomDelay,
                                            repeat: Infinity,
                                            ease: "easeOut",
                                        }}
                                        className="absolute text-slate-400"
                                        style={{
                                            fontSize: `${randomSize}px`,
                                            fontFamily: "'Baskerville', serif",
                                            fontStyle: "italic",
                                        }}
                                    >
                                        {letter}
                                    </motion.span>
                                );
                            })}
                        </div>

                        {/* React floating card */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute left-[2%] top-[4%] z-20 rounded-xl border border-cyan-400/20 bg-[#07101f]/90 px-3 py-2 shadow-xl backdrop-blur-xl sm:left-[8%] sm:rounded-2xl sm:px-5 sm:py-4 lg:left-[3%] xl:left-[8%]"
                        >
                            <FaReact className="text-2xl text-cyan-400 sm:text-3xl" />
                            <p className="mt-1 text-[10px] font-semibold text-white sm:mt-2 sm:text-xs">
                                React
                            </p>
                        </motion.div>

                        {/* Remotion floating card */}
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{
                                duration: 4.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute right-[2%] top-[4%] z-20 rounded-xl border border-blue-400/20 bg-[#07101f]/90 px-3 py-2 shadow-xl backdrop-blur-xl sm:right-[7%] sm:rounded-2xl sm:px-4 sm:py-3 lg:right-[5%] xl:right-[8%]"
                        >
                            <div className="text-2xl font-black text-blue-400 sm:text-3xl">
                                R
                            </div>
                            <p className="mt-1 text-[10px] font-semibold text-white sm:mt-2 sm:text-xs">
                                Remotion
                            </p>
                        </motion.div>

                        {/* AI floating card */}
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute right-[0%] top-[50%] z-20 rounded-xl border border-purple-400/20 bg-[#07101f]/90 px-3 py-2 shadow-xl backdrop-blur-xl sm:right-[1%] sm:top-[32%] sm:rounded-2xl sm:px-5 sm:py-4"
                        >
                            <Sparkles className="text-purple-400 sm:size-8" size={23} />
                            <p className="mt-1 text-[10px] font-semibold text-white sm:mt-2 sm:text-xs">
                                AI
                            </p>
                        </motion.div>

                        {/* Creative tools card */}
                        <motion.div
                            animate={{ y: [0, 7, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute bottom-[4%] left-[1%] z-40 rounded-xl border border-white/10 bg-[#07101f]/90 p-2.5 shadow-xl backdrop-blur-xl sm:bottom-[8%] sm:left-[4%] sm:rounded-2xl sm:p-4 lg:bottom-[10%] lg:left-[2%]"
                        >
                            <div className="space-y-2 sm:space-y-3">
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <Sparkles size={14} className="text-purple-400" />
                                    <span className="text-[10px] text-slate-300 sm:text-xs">
                                        Generate
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 sm:gap-3">
                                    <Play size={14} className="text-cyan-400" />
                                    <span className="text-[10px] text-slate-300 sm:text-xs">
                                        Render
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 sm:gap-3">
                                    <Zap size={14} className="text-blue-400" />
                                    <span className="text-[10px] text-slate-300 sm:text-xs">
                                        Automate
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 sm:gap-3">
                                    <ImageIcon size={14} className="text-purple-400" />
                                    <span className="text-[10px] text-slate-300 sm:text-xs">
                                        Create
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 sm:gap-3">
                                    <Heart size={14} className="text-purple-400" />
                                    <span className="text-[10px] text-slate-300 sm:text-xs">
                                        Inspire
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Handwritten decorative text */}
                        <div className="absolute left-[1%] top-[24%] hidden -rotate-[8deg] sm:block lg:left-0 lg:top-[20%]">
                            <div
                                className="flex flex-col text-lg leading-7 text-slate-400 sm:text-xl xl:text-2xl xl:leading-8"
                                style={{
                                    fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                                }}
                            >
                                <span>Code</span>
                                <span>Create</span>
                                <span>Automate</span>
                                <span>Repeat</span>
                            </div>
                            <div className="mt-2 h-px w-full bg-slate-600/50" />
                        </div>
                    </motion.div>
                </div>
            </div >

            {/* Scroll indicator */}
            <motion.a
                href="#about"
                animate={{ y: [0, 8, 0] }}
                transition={{
                    duration: 1.7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 md:flex lg:bottom-6"
            >
                <div className="flex h-9 w-6 items-start justify-center rounded-full border border-slate-600 pt-1.5">
                    <div className="h-1.5 w-1 rounded-full bg-slate-400" />
                </div>
                <span className="text-xs">Scroll Down</span>
                <ArrowDown size={15} />
            </motion.a>
        </section >
    );
}

export default Hero;