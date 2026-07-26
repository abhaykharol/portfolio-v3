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
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleNavClick = () => {
        setIsOpen(false);
    };

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${scrolled
                    ? "border-b border-white/10 bg-cyber-black/80 backdrop-blur-xl"
                    : "bg-transparent"
                }`}
        >
            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
                {/* Logo */}
                <a
                    href="#Hero"
                    onClick={handleNavClick}
                    className="group relative text-2xl font-bold tracking-tight text-white"
                >
                    Abhay
                    <span className="text-cyber-cyan">.</span>

                    <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-cyber-cyan transition-all duration-300 group-hover:w-full" />
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 lg:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="group relative py-2 text-sm font-medium text-gray-400 transition-colors duration-300 hover:text-white"
                        >
                            {link.name}

                            <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-gradient-to-r from-cyber-cyan to-cyber-purple transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden lg:block">
                    <motion.a
                        href="#contact"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        className="group flex items-center gap-2 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5 px-5 py-2.5 text-sm font-medium text-cyber-cyan transition-all duration-300 hover:border-cyber-cyan/60 hover:bg-cyber-cyan/10 hover:shadow-[0_0_25px_rgba(0,255,255,0.12)]"
                    >
                        Let's Talk

                        <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </motion.a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-xl text-white transition-colors duration-300 hover:border-cyber-cyan/30 hover:text-cyber-cyan lg:hidden"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                >
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-white/10 bg-cyber-black/95 backdrop-blur-xl lg:hidden"
                    >
                        <div className="px-6 py-6 sm:px-10">
                            <div className="flex flex-col gap-2">
                                {navLinks.map((link, index) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        onClick={handleNavClick}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            duration: 0.3,
                                            delay: index * 0.05,
                                        }}
                                        className="rounded-xl px-4 py-3 text-base font-medium text-gray-400 transition-all duration-300 hover:bg-white/5 hover:text-cyber-cyan"
                                    >
                                        {link.name}
                                    </motion.a>
                                ))}
                            </div>

                            {/* Mobile CTA */}
                            <motion.a
                                href="#contact"
                                onClick={handleNavClick}
                                whileTap={{ scale: 0.97 }}
                                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-purple px-5 py-3 font-semibold text-black"
                            >
                                Let's Talk
                                <FiArrowUpRight />
                            </motion.a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Navbar;