import { AnimatePresence, motion } from 'framer-motion';

function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative flex h-28 w-28 items-center justify-center">
            <motion.div
              className="absolute h-28 w-28 rounded-full border border-aqua/30"
              animate={{ scale: [0.9, 1.12, 0.9], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            <motion.div
              className="absolute h-20 w-20 rounded-full border-4 border-transparent border-t-aqua border-r-accent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
            />
            <motion.span
              className="font-display text-sm tracking-[0.35em] text-white"
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            >
              LOAD
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Loader;
