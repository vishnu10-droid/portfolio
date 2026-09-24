import { motion } from 'framer-motion';
import { skillGroups } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

function Skills() {
  return (
    <section id="skills" className="relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title="A frontend stack focused on clean code, responsive design, and modern UI delivery."
          description="These are the tools and strengths I lean on to build user interfaces that look polished, feel fast, and adapt smoothly across devices."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-2">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: groupIndex * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-card card-lift group relative overflow-hidden p-6 md:p-7"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-display text-2xl text-white">{group.title}</h3>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-300">
                  {group.skills.length} skills
                </span>
              </div>

              <div className="space-y-5">
                {group.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div key={skill.name} className="card-lift rounded-3xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-aqua/30">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <motion.div
                            whileHover={{ rotate: 8, scale: 1.08 }}
                            className="rounded-2xl border border-white/10 bg-gradient-to-br from-aqua/20 to-accent/20 p-3 shadow-[0_0_18px_rgba(34,211,238,0.12)]"
                          >
                            <Icon className={`text-2xl ${skill.color}`} />
                          </motion.div>
                          <div>
                            <p className="font-semibold text-white">{skill.name}</p>
                            <p className="text-sm text-slate-400">Practical project experience</p>
                          </div>
                        </div>
                        <span className="text-sm font-semibold text-aqua">{skill.level}%</span>
                      </div>
                      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-aqua via-sky-400 to-accent"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                        >
                          <span className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                        </motion.div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
