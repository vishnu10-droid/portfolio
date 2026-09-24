import { motion } from 'framer-motion';
import { developer } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

function About() {
  return (
    <section id="about" className="relative">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="relative overflow-hidden rounded-[34px] border border-white/10 bg-slate-950/50 p-5 shadow-glow"
        >
          <div className="absolute left-6 top-6 h-24 w-24 rounded-full bg-aqua/20 blur-3xl" />
          <div className="absolute bottom-6 right-6 h-28 w-28 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative rounded-[28px] bg-gradient-to-br from-aqua/20 via-slate-900 to-accent/20 p-4">
            <img
              src="/images/vishnu-profile.png"
              alt={`${developer.name} portrait`}
              className="h-full min-h-[440px] w-full rounded-[22px] object-cover object-top"
            />
            <div className="absolute bottom-8 left-8 rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Based In</p>
              <p className="mt-2 text-sm font-semibold text-white">{developer.location}</p>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col justify-center">
          <SectionHeading
            eyebrow="About Me"
            title="Curious, creative, and focused on making interfaces feel clear, smooth, and memorable."
            description="I am a fresher frontend developer who enjoys translating ideas into responsive, interactive web experiences. I care about clean structure, visual polish, and building interfaces that feel modern without losing usability."
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-8 grid gap-4 md:grid-cols-2"
          >
            <div className="glass-card relative overflow-hidden p-5">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent" />
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Career Goal</p>
              <p className="mt-3 text-slate-200">
                Join a product-focused team as a frontend developer and grow through real user-facing challenges.
              </p>
            </div>
            <div className="glass-card relative overflow-hidden p-5">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Skills Summary</p>
              <p className="mt-3 text-slate-200">
                Strong in React, Tailwind, responsive layouts, JavaScript fundamentals, and clean component structure.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-6 rounded-[30px] border border-white/10 bg-gradient-to-r from-slate-950/80 via-slate-900/70 to-slate-950/80 p-6"
          >
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Approach</p>
                <p className="mt-2 text-white">Design-aware development with responsive thinking from the start.</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Strength</p>
                <p className="mt-2 text-white">Turning simple ideas into interfaces with better motion and visual depth.</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Next Step</p>
                <p className="mt-2 text-white">Grow through internships, real product work, and collaborative frontend teams.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
