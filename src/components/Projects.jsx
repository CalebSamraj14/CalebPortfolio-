import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ChevronUp, Cpu, ExternalLink, ShieldAlert, CloudSun } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { playGlassBreakSound } from '../utils/soundEffects';

function ProjectIllustration({ type }) {
  if (type === 'incident-system') {
    return (
      <div className="relative h-52 w-full rounded-2xl bg-[#070a13] border border-white/10 p-4 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-blue-400">
            <ShieldAlert size={13} />
            INCIDENT_PIPELINE_AI
          </span>
          <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
            ACTIVE
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-auto">
          {['AUTH / SUPABASE', 'AI CLASSIFIER', 'SQL CRUD'].map((node, i) => (
            <div
              key={node}
              className="rounded-xl bg-white/[0.03] border border-white/10 p-2.5 text-center"
            >
              <div className="text-[10px] font-mono-tech text-blue-300">0{i + 1}</div>
              <div className="mt-1 text-[10px] font-medium text-slate-200">{node}</div>
            </div>
          ))}
        </div>
        <div className="text-[10px] font-mono-tech text-slate-500">
          Technical Architecture Illustration
        </div>
      </div>
    );
  }

  if (type === 'weather-iot') {
    return (
      <div className="relative h-52 w-full rounded-2xl bg-[#070a13] border border-white/10 p-4 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-cyan-400">
            <CloudSun size={13} />
            ARDUINO_TELEMETRY_NODE
          </span>
          <span className="rounded bg-cyan-500/15 px-2 py-0.5 text-cyan-300">
            LIVE STREAM
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 my-auto">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
            <div className="text-[10px] font-mono-tech text-slate-400">SENSOR 01</div>
            <div className="mt-1 font-display text-sm font-semibold text-white">
              Temperature
            </div>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
            <div className="text-[10px] font-mono-tech text-slate-400">SENSOR 02</div>
            <div className="mt-1 font-display text-sm font-semibold text-white">
              Humidity
            </div>
          </div>
        </div>
        <div className="text-[10px] font-mono-tech text-slate-500">
          Technical Architecture Illustration
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-52 w-full rounded-2xl bg-[#070a13] border border-white/10 p-4 overflow-hidden flex flex-col justify-between">
      <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-400">
        <span className="inline-flex items-center gap-1.5 text-violet-400">
          <Cpu size={13} />
          LFSR_REGISTER_CHAIN
        </span>
        <span className="rounded bg-violet-500/15 px-2 py-0.5 text-violet-300">
          VERILOG / VHDL
        </span>
      </div>
      <div className="flex items-center justify-center gap-2 my-auto">
        {['D0', 'D1', 'D2', 'D3', 'XOR'].map((bit) => (
          <div
            key={bit}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.04] border border-violet-400/30 font-mono-tech text-xs text-violet-200"
          >
            {bit}
          </div>
        ))}
      </div>
      <div className="text-[10px] font-mono-tech text-slate-500">
        Technical Architecture Illustration
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const [expandedId, setExpandedId] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Smooth horizontal card glide while scrolling vertically
  const horizontalGlide = useTransform(scrollYProgress, [0, 1], [48, -48]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#07080e] bg-tech-grid overflow-hidden"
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
            04 / FEATURED PROJECTS
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            SELECTED WORKS.
          </h2>
        </motion.div>

        <motion.div
          style={{ x: horizontalGlide }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-7"
        >
          {PROJECTS.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono-tech text-xs text-blue-400">
                      PROJECT {project.id}
                    </span>
                    <span className="font-mono-tech text-[10px] tracking-wider text-slate-400">
                      {project.category}
                    </span>
                  </div>

                  <ProjectIllustration type={project.visualType} />

                  <h3 className="mt-5 font-display text-xl font-bold text-white leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-white/[0.05] border border-white/10 px-2.5 py-1 font-mono-tech text-[11px] text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <button
                    onClick={() => {
                      playGlassBreakSound();
                      setExpandedId(isExpanded ? null : project.id);
                    }}
                    className="flex w-full items-center justify-between text-xs font-mono-tech tracking-wider text-blue-300 hover:text-white transition-colors"
                  >
                    <span>{isExpanded ? 'HIDE DETAILS' : 'VIEW KEY FEATURES'}</span>
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-4 space-y-2 text-xs text-slate-300">
                          {project.features.map((feat) => (
                            <li key={feat} className="flex items-center gap-2">
                              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                        {project.certificateUrl && (
                          <a
                            href={project.certificateUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono-tech text-violet-300 hover:text-white"
                          >
                            ICASET-2026 Paper Certificate
                            <ExternalLink size={12} />
                          </a>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
