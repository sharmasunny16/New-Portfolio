import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { projects } from '../data';

const filters = ['All', 'Full Stack', 'AI / ML', 'Frontend'];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }
  }),
};

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="section-tag mx-auto w-fit">✦ Featured Work</div>
          <h2 className="text-4xl sm:text-5xl font-black gradient-text mt-2">Projects I've Built</h2>
          <p className="mt-4 max-w-2xl mx-auto text-base" style={{ color: 'var(--text-secondary)' }}>
            A selection of real-world applications showcasing my full-stack and AI development skills.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center gap-3 mb-12 flex-wrap"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                filter === f
                  ? 'btn-glow text-white relative z-10'
                  : 'glass hover:border-indigo-400/40'
              }`}
              style={filter !== f ? { color: 'var(--text-secondary)' } : {}}
            >
              <span className="relative z-10">{f}</span>
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                variants={fadeUp}
                custom={i}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.9 }}
                className={`tilt-card glass rounded-2xl overflow-hidden glass-hover border ${project.border} flex flex-col`}
              >
                {/* Header / Banner */}
                <div className={`h-36 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0%, transparent 50%)`,
                    }}
                  />
                  <span className="text-6xl relative z-10">{project.emoji}</span>
                  <span className="absolute top-3 right-3 code-tag">{project.highlight}</span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{project.title}</h3>
                  <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'var(--text-secondary)' }}>
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.features.map((f) => (
                      <span key={f} className="text-[11px] px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((t) => (
                      <span key={t} className="code-tag">{t}</span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 mt-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-outline text-center py-2.5 text-sm flex items-center justify-center gap-2"
                    >
                      <span>⌥</span> Code
                    </a>
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 btn-glow text-center py-2.5 text-sm text-white flex items-center justify-center gap-2 relative z-10"
                      >
                        <span className="relative z-10">Live Demo ↗</span>
                      </a>
                    ) : (
                      <span className="flex-1 text-center py-2.5 text-sm rounded-xl border border-dashed border-indigo-500/20 text-indigo-400/50">
                        In Progress
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center mt-10" style={{ color: 'var(--text-secondary)' }}>No projects in this category yet.</p>
        )}

        {/* View more on GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/sharmasunny16"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline px-7 py-3 text-sm inline-flex items-center gap-2"
          >
            View All Repositories on GitHub ⌥
          </a>
        </motion.div>
      </div>
    </section>
  );
}
