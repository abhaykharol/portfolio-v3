import { motion } from "framer-motion";
import {
    FiMail,
    FiGithub,
    FiLinkedin,
    FiArrowUpRight,
    FiSend,
} from "react-icons/fi";

const Contact = () => {
    const email = "abhaykharol@gmail.com";
    const contactLinks = [
        {
            icon: <FiMail />,
            label: "Email",
            value: "Let's talk",
            href: `mailto:${email}`,
        },
        {
            icon: <FiGithub />,
            label: "GitHub",
            value: "View my code",
            href: "https://github.com/abhaykharol",
        },
        {
            icon: <FiLinkedin />,
            label: "LinkedIn",
            value: "Let's connect",
            href: "https://www.linkedin.com/in/abhay-kharol-541970327/",
        },
    ];

    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-cyber-black px-6 py-24 sm:px-10 lg:px-20"
        >
            {/* Background Glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyber-purple/10 blur-[140px]" />

            <div className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-cyber-cyan/5 blur-[120px]" />

            <div className="pointer-events-none absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-cyber-purple/10 blur-[120px]" />

            <div className="relative mx-auto max-w-6xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="mb-16 text-center"
                >
                    <p className="mb-4 font-mono text-sm uppercase tracking-[0.3em] text-cyber-cyan">
                        Get In Touch
                    </p>

                    <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                        Let's Build Something{" "}
                        <span className="bg-gradient-to-r from-cyber-cyan to-cyber-purple bg-clip-text text-transparent">
                            Great
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
                        I'm always open to discussing new projects, creative ideas, or
                        opportunities to build something meaningful together.
                    </p>
                </motion.div>

                {/* Main Contact Card */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-10 lg:p-14"
                >
                    {/* Card Glow */}
                    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyber-cyan/10 blur-[100px]" />

                    <div className="relative grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                        {/* Left Content */}
                        <div>
                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyber-cyan/20 bg-cyber-cyan/10 text-2xl text-cyber-cyan">
                                <FiSend />
                            </div>

                            <h3 className="text-3xl font-bold text-white sm:text-4xl">
                                Have a project in mind?
                            </h3>

                            <p className="mt-5 max-w-xl text-base leading-7 text-gray-400">
                                Whether you're looking for a frontend developer, a MERN stack
                                developer, or someone who cares about building polished digital
                                experiences, I'd love to hear from you.
                            </p>

                            {/* CTA */}
                            <motion.a
                                href={`mailto:${email}`}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-purple px-7 py-3.5 font-semibold text-black transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,255,0.25)]"
                            >
                                Start a Conversation

                                <FiArrowUpRight className="text-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                            </motion.a>
                        </div>

                        {/* Right Contact Links */}
                        <div className="space-y-4">
                            {contactLinks.map((item, index) => (
                                <motion.a
                                    key={item.label}
                                    href={item.href}
                                    target={item.label !== "Email" ? "_blank" : undefined}
                                    rel={item.label !== "Email" ? "noreferrer" : undefined}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.5,
                                        delay: 0.2 + index * 0.1,
                                    }}
                                    whileHover={{ x: 6 }}
                                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-5 transition-all duration-300 hover:border-cyber-cyan/30 hover:bg-white/[0.05]"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-xl text-cyber-cyan transition-colors duration-300 group-hover:bg-cyber-cyan/10">
                                            {item.icon}
                                        </div>

                                        <div>
                                            <p className="text-xs uppercase tracking-wider text-gray-500">
                                                {item.label}
                                            </p>

                                            <p className="mt-1 text-sm font-medium text-gray-200">
                                                {item.value}
                                            </p>
                                        </div>
                                    </div>

                                    <FiArrowUpRight className="text-xl text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyber-cyan" />
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Bottom Availability */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-10 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left"
                >
                    <div className="flex items-center gap-3">
                        <span className="relative flex h-3 w-3">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-cyan opacity-75" />
                            <span className="relative inline-flex h-3 w-3 rounded-full bg-cyber-cyan" />
                        </span>

                        <p className="text-sm text-gray-400">
                            Open to new opportunities
                        </p>
                    </div>

                    <p className="font-mono text-xs text-gray-600">
                        © {new Date().getFullYear()} Abhay. Built with React.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
