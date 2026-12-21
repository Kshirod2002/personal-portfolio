import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"

function PortfolioBot() {
    const [isSpeaking, setIsSpeaking] = useState(false)
    const [screenWidth, setScreenWidth] = useState(
        typeof window !== "undefined" ? window.innerWidth : 1280,
    )
    const hasSpoken = useRef(false)
    const speechTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    // SCREEN WIDTH
    useEffect(() => {
        const handleResize = () => {
            setScreenWidth(window.innerWidth)
        }

        window.addEventListener("resize", handleResize)

        return () => {
            window.removeEventListener("resize", handleResize)
        }
    }, [])

    // SPEECH
    const speakHello = () => {
        if (!("speechSynthesis" in window)) return;

        // Clear any previously scheduled speech
        if (speechTimer.current) {
            clearTimeout(speechTimer.current);
            speechTimer.current = null;
        }

        window.speechSynthesis.cancel();

        const speak = () => {
            const speech = new SpeechSynthesisUtterance(
                "Hello! Welcome to my portfolio. Please click the Enter button to explore my work, projects, and skills. Enjoy your journey!"
            );

            speech.rate = 0.9;
            speech.pitch = 1.1;
            speech.volume = 1;

            speech.onstart = () => {
                setIsSpeaking(true);
            };

            speech.onend = () => {
                setIsSpeaking(false);

                  // Wait 2 seconds, then speak again
                speechTimer.current = setTimeout(() => {
                    speak();
                }, 2000);
            };

            speech.onerror = () => {
                setIsSpeaking(false);
            };

            window.speechSynthesis.speak(speech);
        };

        speak();
    };

    // AUTO SPEAK
    useEffect(() => {
        const timer = setTimeout(() => {
            if (!hasSpoken.current) {
                hasSpoken.current = true;
                speakHello();
            }
        }, 800);

        return () => {
            clearTimeout(timer);

            if (speechTimer.current) {
                clearTimeout(speechTimer.current);
            }

            window.speechSynthesis.cancel();
        };
    }, []);

    // RESPONSIVE WALKING DISTANCE
    const robotWidth = 150

    const walkDistance =
        screenWidth >= 1024
            ? 500 // lg: 500px total walking range
            : screenWidth >= 768
                ? 350 // md: 350px total walking range
                : Math.max(0, screenWidth - robotWidth)

    // Start near the center and walk left/right
    const startX = (screenWidth - robotWidth) / 2 - walkDistance / 2
    const endX = startX + walkDistance

    const walkingSpeed = 28
    const walkingDuration = Math.max(1, walkDistance / walkingSpeed)

    // MAIN UI
    return (
        <div className="pointer-events-none relative z-[9999] w-full overflow-visible md:fixed md:inset-0 md:w-auto md:overflow-hidden">

            {/* WALKING ROBOT */}
            <motion.div
                className="pointer-events-auto relative mx-auto mt-6 w-fit md:absolute md:bottom-6 md:left-0 md:mx-0 md:mt-0"
                animate={{
                    x: screenWidth < 768 ? [-40, 40] : [startX, endX],
                }}
                transition={{
                    duration: screenWidth < 768 ? 2 : walkingDuration,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "linear",
                }}
            >

                {/* SPEECH BUBBLE */}
                <motion.div
                    initial={{
                        opacity: 0,
                        scale: 0.7,
                        y: 15,
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.5,
                    }}
                    className="absolute bottom-[205px] left-1/2 w-48 md:w-64 -translate-x-1/2 rounded-2xl border border-cyan-400/30 bg-[#07111f]/95 p-2 md:p-4 text-center shadow-[0_0_35px_rgba(34,211,238,0.15)] backdrop-blur-xl"
                >

                    {/* Speech bubble arrow */}

                    <div className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b border-r border-cyan-400/30 bg-[#07111f]" />

                    <p className="text-sm font-bold text-white">
                        {isSpeaking ? "Hello 👋" : "Hi 👋"}
                    </p>

                    <p className="mt-1 text-[14px] leading-5 text-slate-400">
                        {isSpeaking
                            ? "Welcome to my portfolio... 🔊"
                            : "Welcome to my portfolio!"}
                    </p>

                </motion.div>

                {/* ROBOT */}
                <motion.button
                    type="button"
                    onClick={speakHello}
                    aria-label="Portfolio assistant"

                    /* Walking bounce */
                    animate={{
                        y: [0, -5, 0, -5, 0],
                    }}

                    transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}

                    whileHover={{
                        scale: 1.05,
                    }}

                    whileTap={{
                        scale: 0.95,
                    }}

                    className="group relative flex h-[190px] w-[125px] cursor-pointer items-end justify-center"
                >

                    {/* SPEAKING GLOW */}
                    {isSpeaking && (
                        <>
                            <motion.div
                                className="absolute inset-0 rounded-full border border-cyan-400/50"
                                animate={{
                                    scale: [1, 1.08, 1],
                                    opacity: [0.6, 0.15, 0.6],
                                }}
                                transition={{
                                    duration: 0.9,
                                    repeat: Infinity,
                                }}
                            />

                            <motion.div
                                className="absolute inset-[-10px] rounded-full border border-purple-400/20"
                                animate={{
                                    scale: [1, 1.15, 1],
                                    opacity: [0.5, 0, 0.5],
                                }}
                                transition={{
                                    duration: 1.3,
                                    repeat: Infinity,
                                }}
                            />
                        </>
                    )}

                    {/* BOT BODY */}
                    <div className="relative h-[180px] w-[105px]">

                        {/* ANTENNA */}
                        <div className="absolute left-1/2 top-[-17px] z-30 h-[18px] w-[2px] -translate-x-1/2 bg-cyan-400" />

                        <motion.div
                            animate={{
                                scale: isSpeaking
                                    ? [1, 1.35, 1]
                                    : [1, 1.08, 1],
                            }}
                            transition={{
                                duration: isSpeaking ? 0.45 : 2,
                                repeat: Infinity,
                            }}
                            className="absolute left-1/2 top-[-27px] z-30 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.95)]"
                        />
                        {/* HEAD */}

                        <motion.div
                            animate={
                                isSpeaking
                                    ? {
                                        rotate: [-1, 1, -1],
                                    }
                                    : {
                                        rotate: [1, -1, 1],
                                    }
                            }
                            transition={{
                                duration: 0.6,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute left-1/2 top-0 z-20 flex h-[62px] w-[76px] -translate-x-1/2 items-center justify-center rounded-[22px] border-2 border-slate-200 bg-gradient-to-br from-white via-slate-200 to-slate-400 shadow-[0_8px_25px_rgba(0,0,0,0.4)]"
                        >

                            {/* LEFT EAR */}

                            <div className="absolute -left-[9px] top-1/2 h-8 w-3 -translate-y-1/2 rounded-l-full border border-cyan-300 bg-slate-300">
                                <div className="mt-2 h-4 w-1 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                            </div>

                            {/* RIGHT EAR */}

                            <div className="absolute -right-[9px] top-1/2 h-8 w-3 -translate-y-1/2 rounded-r-full border border-cyan-300 bg-slate-300">
                                <div className="mt-2 ml-1 h-4 w-1 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                            </div>

                            {/* FACE */}

                            <div className="flex h-[40px] w-[57px] flex-col items-center justify-center rounded-[13px] bg-[#06101d] shadow-inner">

                                {/* EYES */}

                                <div className="flex items-center gap-5">

                                    <motion.div
                                        animate={{
                                            scaleY: [1, 0.1, 1],
                                        }}
                                        transition={{
                                            duration: 0.25,
                                            repeat: Infinity,
                                            repeatDelay: 3,
                                        }}
                                        className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.9)]"
                                    />

                                    <motion.div
                                        animate={{
                                            scaleY: [1, 0.1, 1],
                                        }}
                                        transition={{
                                            duration: 0.25,
                                            repeat: Infinity,
                                            repeatDelay: 3,
                                        }}
                                        className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.9)]"
                                    />

                                </div>

                                {/* MOUTH */}

                                <motion.div
                                    animate={
                                        isSpeaking
                                            ? {
                                                scaleY: [1, 0.2, 1],
                                                width: [13, 7, 13],
                                            }
                                            : {
                                                scaleY: 1,
                                                width: 13,
                                            }
                                    }
                                    transition={{
                                        duration: 0.22,
                                        repeat: isSpeaking ? Infinity : 0,
                                    }}
                                    className="mt-1 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                                />

                            </div>

                        </motion.div>

                        {/* ================================================= */}
                        {/* NECK */}
                        {/* ================================================= */}

                        <div className="absolute left-1/2 top-[59px] z-10 h-5 w-7 -translate-x-1/2 rounded-full border-2 border-cyan-400/60 bg-slate-700 shadow-[0_0_10px_rgba(34,211,238,0.35)]" />

                        {/* ================================================= */}
                        {/* LEFT ARM */}
                        {/* ================================================= */}

                        <motion.div
                            animate={{
                                rotate: [-25, -10, 15, 25, 10, -15, -25],
                            }}
                            transition={{
                                duration: 0.9,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute left-[2px] top-[75px] z-10 origin-top"
                        >

                            {/* Upper arm */}

                            <div className="h-[43px] w-[16px] rotate-[20deg] rounded-full border border-slate-300 bg-gradient-to-r from-white to-slate-300 shadow-lg" />

                            {/* Elbow */}

                            <div className="absolute bottom-[-7px] left-[1px] h-5 w-5 rounded-full border-2 border-cyan-400 bg-slate-700 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />

                            {/* Forearm */}

                            <div className="absolute left-[-3px] top-[35px] h-[37px] w-[15px] rotate-[35deg] rounded-full border border-slate-300 bg-gradient-to-r from-white to-slate-300" />

                            {/* Hand */}

                            <div className="absolute left-[-8px] top-[62px] flex h-6 w-6 rotate-[25deg] items-center justify-center rounded-full border border-slate-300 bg-white">
                                <div className="h-3 w-1 rounded-full bg-cyan-400" />
                            </div>

                        </motion.div>

                        {/* ================================================= */}
                        {/* RIGHT ARM */}
                        {/* ================================================= */}

                        <motion.div
                            animate={{
                                rotate: [25, 10, -15, -25, -10, 15, 25],
                            }}
                            transition={{
                                duration: 0.9,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute right-[2px] top-[75px] z-10 origin-top"
                        >

                            {/* Upper arm */}
                            <div className="h-[43px] w-[16px] rotate-[-20deg] rounded-full border border-slate-300 bg-gradient-to-l from-white to-slate-300 shadow-lg" />
                            {/* Elbow */}
                            <div className="absolute bottom-[-7px] right-[1px] h-5 w-5 rounded-full border-2 border-cyan-400 bg-slate-700 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                            {/* Forearm */}
                            <div className="absolute right-[-3px] top-[35px] h-[37px] w-[15px] rotate-[-35deg] rounded-full border border-slate-300 bg-gradient-to-l from-white to-slate-300" />
                            {/* Hand */}
                            <div className="absolute right-[-8px] top-[62px] flex h-6 w-6 rotate-[-25deg] items-center justify-center rounded-full border border-slate-300 bg-white">
                                <div className="h-3 w-1 rounded-full bg-cyan-400" />
                            </div>

                        </motion.div>

                        {/* TORSO */}
                        <motion.div
                            animate={{
                                scale: [1, 1.015, 1],
                            }}
                            transition={{
                                duration: 0.45,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute left-1/2 top-[70px] z-20 h-[63px] w-[58px] -translate-x-1/2 rounded-[20px] border-2 border-slate-200 bg-gradient-to-br from-white via-slate-200 to-slate-400 shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
                        >
                            {/* Chest */}
                            <div className="absolute left-1/2 top-3 flex h-[38px] w-[43px] -translate-x-1/2 items-center justify-center rounded-[12px] border border-cyan-400/50 bg-[#06101d] shadow-inner">

                                <span className="text-xl font-black text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.9)]">
                                    K
                                </span>

                            </div>
                            {/* Chest light */}
                            <motion.div
                                animate={{
                                    opacity: [0.4, 1, 0.4],
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                }}
                                className="absolute bottom-2 left-1/2 h-1 w-7 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]"
                            />

                        </motion.div>

                        {/* WAIST */}
                        <div className="absolute left-1/2 top-[128px] z-20 h-5 w-9 -translate-x-1/2 rounded-full border-2 border-cyan-400/50 bg-slate-700" />

                        {/* LEFT LEG */}
                        <motion.div
                            animate={{
                                rotate: [25, 10, -15, -25, -10, 15, 25],
                                y: [0, -3, 0, 3, 0, -3, 0],
                            }}
                            transition={{
                                duration: 0.9,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute left-[29px] top-[137px] z-10 origin-top"
                        >

                            {/* Thigh */}
                            <div className="h-[24px] w-[19px] rounded-full border border-slate-300 bg-gradient-to-r from-white to-slate-300" />
                            {/* Knee */}
                            <div className="absolute left-[-1px] top-[19px] h-5 w-5 rounded-full border-2 border-cyan-400 bg-slate-700 shadow-[0_0_8px_rgba(34,211,238,0.4)]" />
                            {/* Lower leg */}
                            <div className="mt-1 h-[31px] w-[19px] rounded-full border border-slate-300 bg-gradient-to-r from-white to-slate-300" />
                            {/* Foot */}
                            <div className="absolute bottom-[-6px] left-[-8px] h-4 w-9 rounded-[10px_10px_7px_7px] border border-slate-300 bg-gradient-to-b from-white to-slate-300 shadow-lg">
                                <div className="absolute bottom-0 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />

                            </div>

                        </motion.div>
                        {/* RIGHT LEG */}
                        <motion.div
                            animate={{
                                rotate: [-25, -10, 15, 25, 10, -15, -25],
                                y: [3, 0, -3, 0, 3, 0, -3],
                            }}
                            transition={{
                                duration: 0.9,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute right-[29px] top-[137px] z-10 origin-top"
                        >

                            {/* Thigh */}

                            <div className="h-[24px] w-[19px] rounded-full border border-slate-300 bg-gradient-to-l from-white to-slate-300" />

                            {/* Knee */}

                            <div className="absolute right-[-1px] top-[19px] h-5 w-5 rounded-full border-2 border-cyan-400 bg-slate-700 shadow-[0_0_8px_rgba(34,211,238,0.4)]" />

                            {/* Lower leg */}

                            <div className="mt-1 h-[31px] w-[19px] rounded-full border border-slate-300 bg-gradient-to-l from-white to-slate-300" />

                            {/* Foot */}

                            <div className="absolute bottom-[-6px] right-[-8px] h-4 w-9 rounded-[10px_10px_7px_7px] border border-slate-300 bg-gradient-to-b from-white to-slate-300 shadow-lg">

                                <div className="absolute bottom-0 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />

                            </div>

                        </motion.div>

                    </div>

                    {/* ONLINE INDICATOR */}
                    <motion.span
                        animate={{
                            opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                        }}
                        className="absolute right-1 top-3 h-4 w-4 rounded-full border-2 border-[#07111f] bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]"
                    />

                </motion.button>

            </motion.div>

        </div>
    )
}

export default PortfolioBot