import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BLAST_PARTICLES = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const dist = 160 + (i % 4) * 70;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    size: 3 + (i % 3) * 2,
  };
});

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [blasting, setBlasting] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 4;
      });
    }, 28);

    const blastTimer = setTimeout(() => {
      setBlasting(true);
    }, 850);

    const exitTimer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onComplete?.(), 550);
    }, 1450);

    return () => {
      clearInterval(interval);
      clearTimeout(blastTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050508] px-6 overflow-hidden"
        >
          {/* Radial Shockwave Blast Effect at 100% */}
          {blasting && (
            <>
              <motion.div
                initial={{ scale: 0.1, opacity: 0.9 }}
                animate={{ scale: 12, opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute h-24 w-24 rounded-full border-2 border-blue-400/80 shadow-[0_0_60px_rgba(59,130,246,0.8)]"
              />
              <motion.div
                initial={{ scale: 0.1, opacity: 0.75 }}
                animate={{ scale: 9, opacity: 0 }}
                transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute h-24 w-24 rounded-full border border-violet-400/80"
              />
              {BLAST_PARTICLES.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{ x: p.x, y: p.y, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  style={{ width: p.size, height: p.size }}
                  className="pointer-events-none absolute rounded-full bg-gradient-to-r from-blue-400 to-violet-400"
                />
              ))}
            </>
          )}

          <motion.div
            animate={blasting ? { scale: 1.08, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="relative flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono-tech text-xs tracking-[0.35em] text-blue-400/90 uppercase mb-4"
            >
              INITIALIZING PORTFOLIO
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white"
            >
              CALEB SAMRAJ D
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-3 font-mono-tech text-xs sm:text-sm tracking-[0.28em] text-slate-400 uppercase"
            >
              SOFTWARE DEVELOPER
            </motion.p>

            <div className="mt-8 w-56 sm:w-72 h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear', duration: 0.05 }}
              />
            </div>
            <span className="mt-3 font-mono-tech text-[11px] text-slate-500">
              {progress}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
