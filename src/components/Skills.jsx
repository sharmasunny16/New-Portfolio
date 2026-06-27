import { motion } from 'framer-motion';
import { useState } from 'react';
import { skills } from '../data';

const categories = Object.keys(skills);

const categoryIcons = {
  Frontend: '🎨',
  Backend: '⚙️',
  Databases: '🗄️',
  Tools: '🛠️',
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }
  }),
};

function SkillBar({ skill, index }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="mb-5"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{skill.name}</span>
        <span className="text-xs font-mono text-indigo-400">{skill.level}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-indigo-500/10 overflow-hidden">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState('Frontend');

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-tag mx-auto w-fit">✦ Skills & Expertise</div>
          <h2 className="text-4xl sm:text-5xl font-black gradient-text mt-2">My Tech Stack</h2>
          <p className="mt-4 max-w-2xl mx-auto text-base" style={{ color: 'var(--text-secondary)' }}>
            Technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center gap-3 mb-12 flex-wrap"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                active === cat
                  ? 'btn-glow text-white relative z-10'
                  : 'glass hover:border-indigo-400/40'
              }`}
              style={active !== cat ? { color: 'var(--text-secondary)' } : {}}
            >
              <span className="relative z-10">{categoryIcons[cat]} {cat}</span>
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass rounded-3xl p-8 sm:p-10 max-w-3xl mx-auto"
        >
          <div className="grid sm:grid-cols-2 gap-x-10">
            {skills[active].map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} index={i} />
            ))}
          </div>
        </motion.div>

        {/* Quick tech badges row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {Object.values(skills).flat().map((s) => (
            <span key={s.name} className="code-tag">{s.name}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
