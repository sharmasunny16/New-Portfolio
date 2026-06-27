import { motion } from 'framer-motion';
import { personalInfo } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }
  }),
};

const codingProfiles = [
  { name: 'GitHub', handle: '@sharmasunny16', url: personalInfo.github, icon: '⌥', color: '#a78bfa', desc: 'Open source projects & repos' },
  { name: 'LinkedIn', handle: 'Sunny Sharma', url: personalInfo.linkedin, icon: '💼', color: '#38bdf8', desc: 'Professional network' },
  { name: 'LeetCode', handle: 'Coming Soon', url: '#', icon: '🧩', color: '#fbbf24', desc: 'Problem solving practice' },
];

export default function GithubStats() {
  return (
    <section id="github-stats" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-tag mx-auto w-fit">✦ Activity</div>
          <h2 className="text-4xl sm:text-5xl font-black gradient-text mt-2">GitHub Statistics</h2>
          <p className="mt-4 max-w-2xl mx-auto text-base" style={{ color: 'var(--text-secondary)' }}>
            A live look at my coding activity and contributions.
          </p>
        </motion.div>

        {/* GitHub Stats Images */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
          className="grid md:grid-cols-2 gap-6 mb-10"
        >
          <div className="glass rounded-2xl p-4 glass-hover overflow-hidden">
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${personalInfo.githubUsername}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=00000000&title_color=a78bfa&icon_color=6366f1&text_color=94a3b8`}
              alt="GitHub Stats"
              className="w-full rounded-xl"
              loading="lazy"
            />
          </div>
          <div className="glass rounded-2xl p-4 glass-hover overflow-hidden">
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${personalInfo.githubUsername}&layout=compact&theme=tokyonight&hide_border=true&bg_color=00000000&title_color=a78bfa&text_color=94a3b8`}
              alt="Top Languages"
              className="w-full rounded-xl"
              loading="lazy"
            />
          </div>
        </motion.div>

        {/* Contribution Streak */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1}
          className="glass rounded-2xl p-4 glass-hover overflow-hidden mb-14"
        >
          <img
            src={`https://github-readme-streak-stats.herokuapp.com/?user=${personalInfo.githubUsername}&theme=tokyonight&hide_border=true&background=00000000&ring=6366f1&fire=a78bfa&currStreakLabel=a78bfa`}
            alt="GitHub Streak"
            className="w-full rounded-xl"
            loading="lazy"
          />
        </motion.div>

        {/* Coding Profiles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h3 className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>Coding Profiles</h3>
          <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>Connect with me across platforms</p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          {codingProfiles.map((profile, i) => (
            <motion.a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 glass-hover text-center group"
            >
              <div
                className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl transition-transform group-hover:scale-110"
                style={{ background: `${profile.color}15`, border: `1px solid ${profile.color}30` }}
              >
                <span style={{ color: profile.color }}>{profile.icon}</span>
              </div>
              <h4 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>{profile.name}</h4>
              <p className="text-sm text-indigo-400 mb-1">{profile.handle}</p>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{profile.desc}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
