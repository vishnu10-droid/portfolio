import { motion } from 'framer-motion';

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'items-start';

  return (
    <motion.div
      className={`flex max-w-3xl flex-col ${alignment}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6 }}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-aqua/30 bg-gradient-to-r from-aqua/15 via-sky-400/10 to-accent/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-aqua shadow-[0_0_24px_rgba(34,211,238,0.15)]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua" />
        </span>
        {eyebrow}
      </span>
      <h2 className="section-title mt-5">
        {title}
      </h2>
      <div className="mt-4 h-1 w-24 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full w-full origin-left rounded-full bg-gradient-to-r from-aqua via-sky-400 to-accent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        />
      </div>
      <p className="section-copy mt-4">{description}</p>
    </motion.div>
  );
}

export default SectionHeading;
