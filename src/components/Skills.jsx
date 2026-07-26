import { motion } from "framer-motion";
import {
    FiCode,
    FiDatabase,
    FiGitBranch,
    FiLayers,
    FiMonitor,
    FiServer,
    FiTool,
    FiZap,
} from "react-icons/fi";

const Skills = () => {
    const skillCategories = [
        {
            title: "Frontend Development",
            icon: <FiMonitor />,
            description:
                "Building responsive, accessible, and interactive user interfaces with modern frontend technologies.",
            skills: [
                "HTML5",
                "CSS3",
                "JavaScript",
                "React.js",
                "Tailwind CSS",
                "Framer Motion",
            ],
        },
        {
            title: "Backend & Database",
            icon: <FiServer />,
            description:
                "Developing scalable backend systems, APIs, and database-driven applications with the MERN ecosystem.",
            skills: [
                "Node.js",
                "Express.js",
                "MongoDB",
                "REST APIs",
                "CRUD Operations",
                "Authentication",
            ],
        },
        {
            title: "Tools & Workflow",
            icon: <FiTool />,
            description:
                "Using modern development tools and workflows to build, manage, test, and deploy projects efficiently.",
            skills: [
                "Git",
                "GitHub",
                "VS Code",
                "Figma",
                "npm",
                "Vercel",
            ],
        },
    ];

    const technologies = [
        {
            name: "JavaScript",
            icon: <FiCode />,
            level: "Core",
        },
        {
            name: "React",
            icon: <FiLayers />,
            level: "Frontend",
        },
        {
            name: "Node.js",
            icon: <FiServer />,
            level: "Backend",
        },
        {
            name: "MongoDB",
            icon: <FiDatabase />,
            level: "Database",
        },
        {
            name: "Git",
            icon: <FiGitBranch />,
            level: "Version Control",
        },
        {
            name: "Performance",
            icon: <FiZap />,
            level: "Optimization",
        },
    ];

    return (
        <section
            id="skills"
            className="relative overflow-hidden bg-cyber-black px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32"
        >
            {/* Background Glow */}
            <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyber-purple/5 blur-[130px]" />

            <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cyber-cyan/5 blur-[130px]" />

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
                            02
                        </span>

                        <div className="h-px w-12 bg-cyber-cyan/40" />

                        <span className="text-xs uppercase tracking-[0.3em] text-gray-500">
                            Skills & Technologies
                        </span>
                    </div>

                    <h2 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                        Tools I use to turn{" "}
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                            ideas into reality.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-gray-500 sm:text-lg">
                        I combine modern frontend technologies with the MERN stack to
                        build responsive, scalable, and user-focused web applications.
                    </p>
                </motion.div>

                {/* Skill Categories */}
                <div className="grid gap-6 lg:grid-cols-3">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.7,
                                delay: index * 0.15,
                            }}
                            whileHover={{ y: -8 }}
                            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-500 hover:border-cyan-400/20 hover:bg-white/[0.04]"
                        >
                            {/* Card Glow */}
                            <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-400/5 blur-[70px] transition-all duration-500 group-hover:bg-cyan-400/10" />

                            {/* Icon */}
                            <div className="relative mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/5 text-2xl text-cyan-400 transition-all duration-300 group-hover:border-cyan-400/40 group-hover:shadow-[0_0_30px_rgba(0,245,255,0.12)]">
                                {category.icon}
                            </div>

                            {/* Title */}
                            <h3 className="relative text-xl font-semibold">
                                {category.title}
                            </h3>

                            {/* Description */}
                            <p className="relative mt-4 text-sm leading-7 text-gray-500">
                                {category.description}
                            </p>

                            {/* Skills */}
                            <div className="relative mt-7 flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-gray-400 transition-colors duration-300 hover:border-cyan-400/30 hover:text-cyan-300"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Technology Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8 }}
                    className="mt-24"
                >
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyber-cyan">
                                Current Toolkit
                            </p>

                            <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">
                                Technologies I work with
                            </h3>
                        </div>

                        <FiZap className="hidden text-2xl text-cyber-purple sm:block" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                        {technologies.map((technology, index) => (
                            <motion.div
                                key={technology.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.08,
                                }}
                                whileHover={{ y: -5 }}
                                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-center transition-all duration-300 hover:border-purple-400/30 hover:bg-purple-400/[0.03]"
                            >
                                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/30 text-xl text-purple-400 transition-all duration-300 group-hover:border-purple-400/30 group-hover:text-cyan-400">
                                    {technology.icon}
                                </div>

                                <h4 className="mt-4 text-sm font-semibold">
                                    {technology.name}
                                </h4>

                                <p className="mt-1 text-[10px] uppercase tracking-wider text-gray-600">
                                    {technology.level}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Bottom Statement */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mt-20 border-t border-white/10 pt-8"
                >
                    <p className="max-w-3xl text-sm leading-7 text-gray-600">
                        <span className="text-cyan-400">01</span>{" "}
                        Technologies are tools.{" "}
                        <span className="text-gray-400">
                            Problem-solving, curiosity, and continuous learning are what
                            drive the way I use them.
                        </span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;