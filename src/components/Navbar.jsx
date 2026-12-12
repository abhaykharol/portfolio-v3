import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Experience", href: "#experience" },
        { name: "Contact", href: "#contact" },
    ];

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = () => setIsOpen(false);

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={
                scrolled
                    ? "fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#080d18]/90 text-white shadow-lg shadow-black/5 backdrop-blur-xl transition-all duration-500"
                    : "fixed left-0 top-0 z-50 w-full border-b border-slate-200/70 bg-white/85 text-slate-900 shadow-sm shadow-slate-900/5 backdrop-blur-xl transition-all duration-500"
            }
        >
            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
                <a
                    href="#home"
                    onClick={handleNavClick}
                    className="group relative text-2xl font-bold tracking-tight"
                >
                    Abhay
                    <span className={scrolled ? "text-sky-400" : "text-blue-700"}>.</span>
                    <span
                        className={
                            scrolled
                                ? "absolute -bottom-1 left-0 h-0.5 w-0 bg-sky-400 transition-all duration-300 group-hover:w-full"
                                : "absolute -bottom-1 left-0 h-0.5 w-0 bg-blue-700 transition-all duration-300 group-hover:w-full"
                        }
                    />
                </a>

                <div className="hidden items-center gap-8 lg:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={
                                scrolled
                                    ? "group relative py-2 text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-white"
                                    : "group relative py-2 text-sm font-medium text-slate-600 transition-colors duration-300 hover:text-slate-950"
                            }
                        >
                            {link.name}
                            <span
                                className={
                                    scrolled
                                        ? "absolute bottom-0 left-0 h-px w-0 bg-sky-400 transition-all duration-300 group-hover:w-full"
                                        : "absolute bottom-0 left-0 h-px w-0 bg-blue-700 transition-all duration-300 group-hover:w-full"
                                }
                            />
                        </a>
                    ))}
                </div>

                <div className="hidden lg:block">
                    <motion.a
                        href="#contact"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        className="group flex items-center gap-2 rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-600"
                    >
                        Let’s talk
                        <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </motion.a>
                </div>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={
                        scrolled
                            ? "flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-xl text-white transition-colors duration-300 hover:border-sky-400/50 hover:text-sky-300 lg:hidden"
                            : "flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-xl text-slate-700 transition-colors duration-300 hover:border-blue-300 hover:text-blue-700 lg:hidden"
                    }
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className={
                            scrolled
                                ? "border-t border-white/10 bg-[#080d18]/95 backdrop-blur-xl lg:hidden"
                                : "border-t border-slate-200 bg-white/95 backdrop-blur-xl lg:hidden"
                        }
                    >
                        <div className="px-6 py-6 sm:px-10">
                            <div className="flex flex-col gap-2">
                                {navLinks.map((link, index) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        onClick={handleNavClick}
                                        initial={{ opacity: 0, x: -16 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.25, delay: index * 0.04 }}
                                        className={
                                            scrolled
                                                ? "rounded-xl px-4 py-3 text-base font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-sky-300"
                                                : "rounded-xl px-4 py-3 text-base font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
                                        }
                                    >
                                        {link.name}
                                    </motion.a>
                                ))}
                            </div>

                            <motion.a
                                href="#contact"
                                onClick={handleNavClick}
                                whileTap={{ scale: 0.97 }}
                                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-600"
                            >
                                Let’s talk <FiArrowUpRight />
                            </motion.a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Navbar;
