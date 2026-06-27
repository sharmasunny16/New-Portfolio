import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-scroll';
import { personalInfo, techIcons } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }
  }),
};

export default function Hero() {
  const typeSequence = personalInfo.taglines.flatMap(t => [t, 2000]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-sky-600/8 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }} />
      </div>

      {/* Grid lines bg */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          {/* Status Badge */}
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" className="mb-8">
            <span className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span style={{ color: 'var(--text-secondary)' }}>Open to Internships</span>
              <span className="text-indigo-400">→</span>
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p custom={1} variants={fadeUp} initial="hidden" animate="visible"
            className="text-sm font-mono mb-3" style={{ color: 'var(--text-secondary)' }}>
            <span className="text-indigo-400">{'<'}</span>hello world<span className="text-indigo-400">{' />'}</span>
          </motion.p>

          {/* Name */}
          <motion.h1 custom={2} variants={fadeUp} initial="hidden" animate="visible"
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-4"
            style={{ color: 'var(--text-primary)' }}>
            I'm{' '}
            <span className="gradient-text">Sunny</span>
            <br />
            <span className="gradient-text">Sharma</span>
          </motion.h1>

          {/* Typewriter */}
          <motion.div custom={3} variants={fadeUp} initial="hidden" animate="visible" className="mb-6">
            <span className="text-xl sm:text-2xl font-semibold" style={{ color: 'var(--text-secondary)' }}>
              I'm a{' '}
              <TypeAnimation
                sequence={typeSequence}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-indigo-400"
              />
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p custom={4} variants={fadeUp} initial="hidden" animate="visible"
            className="text-base leading-relaxed mb-8 max-w-lg" style={{ color: 'var(--text-secondary)' }}>
            B.Tech CS (AI & ML) student at GTBIT with <span className="text-indigo-400 font-semibold">8.0 CGPA</span>, building full-stack apps and AI-powered products. Passionate about clean code and delightful user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div custom={5} variants={fadeUp} initial="hidden" animate="visible"
            className="flex flex-wrap gap-4 mb-10">
            <Link to="projects" smooth duration={800}>
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="btn-glow px-7 py-3.5 text-sm font-semibold text-white flex items-center gap-2 relative z-10">
                <span className="relative z-10">View Projects</span>
                <span className="relative z-10">🚀</span>
              </motion.button>
            </Link>
            <Link to="contact" smooth duration={800}>
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="btn-outline px-7 py-3.5 text-sm font-semibold flex items-center gap-2">
                Let's Talk <span>✉️</span>
              </motion.button>
            </Link>
          </motion.div>

          {/* Social Links */}
          <motion.div custom={6} variants={fadeUp} initial="hidden" animate="visible"
            className="flex items-center gap-4">
            <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>Find me on</span>
            <div className="flex gap-3">
              {[
                { href: personalInfo.github, label: 'GitHub', icon: '⌥' },
                { href: personalInfo.linkedin, label: 'LinkedIn', icon: '💼' },
                { href: `mailto:${personalInfo.email}`, label: 'Email', icon: '✉' },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-sm font-mono text-indigo-400 hover:border-indigo-400/50 transition-all"
                  title={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Location */}
          <motion.p custom={7} variants={fadeUp} initial="hidden" animate="visible"
            className="mt-5 text-xs flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
            <span className="text-base">📍</span> {personalInfo.location}
          </motion.p>
        </div>

        {/* Right – 3D Dev Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex justify-center items-center relative"
        >
          {/* Main card */}
          <div className="relative">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass rounded-3xl p-8 w-80 border border-indigo-500/20 shadow-2xl shadow-indigo-500/10"
            >
              {/* Code editor mockup */}
              <div className="flex items-center gap-2 mb-5">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                <div className="w-3 h-3 rounded-full bg-green-400/80" />
                <span className="ml-2 text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>dev.jsx</span>
              </div>
              <div className="font-mono text-xs space-y-2 text-left">
                <div><span className="text-purple-400">const</span> <span className="text-sky-400">developer</span> <span className="text-white">=</span> <span className="text-yellow-400">{'{'}</span></div>
                <div className="pl-4"><span className="text-green-400">name</span><span className="text-white">:</span> <span className="text-amber-300">"Sunny Sharma"</span><span className="text-white">,</span></div>
                <div className="pl-4"><span className="text-green-400">role</span><span className="text-white">:</span> <span className="text-amber-300">"Full Stack Dev"</span><span className="text-white">,</span></div>
                <div className="pl-4"><span className="text-green-400">skills</span><span className="text-white">:</span> <span className="text-yellow-400">[</span></div>
                <div className="pl-8"><span className="text-amber-300">"React"</span><span className="text-white">, </span><span className="text-amber-300">"Node"</span><span className="text-white">,</span></div>
                <div className="pl-8"><span className="text-amber-300">"MongoDB"</span><span className="text-white">, </span><span className="text-amber-300">"AI"</span></div>
                <div className="pl-4"><span className="text-yellow-400">]</span><span className="text-white">,</span></div>
                <div className="pl-4"><span className="text-green-400">open</span><span className="text-white">:</span> <span className="text-indigo-400">true</span></div>
                <div><span className="text-yellow-400">{'}'}</span><span className="text-white">;</span></div>
              </div>
              {/* Cursor blink */}
              <motion.div
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="inline-block w-2 h-4 bg-indigo-400 mt-2"
              />
            </motion.div>

            {/* Floating tech icons */}
            {techIcons.map((icon, i) => (
              <motion.div
                key={icon.label}
                className="absolute floating-icon"
                style={{
                  top: `${10 + i * 14}%`,
                  left: i % 2 === 0 ? '-20%' : '108%',
                  animationDelay: `${i * 0.7}s`,
                }}
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
              >
                <div
                  className="w-12 h-12 glass rounded-xl flex items-center justify-center text-lg shadow-lg"
                  style={{ borderColor: `${icon.color}30` }}
                  title={icon.label}
                >
                  <span style={{ color: icon.color, fontSize: '16px', fontWeight: 700 }}>{icon.symbol}</span>
                </div>
              </motion.div>
            ))}

            {/* Orbit ring */}
            <div className="absolute inset-0 -m-8 rounded-full border border-indigo-500/10 animate-spin-slow pointer-events-none" />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Link to="about" smooth duration={800} className="cursor-pointer flex flex-col items-center gap-2">
          <span className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>scroll</span>
          <div className="w-5 h-8 glass rounded-full flex justify-center pt-1.5">
            <div className="w-1 h-2 bg-indigo-400 rounded-full" />
          </div>
        </Link>
      </motion.div>
    </section>
  );
}
