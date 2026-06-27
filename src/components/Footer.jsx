import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { personalInfo } from '../data';

const footerLinks = [
  { label: 'Home', to: 'hero' },
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Projects', to: 'projects' },
  { label: 'Education', to: 'education' },
  { label: 'Contact', to: 'contact' },
];

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-8 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <span className="text-white font-bold text-sm font-mono">SS</span>
              </div>
              <span className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                Sunny<span className="text-indigo-400">.</span>dev
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Full Stack Developer & AI/ML student crafting modern web experiences from New Delhi, India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-indigo-400 mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={600}
                  className="text-sm cursor-pointer hover:text-indigo-400 transition-colors"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-indigo-400 mb-4">Connect</h4>
            <div className="flex gap-3 mb-4">
              {[
                { href: personalInfo.github, icon: '⌥', label: 'GitHub' },
                { href: personalInfo.linkedin, icon: '💼', label: 'LinkedIn' },
                { href: `mailto:${personalInfo.email}`, icon: '✉', label: 'Email' },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-sm text-indigo-400"
                  title={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{personalInfo.email}</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-3 text-xs" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
          <p>© {new Date().getFullYear()} Sunny Sharma. All rights reserved.</p>
          <p className="flex items-center gap-1.5 font-mono">
            Built with <span className="text-indigo-400">React</span> + <span className="text-indigo-400">Tailwind</span> + <span className="text-indigo-400">Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
