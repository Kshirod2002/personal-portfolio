import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, X } from "lucide-react";

type Message = {
    role: "user" | "assistant";
    content: string;
};
const knowledgeBase: {
    keywords: string[];
    answer: string;
}[] = [
        {
            keywords: ["introduce yourself", "who are you", "about yourself"],
            answer:
                "Hi! 👋 I'm a frontend developer experienced in React, TypeScript, JavaScript, Tailwind CSS, Framer Motion, and Remotion. I enjoy building interactive web applications, animations, and AI-powered video experiences.",
        },
        {
            keywords: ["what do you do", "what do you work on"],
            answer:
                "I build responsive frontend applications, integrate APIs, develop animations, and work on AI video-generation systems and React-based video compositions.",
        },
        {
            keywords: ["technical skills", "your skills", "skills", "expertise"],
            answer:
                "🛠️ My skills include:\n\n• React.js\n• TypeScript and JavaScript\n• HTML5 and CSS3\n• Tailwind CSS\n• Framer Motion\n• Remotion\n• Redux and React Query\n• REST API integration\n• Supabase\n• Git and GitHub\n• Capacitor and Android development\n• Android Media3\n• Cloudflare, Netlify and Render\n• Responsive UI design\n• Frontend development\n• Video composition and animation.",
        },

        {
            keywords: ["animation libraries", "animation library"],
            answer:
                "✨ I use Framer Motion for interactive web animations and Remotion for React-based video compositions, scene transitions, and timeline-driven animations.",
        },
        {
            keywords: ["react and typescript", "react", "typescript"],
            answer:
                "⚛️ I use React to build reusable UI components and interactive applications. TypeScript helps me add type safety, improve code maintainability, and catch errors during development.",
        },
        {
            keywords: ["technologies", "tech stack", "technology"],
            answer:
                "💻 My technology stack includes React, TypeScript, JavaScript, Tailwind CSS, Framer Motion, Remotion, and API integration. I also have experience working with Vite and React Router.",
        },

        {
            keywords: ["show me your projects", "your projects", "projects"],
            answer:
                "🚀 My projects include:\n\n1. Sonexa Music — a modern music streaming application for web and Android, featuring music discovery, search, playlists, background playback, lock-screen media controls, and PWA support.\n\n2. AI Video Generation System — a frontend workflow for collecting prompts and video configuration and connecting to backend rendering.\n\n3. Wedding Invitation Video System — customized invitation videos with animated scenes, transitions, text, flowers, and visual effects using React and Remotion.\n\n4. Personal Portfolio Website — an interactive portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion.\n\n5. Weather Forecast App — a weather application that displays current weather conditions and forecast information.",
        },
        {
            keywords: ["ai video generation project", "ai video project", "video generation", "ai video"],
            answer:
                "🤖 My AI Video Generation project combines a React-based frontend with a backend rendering workflow.\n\n• Frontend: Collects video prompts, scene details, and configuration.\n• API integration: Sends the prepared data to the backend.\n• Backend: Handles the video-generation and rendering workflow.\n• Video output: The goal is to create customized videos from user-provided information.\n\nThe frontend and backend have separate responsibilities.",
        },
        {
            keywords: ["wedding invitation", "invitation video"],
            answer:
                "💍 My wedding invitation video project uses React and Remotion to create cinematic invitation videos. Features include animated text, scene transitions, floral elements, lighting effects, decorative backgrounds, and customized wedding details.",
        },
        {
            keywords: ["create videos using remotion", "how do you use remotion", "remotion"],
            answer:
                "🎬 Remotion lets me create videos using React components. I use compositions, frame-based animations, sequences, interpolation, transitions, images, and audio to build customized video scenes.",
        },
        {
            keywords: ["portfolio website built", "website built with", "portfolio website"],
            answer:
                "🌐 My portfolio is built with React, TypeScript, Vite, and Tailwind CSS. I use Framer Motion for animations, Lucide React for icons, and React Router for navigation.",
        },
        {
            keywords: ["experience", "work history", "where have you worked", "evatril", "responsibilities"],
            answer:
                "💼 I am currently working at Evatril and have over one year of professional experience. My responsibilities include frontend development, React and Remotion-based video systems, AI video-generation interfaces, API integration, and frontend design.",
        },

        {
            keywords: ["ai video different from system video", "system video vs ai video", "difference between ai video and system video"],
            answer:
                "🎥 AI Video and System Video are two different workflows.\n\n• AI Video: Focuses on generating video content through an AI-oriented workflow based on prompts and scene instructions.\n\n• System Video: Uses predefined templates, structured data, and programmed React/Remotion animations to render consistent videos.\n\nThe exact implementation depends on the project's backend and rendering pipeline.",
        },
        {
            keywords: ["integrate apis", "api integration", "apis"],
            answer:
                "🔌 I integrate frontend applications with backend APIs by preparing request data, sending it to the backend, handling responses, and connecting the returned data to the UI or video-rendering workflow.",
        },
        {
            keywords: ["contact", "email", "reach me"],
            answer:
                "📬 You can contact me through the Contact section of my portfolio. Please use the email address or social links listed there.",
        },
        {
            keywords: ["available for new opportunities", "job opportunities", "open to work"],
            answer:
                "👋 Thanks for your interest! Please use the Contact section of my portfolio to reach out about job opportunities or collaborations.",
        },
        {
            keywords: ["why should i hire you", "hire you"],
            answer:
                "🚀 I bring hands-on frontend development experience, React and TypeScript skills, API integration experience, and an understanding of animations and video-generation workflows. I enjoy building polished, interactive user experiences and learning new technologies.",
        },
        {
            keywords: ["hello", "hi", "hey"],
            answer:
                "Hello! 👋 Welcome to my portfolio assistant. Ask me about my skills, projects, work experience, technologies, or AI video-generation workflow. I'm happy to help! 😊",
        },
    ];

const suggestions = [
    // 👋 General
    "Introduce yourself",
    "What do you do?",

    // 🛠️ Skills & Technologies
    "What are your technical skills?",
    "What technologies do you use?",
    "Are you skilled in React and TypeScript?",
    "What animation libraries do you use?",

    // 🚀 Projects
    "Show me your projects",
    "Tell me about Sonexa Music",
    "Explain your AI video generation project",
    "Tell me about your wedding invitation video project",
    "How do you create videos using Remotion?",
    "What is your portfolio website built with?",


    // 💼 Experience
    "Tell me about your experience",
    "Where have you worked?",
    "What did you do at Evatril?",
    "What are your main responsibilities?",

    // 🤖 AI Video
    "How does your AI video generation system work?",
    "How is AI video different from system video?",
    "How do you integrate APIs into your projects?",

    // 📬 Contact & Career
    "How can I contact you?",
    "Are you available for new opportunities?",
    "Why should I hire you?",
];


function getAnswer(question: string): string {
    const normalized = question.toLowerCase().trim();

    const matches = knowledgeBase
        .flatMap((item) =>
            item.keywords
                .filter((keyword) => normalized.includes(keyword))
                .map((keyword) => ({
                    answer: item.answer,
                    length: keyword.length,
                }))
        )
        .sort((a, b) => b.length - a.length);

    return (
        matches[0]?.answer ??
        "Thanks for your question! 😊 I can help you learn about my professional experience at Evatril, technical skills, Sonexa Music, AI video-generation projects, portfolio, and other work. Please try asking in a different way or choose one of the suggested questions below."
    );
}

function RobotHead() {
    return (
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[#06101d]">
            {/* Neon background glow */}
            <div className="absolute inset-0 rounded-full bg-cyan-400/10 blur-xl" />

            {/* Outer neon ring */}
            <div className="absolute inset-[1px] rounded-full border border-cyan-300/80 shadow-[0_0_18px_rgba(34,211,238,0.45),inset_0_0_12px_rgba(34,211,238,0.1)]" />

            {/* Antenna */}
            <div className="absolute left-1/2 top-[12%] z-20 flex -translate-x-1/2 flex-col items-center">
                <motion.div
                    animate={{
                        boxShadow: [
                            "0 0 8px #22d3ee",
                            "0 0 18px #22d3ee",
                            "0 0 8px #22d3ee",
                        ],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="h-3 w-3 rounded-full border border-cyan-100 bg-cyan-300"
                />
                <div className="h-3 w-1 rounded-full bg-gradient-to-b from-cyan-300 to-blue-500" />
            </div>

            {/* Robot head shell */}
            <div className="absolute left-1/2 top-[27%] h-[47%] w-[65%] -translate-x-1/2 rounded-[30%] border-2 border-cyan-200 bg-gradient-to-br from-white via-slate-300 to-slate-500 shadow-[0_0_15px_rgba(34,211,238,0.8)]">
                {/* Left ear */}
                <div className="absolute -left-[9px] top-[30%] h-[40%] w-2 rounded-l-full border border-cyan-300 bg-blue-500 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />

                {/* Right ear */}
                <div className="absolute -right-[9px] top-[30%] h-[40%] w-2 rounded-r-full border border-cyan-300 bg-blue-500 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />

                {/* Dark face screen */}
                <div className="absolute inset-[9%] flex flex-col items-center justify-center rounded-[25%] border border-blue-300/60 bg-gradient-to-br from-[#10243b] via-[#020b18] to-[#061a36] shadow-inner">
                    {/* Friendly glowing eyes */}
                    <div className="flex w-full items-center justify-center gap-[22%]">
                        {[0, 1].map((eye) => (
                            <motion.div
                                key={eye}
                                animate={{
                                    scaleY: [1, 1, 0.12, 1, 1],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    times: [0, 0.85, 0.9, 0.95, 1],
                                    delay: eye * 0.05,
                                }}
                                className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_3px_rgba(34,211,238,0.85)]"
                            />
                        ))}
                    </div>

                    {/* Smiling mouth */}
                    <motion.div
                        animate={{ scaleX: [1, 1.15, 1] }}
                        transition={{ duration: 1.8, repeat: Infinity }}
                        className="mt-2 h-2 w-4 rounded-b-full border-b-2 border-cyan-300 shadow-[0_4px_8px_rgba(34,211,238,0.7)]"
                    />
                </div>

                {/* Glass reflection */}
                <div className="absolute left-[15%] top-[8%] h-1.5 w-5 rotate-[-35deg] rounded-full bg-white/80 blur-[1px]" />
            </div>

            {/* Robot neck */}
            <div className="absolute left-1/2 top-[74%] h-[7%] w-[22%] -translate-x-1/2 rounded-b-lg border border-cyan-300/70 bg-gradient-to-b from-slate-300 to-blue-900" />

            {/* Shoulder base */}
            <div className="absolute bottom-[-8%] left-1/2 h-[26%] w-[58%] -translate-x-1/2 rounded-t-[50%] border-t-2 border-cyan-300 bg-gradient-to-b from-blue-500 to-[#06101d] shadow-[0_-5px_18px_rgba(34,211,238,0.3)]" />

            {/* Floating sparkles */}
            {[0, 1, 2].map((sparkle) => (
                <motion.span
                    key={sparkle}
                    animate={{
                        opacity: [0.25, 1, 0.25],
                        scale: [0.7, 1.2, 0.7],
                    }}
                    transition={{
                        duration: 1.5 + sparkle * 0.4,
                        repeat: Infinity,
                        delay: sparkle * 0.35,
                    }}
                    className="absolute h-1 w-1 rounded-full bg-cyan-200 shadow-[0_0_8px_2px_rgba(34,211,238,0.8)]"
                    style={{
                        left: `${20 + sparkle * 27}%`,
                        top: `${20 + (sparkle % 2) * 60}%`,
                    }}
                />
            ))}
        </div>
    );
}

export default function PromptAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [prompt, setPrompt] = useState("");
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            content:
                "Hi! 👋 Welcome to my portfolio! I'm your Portfolio Assistant. You can ask me about my projects like Sonexa Music, my technical skills, professional experience at Evatril, and AI video-generation work. How can I help you today? 😊",
        },
    ]);

    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }, [messages]);

    function sendMessage(text = prompt) {
        const question = text.trim();

        if (!question) return;

        const answer = getAnswer(question);

        setMessages((previous) => [
            ...previous,
            { role: "user", content: question },
            { role: "assistant", content: answer },
        ]);

        setPrompt("");
    }

    return (
        <div className="fixed bottom-3 right-5 z-[10000] flex flex-col items-end">
            {/* Assistant label */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.25 }}
                        className="mb-2 whitespace-nowrap rounded-full border border-cyan-400/30 bg-[#07111f]/95 px-3 py-1.5 text-xs font-medium text-cyan-100 shadow-[0_0_15px_rgba(34,211,238,0.15)] backdrop-blur-md"
                    >
                        ✨ Ask My AI Assistant
                    </motion.div>
                )}
            </AnimatePresence>
            <AnimatePresence>
                {isOpen && (
                    <motion.section
                        initial={{
                            opacity: 0,
                            scale: 0.2,
                            y: 35,
                            x: 15,
                            transformOrigin: "bottom right",
                            borderRadius: "50%",
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            x: 0,
                            borderRadius: "16px",
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.2,
                            y: 35,
                            x: 15,
                            borderRadius: "50%",
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 25,
                            mass: 0.8,
                        }}
                        className="mb-1 flex h-[min(420px,65vh)] w-[min(320px,calc(100vw-40px))] flex-col overflow-hidden border border-cyan-400/40 bg-[#07111f]/95 shadow-[0_0_45px_rgba(34,211,238,0.25)] backdrop-blur-xl"
                    >
                        <div className="flex items-center gap-3 border-b border-cyan-400/20 p-4">
                            <div className="rounded-xl bg-cyan-400/10 p-2 text-cyan-300">
                                <Bot size={24} />
                            </div>

                            <div className="flex-1">
                                <h2 className="font-semibold text-white">
                                    Portfolio Assistant
                                </h2>
                                <p className="text-xs text-cyan-300">
                                    Always ready to help ✨
                                </p>
                            </div>

                        </div>


                        <div className="flex-1 space-y-3 overflow-y-auto p-4 [scrollbar-width:thin] [scrollbar-color:#22d3ee_transparent] [&::-webkit-scrollbar]:w-[3px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-cyan-400/70 hover:[&::-webkit-scrollbar-thumb]:bg-cyan-300">
                            {messages.map((message, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`max-w-[90%] whitespace-pre-wrap rounded-2xl p-3 text-sm leading-6 ${message.role === "user"
                                        ? "ml-auto rounded-br-sm bg-cyan-500/20 text-cyan-50"
                                        : "rounded-bl-sm border border-white/10 bg-white/[0.05] text-slate-200"
                                        }`}
                                >
                                    {message.content}
                                </motion.div>
                            ))}

                            <div ref={messagesEndRef} />
                        </div>

                        <div className="space-y-1 border-t border-cyan-400/20 p-3">
                            <div className="flex gap-2 overflow-x-auto overflow-y-hidden pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                                {suggestions.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => sendMessage(item)}
                                        className="shrink-0 rounded-full border border-cyan-400/20 px-3 py-2 text-xs text-cyan-100 transition hover:bg-cyan-400/10 cursor-pointer"
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>

                            <form
                                onSubmit={(event) => {
                                    event.preventDefault();
                                    sendMessage();
                                }}
                                className="flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-black/30 p-2 focus-within:border-cyan-300/60"
                            >
                                <input
                                    value={prompt}
                                    onChange={(event) => setPrompt(event.target.value)}
                                    placeholder="Ask about my portfolio..."
                                    aria-label="Your question"
                                    className="min-w-0 flex-1 bg-transparent px-2 text-sm text-white outline-none placeholder:text-slate-500"
                                />

                                <button
                                    type="submit"
                                    disabled={!prompt.trim()}
                                    aria-label="Send message"
                                    className="rounded-lg bg-cyan-400 p-2 text-slate-950 transition hover:bg-cyan-300 disabled:opacity-40"
                                >
                                    <Send size={17} />
                                </button>
                            </form>
                        </div>
                    </motion.section>
                )}
            </AnimatePresence>

            <motion.button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
                className={`group relative ml-auto flex h-[76px] w-[76px] cursor-pointer items-center justify-center rounded-full p-0 transition-shadow duration-300 ${isOpen
                    ? "border-0 bg-transparent shadow-none"
                    : "border border-cyan-300/70 bg-[#07111f] p-1 shadow-[0_0_22px_rgba(34,211,238,0.3)] hover:shadow-[0_0_38px_rgba(34,211,238,0.65)]"
                    }`}
            >
                {isOpen ? (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/60 bg-[#06101d] text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.25)]">
                        <X size={18} strokeWidth={1.8} />
                    </span>
                ) : (
                    <RobotHead />
                )}

                {/* Online indicator */}
                {!isOpen && (
                    <span className="absolute right-1 top-1 z-30 h-3 w-3 rounded-full border-2 border-[#07111f] bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
                )}
            </motion.button>

        </div>
    );
}
