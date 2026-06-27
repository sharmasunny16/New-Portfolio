import { motion } from 'framer-motion';
import { useState } from 'react';
import { personalInfo } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }
  }),
};

const contactInfo = [
  { label: 'Email', value: personalInfo.email, icon: '✉️', href: `mailto:${personalInfo.email}` },
  { label: 'Location', value: personalInfo.location, icon: '📍', href: null },
  { label: 'GitHub', value: '@sharmasunny16', icon: '⌥', href: personalInfo.github },
  { label: 'LinkedIn', value: 'sunny-sharma', icon: '💼', href: personalInfo.linkedin },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => {
        setForm({ name: '', email: '', message: '' });
        setStatus('idle');
      }, 2500);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-tag mx-auto w-fit">✦ Get In Touch</div>
          <h2 className="text-4xl sm:text-5xl font-black gradient-text mt-2">Let's Work Together</h2>
          <p className="mt-4 max-w-2xl mx-auto text-base" style={{ color: 'var(--text-secondary)' }}>
            Have an opportunity, a project idea, or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left – Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="lg:col-span-2 space-y-4"
          >
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Contact Information</h3>
              <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
                Reach out directly through any of these channels.
              </p>
              <div className="space-y-4">
                {contactInfo.map((item) => {
                  const Wrapper = item.href ? motion.a : motion.div;
                  return (
                    <Wrapper
                      key={item.label}
                      href={item.href || undefined}
                      target={item.href ? '_blank' : undefined}
                      rel={item.href ? 'noopener noreferrer' : undefined}
                      whileHover={item.href ? { x: 4 } : {}}
                      className={`flex items-center gap-4 p-3 rounded-xl ${item.href ? 'cursor-pointer hover:bg-indigo-500/5' : ''} transition-all`}
                    >
                      <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-lg flex-shrink-0">
                        {item.icon}
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">{item.label}</p>
                        <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{item.value}</p>
                      </div>
                    </Wrapper>
                  );
                })}
              </div>
            </div>

            {/* Availability Card */}
            <div className="glass rounded-2xl p-6 border border-emerald-500/20 bg-emerald-500/5">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                <div>
                  <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Currently Available</p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Open for SDE, Web Dev & AI/ML Internships</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right – Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2 block">Your Name</label>
                  <input
                    type="text" name="name" value={form.name} onChange={handleChange} required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-indigo-500/5 border border-indigo-500/20 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
                    style={{ color: 'var(--text-primary)' }}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2 block">Your Email</label>
                  <input
                    type="email" name="email" value={form.email} onChange={handleChange} required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-indigo-500/5 border border-indigo-500/20 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
                    style={{ color: 'var(--text-primary)' }}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2 block">Message</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange} required
                  rows={6}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-indigo-500/5 border border-indigo-500/20 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm resize-none"
                  style={{ color: 'var(--text-primary)' }}
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={status !== 'idle'}
                className="btn-glow w-full py-3.5 text-sm font-semibold text-white relative z-10 disabled:opacity-70"
              >
                <span className="relative z-10">
                  {status === 'idle' && 'Send Message ✉️'}
                  {status === 'sending' && 'Sending...'}
                  {status === 'sent' && 'Message Sent! ✓'}
                </span>
              </motion.button>
              <p className="text-xs text-center" style={{ color: 'var(--text-secondary)' }}>
                Or email me directly at{' '}
                <a href={`mailto:${personalInfo.email}`} className="text-indigo-400 hover:underline">{personalInfo.email}</a>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
