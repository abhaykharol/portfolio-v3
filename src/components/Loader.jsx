import { useEffect } from "react";
import { motion } from "framer-motion";

const Loader = ({ finishLoading }) => {
    useEffect(() => {
        const timer = window.setTimeout(finishLoading, 900);
        return () => window.clearTimeout(timer);
    }, [finishLoading]);

    return (
        <motion.div
            role="status"
            aria-label="Loading portfolio"
            className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f9fc] text-slate-950"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
        >
            <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-blue-200/40 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-36 -left-24 h-80 w-80 rounded-full bg-indigo-100/60 blur-[110px]" />

            <div className="relative w-[min(84vw,360px)]">
                <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-xl font-semibold text-white shadow-lg shadow-blue-950/15">
                        A<span className="text-sky-400">.</span>
                    </div>
                    <div>
                        <p className="text-lg font-semibold tracking-tight">Abhay</p>
                        <p className="mt-0.5 text-sm text-slate-500">
                            Frontend &amp; MERN Developer
                        </p>
                    </div>
                </div>

                <div className="mt-10 h-1 overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-blue-700 via-indigo-600 to-sky-500"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.85, ease: "easeInOut" }}
                    />
                </div>
                <p className="mt-3 text-xs font-medium tracking-wide text-slate-400">
                    Preparing your experience
                </p>
            </div>
        </motion.div>
    );
};

export default Loader;
