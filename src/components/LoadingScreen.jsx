import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030712]"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-20 h-20 rounded-2xl border-2 border-indigo-500/20 border-t-indigo-500 border-r-purple-500"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono font-bold text-lg gradient-text">SS</span>
          </div>
        </div>

        <div className="text-center">
          <p className="font-mono text-sm text-indigo-400 mb-1">
            <span className="text-purple-400">{'<'}</span>
            Loading Portfolio
            <span className="text-purple-400">{' />'}</span>
          </p>
          <div className="w-48 h-1 rounded-full bg-indigo-500/10 overflow-hidden mt-3">
            <div className="loader-bar" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
