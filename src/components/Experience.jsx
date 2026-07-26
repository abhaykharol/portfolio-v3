import { motion } from "framer-motion";
import {
    FiCode,
    FiDatabase,
    FiLayers,
    FiTrendingUp,
} from "react-icons/fi";

const experiences = [
    {
        year: "2025 — 2026",
        title: "Frontend Development",
        type: "Development Journey",
        icon: FiCode,
        description:
            "Built a strong foundation in modern frontend development by working with React, JavaScript, responsive layouts, reusable components, animations, and performance-focused interfaces.",
        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Tailwind CSS",
        ],
    },


    {
        year: "2026",
        title: "Project-Based Learning",
        type: "Hands-On Experience",
        icon: FiLayers,
        description:
            "Started building real-world projects to transform theoretical knowledge into practical development skills, focusing on clean UI, responsive design, component architecture, and user experience.",
        technologies: [
            "React",
            "JavaScript",
            "Git",
            "GitHub",
            "Figma",
        ],
    },
    {
        year: "2026",
        title: "MERN Stack Development",
        type: "Current Focus",
        icon: FiDatabase,
        description:
            "Expanding from frontend development into full-stack development by learning backend architecture, APIs, databases, authentication, and scalable application development.",
        technologies: [
            "Node.js",
            "Express.js",
            "MongoDB",
            "REST APIs",
        ],
    },
    {
        year: "2026 — Present",
        title: "Continuous Growth",
        type: "Mindset",
        icon: FiTrendingUp,
        description:
            "Following a continuous learning approach with a focus on improving problem-solving, writing clean and maintainable code, understanding modern development workflows, and becoming a better software developer every day.",
        technologies: [
            "Problem Solving",
            "Clean Code",
            "Learning",
            "Consistency",
        ],
    },
];

function Experience() {
    return (
        <section
            id="experience"
            className="relative overflow-hidden bg-cyber-black px-6 py-24 sm:px-10 lg:px-20"
        >
            {/* Background Glow */}
            <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-cyber-cyan/10 blur-[120px]" />
            <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyber-purple/10 blur-[130px]" />

            <div className="relative mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7 }}
                    className="mb-20 text-center"
                >
                    {/* Section Label */}

                    <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Experience
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
                        A continuous journey of learning, building, and improving as a
                        developer — turning ideas into meaningful digital experiences.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative mx-auto max-w-5xl">
                    {/* Center Timeline Line */}
                    <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyber-cyan via-cyber-purple to-transparent md:left-1/2 md:-translate-x-1/2" />

                    <div className="space-y-16">
                        {experiences.map((experience, index) => {
                            const Icon = experience.icon;
                            const isEven = index % 2 === 0;

                            return (
                                <motion.div
                                    key={experience.title}
                                    initial={{
                                        opacity: 0,
                                        x: isEven ? -50 : 50,
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        x: 0,
                                    }}
                                    viewport={{
                                        once: true,
                                        amount: 0.2,
                                    }}
                                    transition={{
                                        duration: 0.7,
                                        delay: index * 0.1,
                                    }}
                                    className="relative md:grid md:grid-cols-2 md:gap-16"
                                >
                                    {/* Timeline Dot */}
                                    <div className="absolute left-4 top-8 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-cyber-cyan/50 bg-cyber-black shadow-[0_0_20px_rgba(34,211,238,0.25)] md:left-1/2">
                                        <div className="h-2.5 w-2.5 rounded-full bg-cyber-cyan shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
                                    </div>

                                    {/* Content */}
                                    <div
                                        className={`pl-12 md:pl-0 ${isEven
                                            ? "md:col-start-1 md:text-right"
                                            : "md:col-start-2 md:text-left"
                                            }`}
                                    >
                                        {/* Year */}
                                        <p className="mb-3 font-mono text-sm font-medium tracking-widest text-cyber-cyan">
                                            {experience.year}
                                        </p>

                                        {/* Experience Card */}
                                        <div
                                            className={`group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-all duration-500 hover:border-cyber-cyan/30 hover:bg-white/[0.05] hover:shadow-[0_0_40px_rgba(34,211,238,0.08)] sm:p-8 ${isEven ? "md:text-left" : ""
                                                }`}
                                        >
                                            {/* Card Glow */}
                                            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-cyber-cyan/[0.04] via-transparent to-cyber-purple/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                            <div className="relative">
                                                {/* Icon + Type */}
                                                <div className="mb-5 flex items-center justify-between">
                                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyber-cyan/20 bg-cyber-cyan/5 text-xl text-cyber-cyan transition-transform duration-500 group-hover:scale-110">
                                                        <Icon />
                                                    </div>

                                                    <span className="rounded-full border border-cyber-purple/20 bg-cyber-purple/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cyber-purple">
                                                        {experience.type}
                                                    </span>
                                                </div>

                                                {/* Title */}
                                                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                                                    {experience.title}
                                                </h3>

                                                {/* Description */}
                                                <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
                                                    {experience.description}
                                                </p>

                                                {/* Technologies */}
                                                <div className="mt-6 flex flex-wrap gap-2">
                                                    {experience.technologies.map((technology) => (
                                                        <span
                                                            key={technology}
                                                            className="rounded-lg border border-white/10 bg-black/20 px-3 py-1.5 font-mono text-xs text-gray-400 transition-colors duration-300 hover:border-cyber-cyan/30 hover:text-cyber-cyan"
                                                        >
                                                            {technology}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom Statement */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mt-24 max-w-3xl text-center"
                >
                    <div className="rounded-2xl border border-cyber-cyan/10 bg-white/[0.02] p-8 backdrop-blur-sm sm:p-10">
                        <p className="font-mono text-sm leading-7 text-gray-400 sm:text-base">
                            <span className="text-cyber-cyan">&gt;</span>{" "}
                            The journey is still in progress.
                            <br />
                            <span className="text-cyber-purple">
                                Always learning. Always building. Always improving.
                            </span>
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default Experience;