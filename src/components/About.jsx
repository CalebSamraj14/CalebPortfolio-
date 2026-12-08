import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050508]">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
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
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-[#0b0e17] shadow-2xl">
              <img
                src={PROFILE.portraitEditorial}
                alt="Caleb Samraj D — Editorial Portrait"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300 font-mono-tech">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-blue-400" />
                  {PROFILE.location}
                </span>
                <span className="text-slate-400">B.E. ECE · 2026</span>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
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
