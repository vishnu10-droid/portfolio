import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight, FiCode, FiSend } from 'react-icons/fi';
import { developer, stats } from '../../data/portfolioData';

const highlightPills = ['React UI', 'Tailwind Systems', 'Motion Design', 'Responsive Web'];

function Hero() {
  const { scrollY } = useScroll();
  const yOne = useTransform(scrollY, [0, 500], [0, 110]);
  const yTwo = useTransform(scrollY, [0, 500], [0, -90]);

  const scrollToSection = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative overflow-hidden pt-28">
      <div className="absolute inset-0 opacity-40">
        <motion.div
          style={{ y: yOne }}
          className="aurora-blob left-[8%] top-24 h-64 w-64 animate-pulseSoft bg-aqua/20"
        />
        <motion.div
          style={{ y: yTwo }}
          className="aurora-blob right-[6%] top-48 h-72 w-72 animate-pulseSoft bg-accent/20"
        />
        <div className="aurora-blob left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 animate-float bg-sky-500/10" />
        <div className="noise-overlay absolute inset-0" />
      </div>

      <div className="section-shell grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:py-28">
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for work · Frontend developer crafting premium interfaces
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.05 }}
            className="max-w-4xl font-display text-5xl font-semibold leading-[0.95] text-white md:text-6xl xl:text-7xl"
          >
            Designing
            <span className="animated-gradient-text mt-2 block">
              dynamic frontend
            </span>
            <span className="mt-2 block text-white/95">
              experiences for <span className="text-aqua">{developer.name}</span>
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl"
          >
            {developer.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            {highlightPills.map((pill, i) => (
              <motion.span
                key={pill}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
                whileHover={{ scale: 1.06, y: -2 }}
                className="cursor-default rounded-full border border-aqua/20 bg-gradient-to-r from-aqua/10 to-accent/10 px-4 py-2 text-sm font-medium text-slate-100 shadow-[0_0_20px_rgba(34,211,238,0.08)] backdrop-blur transition-colors hover:border-aqua/50"
              >
                {pill}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <button type="button" onClick={() => scrollToSection('projects')} className="btn-primary gap-2">
              View Projects
              <FiArrowRight />
            </button>
            <button type="button" onClick={() => scrollToSection('contact')} className="btn-secondary gap-2">
              Contact Me
              <FiSend />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28 }}
            className="mt-12 grid gap-4 sm:grid-cols-3"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.08 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card card-lift relative overflow-hidden p-5"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent" />
                <p className="text-gradient text-2xl font-bold">{stat.value}</p>
                <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="relative z-10"
        >
          <div className="relative mx-auto max-w-lg">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel-strong mesh-bg relative overflow-hidden rounded-[38px] p-5"
            >
              <div className="absolute inset-5 rounded-[30px] border border-white/10 bg-grid bg-[size:34px_34px] opacity-20" />
              <div className="absolute -left-8 top-12 z-20 rounded-2xl border border-white/10 bg-slate-900/75 px-4 py-3 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Focus</p>
                <p className="mt-2 font-semibold text-white">React + UI Craft</p>
              </div>
              <div className="absolute -right-5 bottom-14 z-20 rounded-2xl border border-white/10 bg-slate-900/75 px-4 py-3 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Goal</p>
                <p className="mt-2 font-semibold text-white">Build products people enjoy</p>
              </div>
              <div className="absolute right-6 top-6 z-20 rounded-2xl border border-aqua/20 bg-aqua/10 px-4 py-3 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.35em] text-aqua/80">Role</p>
                <p className="mt-2 font-semibold text-white">{developer.title}</p>
              </div>

              <div className="relative z-10 overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
                <div className="grid gap-6 p-4 md:p-6">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>

                  <div className="rounded-[26px] bg-gradient-to-br from-aqua/40 via-transparent to-accent/40 p-[2px]">
                    <div className="overflow-hidden rounded-[24px] bg-gradient-to-br from-slate-950 to-slate-800">
                      <img
                        src="/images/vishnu-profile.png"
                        alt={`${developer.name} profile`}
                        className="h-[440px] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/10 bg-black/30 p-4">
                    <div className="mb-3 flex items-center gap-2 text-aqua">
                      <FiCode />
                      <span className="text-sm font-semibold">Current mindset</span>
                    </div>
                    <div className="space-y-2 font-mono text-sm text-slate-300">
                      <p>{'const developer = "Vishnu Kushwaha";'}</p>
                      <p>{'const stack = ["React", "Tailwind", "JavaScript"];'}</p>
                      <p className="text-white">{'const goal = "Ship elegant user experiences";'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-6 left-6 z-30 rounded-[24px] border border-white/10 bg-slate-950/80 px-5 py-4 backdrop-blur-xl"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Creative edge</p>
              <p className="mt-2 text-sm font-semibold text-white">Interactive layouts + clean structure</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
