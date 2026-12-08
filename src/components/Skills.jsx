import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { TechLogo } from './TechLogos';

function RollingSkillCard({ category, index, smoothProgress }) {
  const col = index % 3;
  const row = Math.floor(index / 3);

  // Dramatic wide horizontal & rotational starting positions so the roll-in is unmistakably visible
  const startX = col === 0 ? -280 : col === 2 ? 280 : row === 0 ? -140 : 140;
  const startY = row === 0 ? 90 : 140;
  const startRotateZ = col === 0 ? -24 : col === 2 ? 24 : row === 0 ? -14 : 14;
  const startRotateY = col === 0 ? 35 : col === 2 ? -35 : 20;

  const x = useTransform(smoothProgress, [0, 0.88], [startX, 0]);
  const y = useTransform(smoothProgress, [0, 0.88], [startY, 0]);
  const rotateZ = useTransform(smoothProgress, [0, 0.88], [startRotateZ, 0]);
  const rotateY = useTransform(smoothProgress, [0, 0.88], [startRotateY, 0]);
  const scale = useTransform(smoothProgress, [0, 0.88], [0.72, 1]);
  const opacity = useTransform(smoothProgress, [0, 0.45], [0.15, 1]);

  return (
    <motion.div
      layout
      style={{
        x,
        y,
        rotateZ,
        rotateY,
        scale,
        opacity,
        transformPerspective: 1200,
      }}
      className="relative glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between overflow-hidden will-change-transform"
    >
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-sm font-bold tracking-widest text-white">
            {category.title}
          </h3>
          <span className={`h-2 w-8 rounded-full bg-gradient-to-r ${category.accent}`} />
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
}

export default function Skills() {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState('all');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 95%', 'center 48%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    mass: 0.5,
  });

  const visibleCategories =
    activeTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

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
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            MY TECHNOLOGY STACK.
          </h2>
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

        {/* 3D Rolling & Joining Skill Cards Grid */}
        <motion.div
          layout
          style={{ perspective: 1200 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, catIdx) => (
              <RollingSkillCard
                key={category.id}
                category={category}
                index={catIdx}
                smoothProgress={smoothProgress}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
