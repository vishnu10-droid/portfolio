import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiStar } from 'react-icons/fi';
import { developer, githubHighlights } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

function GithubShowcase() {
  return (
    <section className="relative">
      <div className="section-shell">
        <div className="glass-card overflow-hidden p-8 md:p-10">
          <SectionHeading
            eyebrow="GitHub"
            title="Open-source learning, public experiments, and code that keeps evolving."
            description="My GitHub is where I document progress, explore ideas, and practice building interfaces with cleaner architecture and better polish each time."
          />

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={developer.github} target="_blank" rel="noreferrer" className="btn-primary gap-2">
              <FiGithub />
              Visit GitHub Profile
            </a>
            <p className="text-sm text-slate-400">Sharing projects, UI labs, and frontend practice repositories.</p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {githubHighlights.map((repo, index) => (
              <motion.a
                key={repo.name}
                href={repo.link}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-[26px] border border-white/10 bg-white/10 p-6 transition duration-300 hover:-translate-y-2 hover:border-aqua/30"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl text-white">{repo.name}</h3>
                  <FiArrowUpRight className="text-slate-400" />
                </div>
                <p className="mt-4 leading-7 text-slate-300">{repo.description}</p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-sm text-slate-200">
                  <FiStar className="text-gold" />
                  {repo.stars} stars
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GithubShowcase;
