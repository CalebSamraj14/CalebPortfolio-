import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#07080e] bg-tech-grid"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono-tech text-xs tracking-[0.28em] text-blue-400 uppercase mb-3">
            06 / CERTIFICATIONS
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            LEARNING NEVER STOPS.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <Award size={20} />
                </div>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-white">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">{cert.issuer}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <span
                      className={`rounded-lg px-2.5 py-1 font-mono-tech text-[11px] ${
                        cert.status === 'In Progress'
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                          : 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                      }`}
                    >
                      {cert.status}
                    </span>
                    {(cert.image || cert.pdf) && (
                      <a
                        href={cert.image || cert.pdf}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono-tech text-xs text-blue-300 hover:text-white"
                      >
                        View Certificate <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
