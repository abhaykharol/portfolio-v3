import { motion } from "framer-motion";
import {
    FiArrowRight,
    FiDownload,
    FiGithub,
    FiLinkedin,
} from "react-icons/fi";

const Hero = () => {
    return (
        <section
            id="home"
            className="relative min-h-screen overflow-hidden bg-cyber-black text-white">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,245,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,245,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px]" />

            {/* Cyan Glow */}
            <motion.div
                className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyber-cyan/10 blur-[120px]"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Purple Glow */}
            <motion.div
                className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyber-purple/10 blur-[120px]"
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.4, 0.2, 0.4],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Main Content */}
            <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-24 sm:px-10 lg:px-16">
                <div className="grid w-full items-center gap-16 lg:grid-cols-2">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        {/* Status */}
                        <motion.div
                            className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
                            </span>

                            <span className="text-sm font-medium tracking-wide text-cyan-300">
                                Available for opportunities
                            </span>
                        </motion.div>

                        {/* Main Heading */}
                        <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                            Hi, I'm{" "}
                            <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
                                Abhay.
                            </span>
                            <br />
                            I build{" "}
                            <span className="text-gray-200">
                                digital experiences.
                            </span>
                        </h1>

                        {/* Description */}
                        <motion.p
                            className="mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                        >
                            I'm a{" "}
                            <span className="font-medium text-cyan-300">
                                Frontend & MERN Developer
                            </span>{" "}
                            focused on building modern, scalable, and high-performance web
                            applications with clean code and thoughtful user experiences.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            className="mt-10 flex flex-wrap gap-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 }}
                        >
                            <a
                                href="#projects"
                                className="group inline-flex items-center gap-3 rounded-full bg-cyan-400 px-7 py-3.5 font-semibold text-black transition-all duration-300 hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(0,245,255,0.35)]"
                            >
                                View My Work
                                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                            </a>

                            <a
                                href="/resume.docx"
                                download
                                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/5"
                            >
                                Download Resume
                                <FiDownload />
                            </a>
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            className="mt-10 flex items-center gap-5"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                        >
                            <span className="text-sm text-gray-500">
                                Find me on
                            </span>

                            <a
                                href="https://github.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub"
                                className="text-gray-400 transition-colors hover:text-cyan-400"
                            >
                                <FiGithub size={21} />
                            </a>

                            <a
                                href="https://linkedin.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className="text-gray-400 transition-colors hover:text-cyan-400"
                            >
                                <FiLinkedin size={21} />
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Right Visual */}
                    <motion.div
                        className="relative hidden h-[500px] lg:block"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
                    >
                        {/* Outer Ring */}
                        <motion.div
                            className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/10"
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 25,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        />

                        {/* Inner Ring */}
                        <motion.div
                            className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-500/20"
                            animate={{ rotate: -360 }}
                            transition={{
                                duration: 18,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        />

                        {/* Center Card */}
                        <motion.div
                            className="absolute left-1/2 top-1/2 w-72 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-white/[0.03] p-8 shadow-[0_0_60px_rgba(0,245,255,0.08)] backdrop-blur-xl"
                            animate={{ y: [-8, 8, -8] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <div className="mb-6 flex items-center justify-between">
                                <span className="font-mono text-xs text-cyan-400">
                                    developer.js
                                </span>

                                <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                            </div>

                            <div className="space-y-3 font-mono text-sm">
                                <p className="text-purple-400">
                                    const <span className="text-white">developer</span> = {"{"}
                                </p>

                                <p className="pl-5 text-gray-400">
                                    name:{" "}
                                    <span className="text-cyan-300">
                                        "Abhay"
                                    </span>
                                    ,
                                </p>

                                <p className="pl-5 text-gray-400">
                                    role:{" "}
                                    <span className="text-cyan-300">
                                        "MERN Developer"
                                    </span>
                                    ,
                                </p>

                                <p className="pl-5 text-gray-400">
                                    passion:{" "}
                                    <span className="text-cyan-300">
                                        "Building"
                                    </span>
                                    ,
                                </p>

                                <p className="pl-5 text-gray-400">
                                    status:{" "}
                                    <span className="text-green-400">
                                        "Learning & Growing"
                                    </span>
                                </p>

                                <p className="text-purple-400">{"}"}</p>
                            </div>

                            <div className="mt-7 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

                            <p className="mt-5 text-center text-xs tracking-widest text-gray-500">
                                TURNING IDEAS INTO EXPERIENCES
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 8, 0] }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                <div className="flex flex-col items-center gap-2 text-gray-600">
                    <span className="text-[10px] uppercase tracking-[0.3em]">
                        Scroll
                    </span>

                    <div className="h-10 w-px bg-gradient-to-b from-cyan-400/50 to-transparent" />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;