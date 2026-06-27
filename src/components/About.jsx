import { motion } from 'framer-motion';
import { personalInfo, stats } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }
  }),
};

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-tag mx-auto w-fit">✦ About Me</div>
          <h2 className="text-4xl sm:text-5xl font-black gradient-text mt-2">Who I Am</h2>
          <p className="mt-4 max-w-2xl mx-auto text-base" style={{ color: 'var(--text-secondary)' }}>
            Passionate developer blending code with creativity to build things that matter.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left – About Text */}
          <div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
            >
              <p className="text-lg leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
                {personalInfo.about}
              </p>
              <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
                {personalInfo.aboutExtra}
              </p>
            </motion.div>

            {/* Info Grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="grid grid-cols-2 gap-4 mb-8"
            >
              {[
                { label: 'Location', value: personalInfo.location, icon: '📍' },
                { label: 'Email', value: 'sharmasunny1684@gmail.com', icon: '✉️', short: true },
                { label: 'Degree', value: 'B.Tech CS (AI & ML)', icon: '🎓' },
                { label: 'CGPA', value: '8.0 / 10.0', icon: '⭐' },
              ].map((item) => (
                <div key={item.label} className="glass rounded-xl p-4 glass-hover">
                  <span className="text-lg">{item.icon}</span>
                  <p className="text-xs mt-1 mb-1 font-semibold text-indigo-400 uppercase tracking-wider">{item.label}</p>
                  <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={2}
              className="flex gap-4"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow px-6 py-3 text-sm text-white flex items-center gap-2 relative z-10"
              >
                <span className="relative z-10">GitHub Profile</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-6 py-3 text-sm flex items-center gap-2"
              >
                LinkedIn 💼
              </a>
            </motion.div>
          </div>

          {/* Right – Stats */}
          <div>
            {/* Stats Grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-5 mb-8"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  custom={i}
                  className="glass rounded-2xl p-6 text-center glass-hover"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="stat-number">{stat.value}</div>
                  <p className="text-xs mt-1 font-medium" style={{ color: 'var(--text-secondary)' }}>{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* What I do card */}
            <motion.div
              variants={fadeUp}
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass rounded-2xl p-6 border border-indigo-500/20"
            >
              <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-4">What I Do</h3>
              <div className="space-y-3">
                {[
                  { icon: '🌐', title: 'Full Stack Development', desc: 'End-to-end web applications with React & Node.js' },
                  { icon: '🤖', title: 'AI-Powered Products', desc: 'Integrating AI models into real user-facing products' },
                  { icon: '🎨', title: 'UI/UX Design', desc: 'Clean, responsive interfaces that users love' },
                  { icon: '🔧', title: 'API Architecture', desc: 'Scalable REST APIs with JWT auth & MVC patterns' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3 p-3 rounded-xl hover:bg-indigo-500/5 transition-all">
                    <span className="text-xl flex-shrink-0">{item.icon}</span>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{item.title}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
