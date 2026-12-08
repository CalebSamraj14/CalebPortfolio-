import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { TechLogo } from './TechLogos';
import { playGlassBreakSound } from '../utils/soundEffects';

const SHARDS = [
  { id: 1, points: '0,0 18,4 10,20', x: -45, y: -38, r: -42 },
  { id: 2, points: '0,0 20,8 4,22', x: 52, y: -32, r: 58 },
  { id: 3, points: '0,0 16,6 12,18', x: -55, y: 28, r: -65 },
  { id: 4, points: '0,0 22,10 8,24', x: 48, y: 42, r: 48 },
  { id: 5, points: '0,0 14,2 6,16', x: 10, y: -52, r: 24 },
  { id: 6, points: '0,0 15,8 3,18', x: -12, y: 50, r: -30 },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-120px' });
  const [activeTab, setActiveTab] = useState('all');
  const [shatteredCard, setShatteredCard] = useState(null);
  const [scrollShattered, setScrollShattered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Horizontal scroll-linked glide motion as the user scrolls down
  const rowShiftLeft = useTransform(scrollYProgress, [0, 1], [36, -36]);

  useEffect(() => {
    if (inView && !scrollShattered) {
      setScrollShattered(true);
      playGlassBreakSound();
      setShatteredCard('all-scroll');
      const t = setTimeout(() => setShatteredCard(null), 950);
      return () => clearTimeout(t);
    }
  }, [inView, scrollShattered]);

  const visibleCategories =
    activeTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  const triggerShatter = (id, withSound = true) => {
    if (withSound) playGlassBreakSound();
    setShatteredCard(id);
    setTimeout(() => {
      setShatteredCard((curr) => (curr === id ? null : curr));
    }, 850);
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#07080e] bg-tech-grid overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="font-mono-tech text-xs tracking-[0.28em] text-blue-400 uppercase mb-3">
            02 / TECHNICAL SKILLS
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              MY TECHNOLOGY STACK.
            </h2>
            <p className="font-mono-tech text-[11px] text-slate-400">
              Click or hover any card for glass-shatter &amp; sound
            </p>
          </div>
        </motion.div>

        {/* Interactive Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl font-mono-tech text-xs tracking-wider transition-all ${
              activeTab === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/20'
                : 'glass-panel text-slate-400 hover:text-white'
            }`}
          >
            ALL STACKS
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 rounded-xl font-mono-tech text-xs tracking-wider transition-all ${
                activeTab === cat.id
                  ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/20'
                  : 'glass-panel text-slate-400 hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skill Categories Grid with Scroll-Linked Horizontal Glide */}
        <motion.div
          style={{ x: rowShiftLeft }}
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, catIdx) => {
              const isShattered =
                shatteredCard === category.id || shatteredCard === 'all-scroll';
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -5, 0],
                  }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    y: {
                      repeat: Infinity,
                      duration: 4.5 + (catIdx % 3) * 0.7,
                      ease: 'easeInOut',
                      delay: catIdx * 0.25,
                    },
                    duration: 0.3,
                  }}
                  onClick={() => triggerShatter(category.id, true)}
                  onMouseEnter={() => triggerShatter(category.id, false)}
                  className="relative glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between overflow-hidden cursor-pointer group"
                >
                  {/* Glass-Breaking Fracture Web Overlay */}
                  <AnimatePresence>
                    {isShattered && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                      >
                        <svg
                          viewBox="0 0 200 200"
                          className="h-full w-full opacity-75"
                          preserveAspectRatio="none"
                        >
                          <path
                            d="M100,100 L20,15 M100,100 L185,25 M100,100 L190,175 M100,100 L15,180 M100,100 L105,5 M100,100 L95,195 M60,55 L95,40 M145,65 L165,110 M55,140 L25,120"
                            stroke="rgba(255,255,255,0.5)"
                            strokeWidth="1.1"
                            fill="none"
                          />
                        </svg>

                        {/* Flying Glass Shards */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          {SHARDS.map((shard) => (
                            <motion.svg
                              key={shard.id}
                              viewBox="0 0 24 24"
                              className="absolute h-6 w-6"
                              initial={{ x: 0, y: 0, rotate: 0, opacity: 0.95, scale: 1 }}
                              animate={{
                                x: shard.x * 2.2,
                                y: shard.y * 2.2,
                                rotate: shard.r * 2,
                                opacity: 0,
                                scale: 0.5,
                              }}
                              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                            >
                              <polygon
                                points={shard.points}
                                fill="rgba(147, 197, 253, 0.35)"
                                stroke="rgba(255,255,255,0.7)"
                                strokeWidth="0.8"
                              />
                            </motion.svg>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="font-display text-sm font-bold tracking-widest text-white">
                        {category.title}
                      </h3>
                      <span
                        className={`h-2 w-8 rounded-full bg-gradient-to-r ${category.accent}`}
                      />
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {category.skills.map((skill, sIdx) => (
                        <motion.span
                          key={skill}
                          animate={{ y: [0, -3, 0] }}
                          transition={{
                            repeat: Infinity,
                            duration: 2.8 + (sIdx % 4) * 0.4,
                            ease: 'easeInOut',
                            delay: sIdx * 0.15,
                          }}
                          whileHover={{ scale: 1.07, y: -4 }}
                          className="inline-flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.09] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400/60 hover:bg-blue-500/15 hover:text-white transition-colors shadow-sm"
                        >
                          <TechLogo name={skill} />
                          <span>{skill}</span>
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
