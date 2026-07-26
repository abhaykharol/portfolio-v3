import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Loader = ({ finishLoading }) => {
  const [text, setText] = useState("");
  const fullText = "INIT_ABHAY.exe";

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;

      if (index > fullText.length) {
        clearInterval(interval);

        setTimeout(() => {
          finishLoading();
        }, 1200);
      }
    }, 120);

    return () => clearInterval(interval);
  }, [finishLoading]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex min-h-screen items-center justify-center bg-cyber-black overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Background Glow */}
      <div className="absolute h-72 w-72 rounded-full bg-cyber-cyan opacity-20 blur-[120px]" />

      <div className="relative w-[90%] max-w-xl rounded-xl border border-cyber-cyan/30 bg-black/60 p-8 shadow-[0_0_40px_rgba(0,245,255,0.15)] backdrop-blur">

        {/* Terminal Header */}
        <div className="mb-6 flex gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500"></span>
          <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
          <span className="h-3 w-3 rounded-full bg-green-500"></span>
        </div>

        {/* Terminal Content */}
        <div className="font-mono text-sm text-gray-400">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            &gt; booting portfolio system...
          </motion.p>

          <motion.p
            className="mt-3 text-cyber-cyan"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            &gt; {text}
            <span className="animate-pulse">_</span>
          </motion.p>

          <motion.div
            className="mt-6 space-y-2 text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <p>
              USER : <span className="text-cyber-purple">ABHAY</span>
            </p>

            <p>
              ROLE : FRONTEND + MERN DEVELOPER
            </p>

            <p>
              STATUS :{" "}
              <span className="text-green-400">
                SYSTEM READY ✓
              </span>
            </p>
          </motion.div>

        </div>

        {/* Loading Bar */}
        <div className="mt-8 h-1 overflow-hidden rounded-full bg-gray-800">
          <motion.div
            className="h-full bg-cyber-cyan"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.5 }}
          />
        </div>

      </div>
    </motion.div>
  );
};

export default Loader;
