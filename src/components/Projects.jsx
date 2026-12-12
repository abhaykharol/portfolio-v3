import { motion } from "framer-motion";
import {
    FiArrowUpRight,
    FiExternalLink,
    FiGithub,
    FiLayers,
} from "react-icons/fi";

const Projects = () => {
    const projects = [
        {
            number: "01",
            title: "Blinkit Grocery Clone",
            category: "Frontend Development",
            description:
                "A modern grocery shopping interface inspired by quick-commerce platforms, focused on responsive layouts, product browsing, reusable components, and a smooth shopping experience.",
            technologies: [
                "React",
                "JavaScript",
                "Tailwind CSS",
                "Swiper",
            ],
            accent: "cyan",
            github: null,
            live: null,
        },
        {
            number: "02",
            title: "Food Ordering App",
            category: "Frontend Application",
            description:
                "A responsive restaurant and food ordering experience with menu browsing, reusable product cards, cart interactions, and a clean user-focused interface.",
            technologies: [
                "React",
                "JavaScript",
                "Tailwind CSS",
                "React Icons",
            ],
            accent: "purple",
            github: null,
            live: null,
        },
        {
            number: "03",
            title: "Weather Application",
            category: "API Integration",
            description:
                "A weather application that uses real-time API data to display current weather information through a clean and responsive interface.",
            technologies: [
                "JavaScript",
                "API",
                "HTML",
                "CSS",
            ],
            accent: "cyan",
            github: null,
            live: null,
        },
        {
            number: "04",
            title: "Task Management App",
            category: "JavaScript Application",
            description:
                "A practical task management application with CRUD functionality and LocalStorage support, designed to manage daily tasks with a simple and intuitive workflow.",
            technologies: [
                "JavaScript",
                "HTML",
                "CSS",
                "LocalStorage",
            ],
            accent: "purple",
            github: null,
            live: null,
        },
        {
            number: "05",
            title: "Interactive Quiz App",
            category: "JavaScript Application",
            description:
                "An interactive quiz application featuring dynamic questions, answer selection, score tracking, and a simple user-friendly interface.",
            technologies: [
                "JavaScript",
                "HTML",
                "CSS",
            ],
            accent: "cyan",
            github: null,
            live: null,
        },
        {
            number: "06",
            title: "JavaScript Calculator",
            category: "Frontend Project",
            description:
                "A clean calculator interface built to practice JavaScript logic, event handling, user input, and dynamic calculations.",
            technologies: [
                "JavaScript",
                "HTML",
                "CSS",
            ],
            accent: "purple",
            github: null,
            live: null,
        },
    ];

    return (
        <section
            id="projects"
            className="relative overflow-hidden bg-cyber-black px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32"
        >
            {/* Background Glow */}
            <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-cyber-cyan/5 blur-[130px]" />

            <div className="pointer-events-none absolute -right-40 bottom-40 h-96 w-96 rounded-full bg-cyber-purple/5 blur-[130px]" />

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
                            03
                        </span>

                        <div className="h-px w-12 bg-cyber-cyan/40" />

                        <span className="text-xs uppercase tracking-[0.3em] text-gray-500">
                            Selected Work
                        </span>
                    </div>

                    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <h2 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                            Things I've{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                                built.
                            </span>
                        </h2>

                        <p className="max-w-md text-sm leading-7 text-gray-500 sm:text-base">
                            A selection of projects where I explored frontend development,
                            APIs, JavaScript logic, and modern user interfaces.
                        </p>
                    </div>
                </motion.div>

                {/* Projects */}
                <div className="space-y-8">
                    {projects.map((project, index) => (
                        <motion.article
                            key={project.number}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                                duration: 0.7,
                                delay: index * 0.05,
                            }}
                            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] transition-all duration-500 hover:border-white/20 hover:bg-white/[0.035]"
                        >
                            {/* Hover Glow */}
                            <div
                                className={`pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full blur-[100px] transition-opacity duration-500 ${project.accent === "cyan"
                                        ? "bg-cyan-400/10 group-hover:bg-cyan-400/20"
                                        : "bg-purple-500/10 group-hover:bg-purple-500/20"
                                    }`}
                            />

                            <div className="relative grid gap-8 p-7 sm:p-9 lg:grid-cols-[100px_1fr_220px] lg:items-center lg:p-10">
                                {/* Project Number */}
                                <div className="hidden lg:block">
                                    <span
                                        className={`font-mono text-sm ${project.accent === "cyan"
                                                ? "text-cyan-400"
                                                : "text-purple-400"
                                            }`}
                                    >
                                        {project.number}
                                    </span>

                                    <div className="mt-4 h-px w-10 bg-white/10" />
                                </div>

                                {/* Main Content */}
                                <div>
                                    <div className="mb-4 flex items-center gap-3">
                                        <FiLayers
                                            className={
                                                project.accent === "cyan"
                                                    ? "text-cyan-400"
                                                    : "text-purple-400"
                                            }
                                        />

                                        <span className="text-xs uppercase tracking-[0.2em] text-gray-600">
                                            {project.category}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-semibold transition-colors duration-300 group-hover:text-cyan-300 sm:text-3xl">
                                        {project.title}
                                    </h3>

                                    <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-500 sm:text-base">
                                        {project.description}
                                    </p>

                                    {/* Technologies */}
                                    <div className="mt-6 flex flex-wrap gap-2">
                                        {project.technologies.map((technology) => (
                                            <span
                                                key={technology}
                                                className="rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-gray-400 transition-colors duration-300 group-hover:border-white/15"
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Actions */}
                                {(project.live || project.github) && (
                                    <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">
                                        {project.live && (
                                            <a
                                                href={project.live}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="group/button inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/5 hover:text-cyan-300"
                                            >
                                                Live Demo
                                                <FiExternalLink className="transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5" />
                                            </a>
                                        )}

                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="group/button inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-purple-400/30 hover:bg-purple-400/5 hover:text-purple-300"
                                            >
                                                GitHub
                                                <FiGithub className="transition-transform duration-300 group-hover/button:scale-110" />
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Bottom Accent Line */}
                            <div
                                className={`h-px w-0 transition-all duration-700 group-hover:w-full ${project.accent === "cyan"
                                        ? "bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                                        : "bg-gradient-to-r from-transparent via-purple-500 to-transparent"
                                    }`}
                            />
                        </motion.article>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center"
                >
                    <div>
                        <p className="text-sm text-gray-500">
                            More projects are constantly in progress.
                        </p>

                        <p className="mt-2 text-xs text-gray-700">
                            Building. Learning. Improving.
                        </p>
                    </div>

                    <a
                        href="https://github.com/abhaykharol"
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-3 text-sm font-medium text-gray-400 transition-colors hover:text-cyan-300"
                    >
                        Explore GitHub
                        <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
