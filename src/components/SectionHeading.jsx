import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className={`flex flex-col gap-3 mb-10 ${alignment}`}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-semibold text-slate-50">{title}</h2>
      {description ? <p className="max-w-2xl text-sm sm:text-base text-slate-400">{description}</p> : null}
    </motion.div>
  );
}
