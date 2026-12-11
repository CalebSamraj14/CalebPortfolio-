import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { playBombBlastSound } from '../utils/soundEffects';

const FUSION_SPARKS = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2;
  const dist = 140 + (i % 5) * 65;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    size: 3 + (i % 3) * 2,
  };
});

export default function About() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-120px' });
  const [blastTriggered, setBlastTriggered] = useState(false);

  useEffect(() => {
    if (inView && !blastTriggered) {
      setBlastTriggered(true);
      playBombBlastSound();
    }
  }, [inView, blastTriggered]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050508] overflow-hidden"
    >
      {/* Fusion Bomb-Blast Shockwave Effect on Scroll */}
      {blastTriggered && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-20 overflow-hidden">
          <motion.div
            initial={{ scale: 0.05, opacity: 0.95 }}
            animate={{ scale: 14, opacity: 0 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="h-28 w-28 rounded-full border-2 border-blue-400/80 shadow-[0_0_80px_rgba(59,130,246,0.9)]"
          />
          <motion.div
            initial={{ scale: 0.05, opacity: 0.8 }}
            animate={{ scale: 10, opacity: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="absolute h-28 w-28 rounded-full border border-violet-400/80"
          />
          <motion.div
            initial={{ scale: 0.2, opacity: 0.65 }}
            animate={{ scale: 6, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute h-40 w-40 rounded-full bg-gradient-to-r from-blue-500/40 to-violet-500/40 blur-2xl"
          />
          {FUSION_SPARKS.map((spark) => (
            <motion.span
              key={spark.id}
              initial={{ x: 0, y: 0, scale: 1.2, opacity: 1 }}
              animate={{ x: spark.x, y: spark.y, scale: 0, opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{ width: spark.size, height: spark.size }}
              className="absolute rounded-full bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={blastTriggered ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <p className="font-mono-tech text-xs tracking-[0.28em] text-blue-400 uppercase mb-3">
            01 / ABOUT ME
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            BEYOND THE CODE.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait Column — Fuses in from left */}
          <motion.div
            initial={{ opacity: 0, x: -70, scale: 0.92 }}
            animate={blastTriggered ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-[#0b0e17] shadow-2xl">
              <img
                src={PROFILE.portraitEditorial}
                alt="Caleb Samraj D — Editorial Portrait"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover object-top brightness-[0.92] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_45%,rgba(5,5,8,0.6)_100%)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/25 opacity-85" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300 font-mono-tech">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-blue-400" />
                  {PROFILE.location}
                </span>
                <span className="text-slate-400">B.E. ECE · 2026</span>
              </div>
            </div>
          </motion.div>

          {/* Content Column — Fuses in from right */}
          <motion.div
            initial={{ opacity: 0, x: 70, scale: 0.92 }}
            animate={blastTriggered ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {PROFILE.aboutParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Experience & Education Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="glass-panel glass-panel-hover rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                    <Briefcase size={18} />
                  </div>
                  <span className="font-mono-tech text-xs tracking-wider text-slate-400 uppercase">
                    EXPERIENCE
                  </span>
                </div>
                <p className="font-display text-base font-semibold text-white">
                  Larsen &amp; Toubro (L&amp;T)
                </p>
                <p className="text-sm text-slate-400 mt-0.5">
                  Software Developer Intern · 2025
                </p>
              </div>

              <div className="glass-panel glass-panel-hover rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                    <GraduationCap size={18} />
                  </div>
                  <span className="font-mono-tech text-xs tracking-wider text-slate-400 uppercase">
                    EDUCATION
                  </span>
                </div>
                <p className="font-display text-base font-semibold text-white">
                  Saveetha Engineering College
                </p>
                <p className="text-sm text-slate-400 mt-0.5">
                  B.E. ECE · CGPA 7.45 / 10 (2026)
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
