import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(60), 300);
    const t2 = setTimeout(() => setProgress(90), 700);
    const t3 = setTimeout(() => setProgress(100), 1100);
    const t4 = setTimeout(() => setDone(true), 1400);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "#0b0b0b" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", boxShadow: "0 0 30px rgba(59,130,246,0.3)" }}>
              <span className="text-white font-bold text-2xl" style={{ fontFamily: "Inter,sans-serif", letterSpacing: "-0.05em" }}>N</span>
            </div>
            <div className="text-center">
              <p className="text-white font-semibold tracking-tight" style={{ fontSize: "1rem", letterSpacing: "-0.02em" }}>NEOTASKER</p>
              <p className="text-xs mt-0.5" style={{ color: "#71717a", letterSpacing: "0.06em" }}>TECHNOLOGIES</p>
            </div>
          </motion.div>

          {/* Progress */}
          <motion.div
            initial={{ opacity: 0, width: "140px" }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-10 w-40"
          >
            <div className="h-[2px] rounded-full" style={{ background: "#1c1c1c" }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg,#3b82f6,#8b5cf6)" }}
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
