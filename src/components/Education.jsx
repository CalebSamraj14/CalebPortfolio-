import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050508]">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono-tech text-xs tracking-[0.28em] text-blue-400 uppercase mb-3">
            05 / EDUCATION
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            MY ACADEMIC JOURNEY.
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-10 border-l border-white/10 space-y-8">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="relative glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7"
            >
              <span className="absolute -left-[33px] sm:-left-[49px] top-7 flex h-4 w-4 items-center justify-center rounded-full bg-violet-500 ring-4 ring-[#050508]" />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-wider text-violet-300 uppercase mb-1.5">
                    <GraduationCap size={14} />
                    {edu.highlight}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">{edu.institution}</p>
                </div>

                <div className="flex sm:flex-col items-start sm:items-end gap-2 shrink-0">
                  <span className="rounded-lg bg-blue-500/15 border border-blue-400/30 px-3 py-1 font-mono-tech text-xs font-semibold text-blue-300">
                    {edu.score}
                  </span>
                  <span className="font-mono-tech text-xs text-slate-400">
                    {edu.period}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
