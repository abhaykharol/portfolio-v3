import { motion } from "framer-motion";
import {
    FiArrowDown,
    FiArrowRight,
    FiDownload,
    FiGithub,
    FiLinkedin,
} from "react-icons/fi";

const Hero = () => {
    return (
        <section
            id="home"
            className="relative isolate overflow-hidden bg-[#f7f9fc] text-slate-950"
        >
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_35%,rgba(96,165,250,0.17),transparent_38%),linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:auto,64px_64px,64px_64px]" />
            <div className="pointer-events-none absolute -right-32 top-20 -z-10 h-96 w-96 rounded-full bg-blue-300/20 blur-[110px]" />

            <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-6 pb-24 pt-32 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-16 lg:py-28">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="relative z-10"
                >
                    <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm shadow-slate-200/60">
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                        Frontend &amp; MERN Developer
                    </div>

                    <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                        I build thoughtful{" "}
                        <span className="bg-gradient-to-r from-blue-700 via-indigo-600 to-sky-500 bg-clip-text text-transparent">
                            digital experiences.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                        I’m Abhay, a developer focused on clean interfaces, responsive design,
                        and useful web applications. I work with React and JavaScript while
                        building my skills across the MERN stack.
                    </p>

                    <div className="mt-9 flex flex-wrap items-center gap-3">
                        <a
                            href="#projects"
                            className="group inline-flex min-h-12 items-center gap-3 rounded-xl bg-slate-950 px-6 py-3 font-semibold text-white shadow-lg shadow-slate-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-blue-700/20"
                        >
                            Explore my work
                            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                        <a
                            href="/resume.docx"
                            download
                            className="inline-flex min-h-12 items-center gap-2.5 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-white"
                        >
                            Resume
                            <FiDownload />
                        </a>
                    </div>

                    <div className="mt-9 flex items-center gap-4 text-sm text-slate-500">
                        <span className="font-medium">Connect</span>
                        <span aria-hidden="true" className="h-px w-8 bg-slate-300" />
                        <a
                            href="https://github.com/abhaykharol"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className="rounded-md p-2 text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
                        >
                            <FiGithub size={20} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/abhay-kharol-541970327/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className="rounded-md p-2 text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
                        >
                            <FiLinkedin size={20} />
                        </a>
                    </div>

                    <div className="mt-12 flex flex-wrap gap-2.5">
                        {["React", "JavaScript", "Tailwind CSS", "Node.js"].map((item) => (
                            <span
                                key={item}
                                className="rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-slate-600"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
                    className="relative mx-auto w-full max-w-xl"
                >
                    <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-300/35 via-indigo-200/20 to-sky-300/35 blur-2xl" />
                    <div className="relative overflow-hidden rounded-[1.6rem] border border-white/80 bg-white shadow-[0_30px_90px_-35px_rgba(37,65,111,0.35)] ring-1 ring-slate-900/5">
                        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7">
                            <div className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                            </div>
                            <span className="font-mono text-[11px] tracking-wide text-slate-400">
                                ABHAY.DEV / PROFILE
                            </span>
                            <span className="h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
                        </div>

                        <div className="p-5 sm:p-8">
                            <div className="rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-6 text-white sm:p-8">
                                <p className="text-xs font-medium uppercase tracking-[0.22em] text-blue-200/80">
                                    Thoughtful by design
                                </p>
                                <div className="mt-9 grid grid-cols-[1fr_auto] items-end gap-4">
                                    <div>
                                        <p className="text-sm text-slate-300">Turning ideas into</p>
                                        <p className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                                            useful products.
                                        </p>
                                    </div>
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl font-semibold text-blue-200 backdrop-blur">
                                        A<span className="text-sky-400">.</span>
                                    </div>
                                </div>
                                <div className="mt-8 h-px bg-gradient-to-r from-blue-300/70 via-white/20 to-transparent" />
                                <div className="mt-4 flex items-center justify-between text-xs text-slate-300">
                                    <span>Interface</span>
                                    <span>Code</span>
                                    <span>Experience</span>
                                </div>
                            </div>

                            <div className="mt-5 grid grid-cols-2 gap-3">
                                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                        Focus
                                    </p>
                                    <p className="mt-2 text-sm font-semibold text-slate-800">
                                        Frontend development
                                    </p>
                                </div>
                                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                        Approach
                                    </p>
                                    <p className="mt-2 text-sm font-semibold text-slate-800">
                                        Build · learn · improve
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl shadow-slate-900/10 sm:flex"
                    >
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                            <FiArrowRight />
                        </span>
                        <span>
                            <span className="block text-xs text-slate-400">Currently</span>
                            <span className="block text-sm font-semibold text-slate-800">
                                Growing with the MERN stack
                            </span>
                        </span>
                    </motion.div>
                </motion.div>
            </div>

            <a
                href="#about"
                className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-blue-700 lg:flex"
            >
                Scroll to explore <FiArrowDown />
            </a>
        </section>
    );
};

export default Hero;
