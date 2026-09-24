import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import { certifications } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

function Certifications() {
  return (
    <section id="certifications" className="relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Certifications"
          title="Structured learning that supports hands-on frontend growth."
          description="These certifications reflect focused effort in strengthening web fundamentals, JavaScript fluency, and modern React-based interface development."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {certifications.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="glass-card p-6"
            >
              <div className="inline-flex rounded-2xl bg-gradient-to-br from-aqua/20 to-accent/20 p-4">
                <FiAward className="text-2xl text-white" />
              </div>
              <h3 className="mt-6 font-display text-2xl text-white">{item.title}</h3>
              <p className="mt-2 text-aqua">{item.issuer}</p>
              <p className="mt-4 leading-7 text-slate-300">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
