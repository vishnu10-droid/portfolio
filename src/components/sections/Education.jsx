import { motion } from 'framer-motion';
import { education } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

function Education() {
  return (
    <section id="education" className="relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Education"
          title="A learning path built through coursework, guided training, and consistent practice."
          description="This journey combines formal study and self-driven development, helping me build confidence in frontend foundations and real project execution."
        />

        <div className="relative mt-12 space-y-8 before:absolute before:left-[15px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-aqua before:via-slate-500 before:to-transparent md:before:left-1/2">
          {education.map((item, index) => (
            <motion.div
              key={`${item.title}-${item.year}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={`relative md:grid md:grid-cols-2 md:gap-10 ${
                index % 2 === 0 ? '' : 'md:[&>div:first-child]:order-2'
              }`}
            >
              <div className="hidden md:block" />
              <div className="relative pl-12 md:pl-0">
                <span className="absolute left-0 top-6 h-8 w-8 rounded-full border-4 border-slate-950 bg-aqua shadow-[0_0_0_6px_rgba(34,211,238,0.12)] md:left-1/2 md:-translate-x-1/2" />
                <div className="glass-card p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-aqua/85">{item.year}</p>
                  <h3 className="mt-3 font-display text-2xl text-white">{item.title}</h3>
                  <p className="mt-2 text-slate-300">{item.institution}</p>
                  <p className="mt-4 leading-7 text-slate-300">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
