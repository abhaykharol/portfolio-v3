import { motion } from "framer-motion";
import {
    FiGithub,
    FiLinkedin,
    FiArrowUp,
    FiHeart,
} from "react-icons/fi";

const Footer = () => {
    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Experience", href: "#experience" },
        { name: "Contact", href: "#contact" },
    ];

    const socialLinks = [
        {
            icon: <FiGithub />,
            href: "https://github.com/abhaykharol",
            label: "GitHub",
        },
        {
            icon: <FiLinkedin />,
            href: "https://www.linkedin.com/in/abhay-kharol-541970327/",
            label: "LinkedIn",
        },
    ];

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className="relative overflow-hidden border-t border-white/10 bg-cyber-black px-6 pb-8 pt-16 sm:px-10 lg:px-20">
            {/* Background Glow */}
            <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-cyber-purple/10 blur-[120px]" />

            <div className="relative mx-auto max-w-6xl">
                {/* Main Footer Content */}
                <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.7fr]">
                    {/* Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <a
                            href="#home"
                            className="inline-block text-2xl font-bold tracking-tight text-white"
                        >
                            Abhay<span className="text-cyber-cyan">.</span>
                        </a>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-gray-500">
                            Frontend & MERN Developer focused on building modern,
                            high-performance, and meaningful digital experiences.
                        </p>

                        {/* Social Links */}
                        <div className="mt-6 flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={social.label}
                                    whileHover={{ y: -4 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:border-cyber-cyan/40 hover:bg-cyber-cyan/10 hover:text-cyber-cyan"
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Navigation */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                            Navigation
                        </h3>

                        <ul className="mt-6 space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="group inline-flex items-center text-sm text-gray-500 transition-colors duration-300 hover:text-cyber-cyan"
                                    >
                                        <span className="mr-2 h-px w-0 bg-cyber-cyan transition-all duration-300 group-hover:w-4" />
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Back To Top */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col items-start lg:items-end"
                    >
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                            Back to top
                        </p>

                        <motion.button
                            onClick={scrollToTop}
                            whileHover={{ y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="Back to top"
                            className="mt-5 flex h-12 w-12 items-center justify-center rounded-full border border-cyber-cyan/20 bg-cyber-cyan/5 text-xl text-cyber-cyan transition-all duration-300 hover:border-cyber-cyan/50 hover:bg-cyber-cyan/10 hover:shadow-[0_0_25px_rgba(0,255,255,0.15)]"
                        >
                            <FiArrowUp />
                        </motion.button>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-col items-center justify-between gap-4 pt-8 text-center sm:flex-row sm:text-left"
                >
                    <p className="text-xs text-gray-600">
                        © {new Date().getFullYear()} Abhay. All rights reserved.
                    </p>

                    <p className="flex items-center gap-1.5 text-xs text-gray-600">
                        Built with
                        <FiHeart className="text-cyber-cyan" />
                        using React
                    </p>

                    <p className="font-mono text-[10px] uppercase tracking-widest text-gray-700">
                        Designed & Developed by Abhay
                    </p>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;