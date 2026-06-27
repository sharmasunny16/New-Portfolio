import { motion } from 'framer-motion';
import { education, experience } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30, x: 0 },
  visible: {
    opacity: 1, y: 0, x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  },
};

function TimelineSection({ title, tag, items, icon }) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="section-tag w-fit">{icon} {tag}</div>
        <h3 className="text-2xl sm:text-3xl font-bold mt-2" style={{ color: 'var(--text-primary)' }}>{title}</h3>
      </motion.div>

      <div className="relative pl-8">
        {/* Vertical line */}
        <div className="absolute left-[6px] top-2 bottom-2 w-px bg-gradient-to-b from-indigo-500/50 via-purple-500/30 to-transparent" />

        <div className="space-y-8">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: i * 0.15 }}
              className="relative"
            >
              {/* Dot */}
              <div className="absolute -left-8 top-1.5 timeline-dot" />

              <div className={`glass rounded-2xl p-6 glass-hover bg-gradient-to-br ${item.color}`}>
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h4 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                        {item.degree || item.role}
                      </h4>
                      <p className="text-sm text-indigo-400 font-medium">{item.institution || item.company}</p>
                    </div>
                  </div>
                  <span className="code-tag whitespace-nowrap">{item.period}</span>
                </div>

                {item.cgpa && (
                  <span className="inline-block mb-3 text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                    🏆 {item.cgpa}
                  </span>
                )}

                <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
                  {item.description}
                </p>

                {item.skills && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {item.skills.map((s) => (
                      <span key={s} className="code-tag">{s}</span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function EducationExperience() {
  return (
    <>
      <section id="education" className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="section-tag mx-auto w-fit">✦ Journey</div>
            <h2 className="text-4xl sm:text-5xl font-black gradient-text mt-2">Education & Experience</h2>
            <p className="mt-4 max-w-2xl mx-auto text-base" style={{ color: 'var(--text-secondary)' }}>
              My academic background and the hands-on experience I've gained building real projects.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <TimelineSection title="Education" tag="Academics" icon="🎓" items={education} />
            <TimelineSection title="Experience" tag="Work" icon="💼" items={experience} />
          </div>
        </div>
      </section>
    </>
  );
}
