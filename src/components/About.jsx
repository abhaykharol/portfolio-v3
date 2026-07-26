import { motion } from "framer-motion";
import {
    FiCode,
    FiLayers,
    FiZap,
    FiArrowDown,
} from "react-icons/fi";

const About = () => {
    const highlights = [
        {
            icon: <FiCode />,
            title: "Clean Code",
            description:
                "I focus on writing clean, maintainable, and scalable code that is easy to understand and improve.",
        },
        {
            icon: <FiLayers />,
            title: "Modern Stack",
            description:
                "I work with modern frontend technologies and the MERN stack to build practical web applications.",
        },
        {
            icon: <FiZap />,
            title: "Performance",
            description:
                "I care about responsive interfaces, smooth interactions, and creating fast experiences for users.",
        },
    ];

    return (
        <section
            id="about"
            className="relative overflow-hidden bg-cyber-black px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32"
        >
            {/* Background Glow */}
            <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-cyber-cyan/5 blur-[130px]" />

            <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cyber-purple/5 blur-[130px]" />

            <div className="relative z-10 mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="mb-16"
                >
                    <div className="mb-5 flex items-center gap-4">
                        <span className="font-mono text-sm text-cyber-cyan">
                            01
                        </span>

                        <div className="h-px w-12 bg-cyber-cyan/40" />

                        <span className="text-xs uppercase tracking-[0.3em] text-gray-500">
                            About Me
                        </span>
                    </div>

                    <h2 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                        Building with{" "}
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                            purpose.
                        </span>
                    </h2>
                </motion.div>

                {/* Main About Content */}
                <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    {/* Story */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="text-xl leading-relaxed text-gray-300 sm:text-2xl">
                            I'm a{" "}
                            <span className="text-cyan-300">
                                Frontend & MERN Developer
                            </span>{" "}
                            who enjoys turning ideas into modern digital experiences.
                        </p>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-gray-500">
                            My journey in web development started with a curiosity about
                            how websites work and gradually evolved into a passion for
                            building interactive, responsive, and user-focused applications.
                            I enjoy understanding how things work under the hood while also
                            paying attention to the details that make an interface feel
                            polished.
                        </p>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-gray-500">
                            I'm continuously improving my skills across the frontend and
                            backend ecosystem, with a focus on JavaScript, React, Node.js,
                            Express, and MongoDB. My goal is to become a developer who can
                            take an idea from concept to a complete, production-ready
                            application.
                        </p>

                        {/* Scroll Cue */}
                        <motion.div
                            className="mt-10 flex items-center gap-4 text-gray-600"
                            animate={{ y: [0, 5, 0] }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <FiArrowDown className="text-cyber-cyan" />

                            <span className="text-xs uppercase tracking-[0.25em]">
                                Keep exploring
                            </span>
                        </motion.div>
                    </motion.div>

                    {/* Developer Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        className="relative"
                    >
                        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-400/20 to-purple-500/20 opacity-50 blur-xl" />

                        <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl sm:p-9">
                            {/* Card Header */}
                            <div className="mb-8 flex items-center justify-between">
                                <div>
                                    <p className="font-mono text-xs text-cyber-cyan">
                                        developer.profile
                                    </p>

                                    <h3 className="mt-2 text-xl font-semibold">
                                        A little about my approach
                                    </h3>
                                </div>

                                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/5">
                                    <FiCode className="text-cyan-400" />
                                </div>
                            </div>

                            {/* Code Style Info */}
                            <div className="rounded-2xl border border-white/5 bg-black/30 p-5 font-mono text-sm">
                                <p className="text-purple-400">
                                    const <span className="text-white">mindset</span> = {"{"}
                                </p>

                                <div className="mt-3 space-y-3 pl-5">
                                    <p className="text-gray-500">
                                        curiosity:{" "}
                                        <span className="text-cyan-300">
                                            true
                                        </span>
                                    </p>

                                    <p className="text-gray-500">
                                        learning:{" "}
                                        <span className="text-cyan-300">
                                            "continuous"
                                        </span>
                                    </p>

                                    <p className="text-gray-500">
                                        quality:{" "}
                                        <span className="text-cyan-300">
                                            "high"
                                        </span>
                                    </p>

                                    <p className="text-gray-500">
                                        problemSolving:{" "}
                                        <span className="text-cyan-300">
                                            true
                                        </span>
                                    </p>
                                </div>

                                <p className="mt-3 text-purple-400">
                                    {"}"}
                                </p>
                            </div>

                            {/* Mini Stats */}
                            <div className="mt-6 grid grid-cols-2 gap-4">
                                <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4">
                                    <p className="text-2xl font-bold text-cyan-400">
                                        MERN
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Full-stack direction
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4">
                                    <p className="text-2xl font-bold text-purple-400">
                                        UI/UX
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500">
                                        User-focused design
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Highlights */}
                <div className="mt-24 grid gap-5 md:grid-cols-3">
                    {highlights.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.15,
                            }}
                            whileHover={{ y: -6 }}
                            className="group rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-colors duration-300 hover:border-cyan-400/20 hover:bg-cyan-400/[0.02]"
                        >
                            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/5 text-xl text-cyan-400 transition-all duration-300 group-hover:border-cyan-400/40 group-hover:shadow-[0_0_25px_rgba(0,245,255,0.12)]">
                                {item.icon}
                            </div>

                            <h3 className="text-lg font-semibold">
                                {item.title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-500">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;