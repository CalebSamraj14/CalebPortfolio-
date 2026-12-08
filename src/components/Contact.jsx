import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PROFILE } from '../data/portfolio';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050508]">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono-tech text-xs tracking-[0.28em] text-blue-400 uppercase mb-3">
            07 / CONTACT
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            LET&apos;S BUILD SOMETHING GREAT.
          </h2>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-300">
            Have an opportunity, a project idea, or a technology challenge? Let&apos;s connect and
            create something meaningful.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-4"
          >
            <a
              href={`mailto:${PROFILE.email}`}
              className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-center gap-4 block"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                <Mail size={20} />
              </div>
              <div>
                <p className="font-mono-tech text-[11px] text-slate-400 uppercase">EMAIL</p>
                <p className="text-sm sm:text-base font-medium text-white">{PROFILE.email}</p>
              </div>
            </a>

            <a
              href={`tel:${PROFILE.phone}`}
              className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-center gap-4 block"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                <Phone size={20} />
              </div>
              <div>
                <p className="font-mono-tech text-[11px] text-slate-400 uppercase">PHONE</p>
                <p className="text-sm sm:text-base font-medium text-white">{PROFILE.phone}</p>
              </div>
            </a>

            <div className="glass-panel rounded-2xl p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <MapPin size={20} />
              </div>
              <div>
                <p className="font-mono-tech text-[11px] text-slate-400 uppercase">LOCATION</p>
                <p className="text-sm sm:text-base font-medium text-white">{PROFILE.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 glass-panel glass-panel-hover rounded-xl py-3 px-4 flex items-center justify-center gap-2 text-xs font-mono-tech text-slate-200 hover:text-white"
              >
                <LinkedinIcon size={16} className="text-blue-400" />
                LINKEDIN
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 glass-panel glass-panel-hover rounded-xl py-3 px-4 flex items-center justify-center gap-2 text-xs font-mono-tech text-slate-200 hover:text-white"
              >
                <GithubIcon size={16} className="text-violet-400" />
                GITHUB
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono-tech text-xs text-slate-400 mb-2">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/60"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-xs text-slate-400 mb-2">
                  YOUR EMAIL
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/60"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono-tech text-xs text-slate-400 mb-2">
                SUBJECT
              </label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Software Developer Opportunity / Project Collaboration"
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/60"
              />
            </div>

            <div>
              <label className="block font-mono-tech text-xs text-slate-400 mb-2">
                MESSAGE
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or role..."
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/60 resize-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wider text-white shadow-lg shadow-blue-600/25 hover:brightness-110 transition-all"
            >
              OPEN IN EMAIL CLIENT
              <Send size={15} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
