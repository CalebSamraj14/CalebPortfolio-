import { motion } from 'framer-motion';
import { Building2, Calendar, CheckCircle2, ExternalLink } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050508]">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono-tech text-xs tracking-[0.28em] text-blue-400 uppercase mb-3">
            03 / EXPERIENCE
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            WHERE I BUILT EXPERIENCE.
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-10 border-l border-white/10 space-y-10">
          {EXPERIENCE.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="relative glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8"
            >
              {/* Timeline Node */}
              <span className="absolute -left-[33px] sm:-left-[49px] top-8 flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 ring-4 ring-[#050508]" />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2.5 text-blue-400 font-mono-tech text-xs tracking-wider uppercase mb-1.5">
                    <Building2 size={14} />
                    <span>{exp.company}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">{exp.department}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.05] border border-white/10 px-3.5 py-1.5 font-mono-tech text-xs text-slate-200">
                    <Calendar size={13} className="text-blue-400" />
                    {exp.year}
                  </span>
                  {exp.certificateUrl && (
                    <a
                      href={exp.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-500/15 border border-blue-400/30 px-3.5 py-1.5 font-mono-tech text-xs text-blue-300 hover:bg-blue-500/25 transition-colors"
                    >
                      VIEW CERTIFICATE
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>

              <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {exp.responsibilities.map((item, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
