import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PROFILE } from '../data/portfolio';

export default function Hero() {
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [blasts, setBlasts] = useState([]);

  const spawnBlast = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setBlasts((prev) => [...prev.slice(-4), { id, x, y }]);
    setTimeout(() => {
      setBlasts((prev) => prev.filter((b) => b.id !== id));
    }, 800);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = Math.min(55, Math.floor((width * height) / 26000));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(148, 163, 184, ${p.alpha})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };

    render();

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onClick={spawnBlast}
      className="relative min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#050508]"
    >
      {/* Interactive Click Shockwave Blasts */}
      {blasts.map((blast) => (
        <motion.div
          key={blast.id}
          initial={{ scale: 0.1, opacity: 0.85 }}
          animate={{ scale: 6.5, opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ left: blast.x - 40, top: blast.y - 40 }}
          className="pointer-events-none absolute z-30 h-20 w-20 rounded-full border border-blue-400/70 shadow-[0_0_35px_rgba(59,130,246,0.6)]"
          aria-hidden="true"
        />
      ))}
      {/* Subtle Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />

      {/* Interactive Cursor Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}% ${mousePos.y}%, rgba(59, 130, 246, 0.11), transparent 55%)`,
        }}
        aria-hidden="true"
      />

      {/* Ambient Navy & Violet Glows */}
      <div
        className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-blue-600/15 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-violet-600/12 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Editorial Typography & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2.5 rounded-full glass-panel px-4 py-1.5 mb-6"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono-tech text-[11px] sm:text-xs tracking-[0.2em] text-slate-300 uppercase">
              {PROFILE.name} · {PROFILE.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold tracking-tight leading-[1.04] text-white"
          >
            {PROFILE.heroHeadline[0]}
            <br />
            <span className="bg-gradient-to-r from-white via-blue-200 to-violet-300 bg-clip-text text-transparent">
              {PROFILE.heroHeadline[1]}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-6 max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed"
          >
            {PROFILE.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-4 font-mono-tech text-xs sm:text-sm text-blue-400/90 tracking-wide"
          >
            Software Developer | Python | AI | Data Analytics
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wider text-white shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 hover:brightness-110 transition-all"
            >
              EXPLORE MY WORK
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href="/assets/LT-Internship-Certificate.pdf"
              download="Caleb_Samraj_D_LT_Certificate.pdf"
              className="inline-flex items-center gap-2.5 rounded-xl glass-panel px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wider text-slate-200 hover:text-white hover:border-blue-400/40 transition-all"
            >
              <Download size={16} className="text-blue-400" />
              DOWNLOAD CREDENTIALS
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-8 flex items-center gap-3"
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl glass-panel text-slate-300 hover:text-white hover:border-blue-400/40 transition-all"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl glass-panel text-slate-300 hover:text-white hover:border-blue-400/40 transition-all"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl glass-panel text-slate-300 hover:text-white hover:border-blue-400/40 transition-all"
            >
              <Mail size={18} />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Cinematic Portrait Presentation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-72 sm:w-80 md:w-96 aspect-[4/5]">
            {/* Animated Orbital Motion Graphic */}
            <motion.svg
              viewBox="0 0 400 400"
              className="pointer-events-none absolute -inset-8 h-[calc(100%+4rem)] w-[calc(100%+4rem)] opacity-35"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
              aria-hidden="true"
            >
              <circle
                cx="200"
                cy="200"
                r="185"
                fill="none"
                stroke="url(#heroOrbitGrad)"
                strokeWidth="1"
                strokeDasharray="8 10"
              />
              <defs>
                <linearGradient id="heroOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </motion.svg>

            {/* Outer subtle gradient ring */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-blue-500/30 via-transparent to-violet-500/30 blur-sm" />

            <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0b0e17] shadow-2xl">
              <img
                src={PROFILE.portraitPrimary}
                alt="Caleb Samraj D — Software Developer"
                className="h-full w-full object-cover object-top brightness-[0.93] contrast-[1.04] transition-transform duration-700 hover:scale-[1.03]"
              />
              {/* Soft studio vignette for dark-theme integration */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,transparent_42%,rgba(5,5,8,0.65)_100%)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/25 opacity-90" />

              {/* Floating Identity Tag */}
              <div className="absolute bottom-4 left-4 right-4 glass-panel rounded-2xl p-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono-tech text-[11px] text-blue-300">
                      L&T Software Developer Intern
                    </p>
                  </div>
                  <span className="rounded-lg bg-blue-500/20 border border-blue-400/30 px-2.5 py-1 font-mono-tech text-[10px] text-blue-300">
                    ECE &apos;26
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
      >
        <span className="font-mono-tech text-[10px] tracking-[0.25em] uppercase">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ArrowDown size={15} />
        </motion.div>
      </motion.a>
    </section>
  );
}
