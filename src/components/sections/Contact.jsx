import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiSend } from 'react-icons/fi';
import { developer } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData(initialForm);
  };

  return (
    <section id="contact" className="relative">
      <div className="section-shell">
        <div className="glass-card overflow-hidden p-8 md:p-10">
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something thoughtful, responsive, and user-focused."
            description="I’m open to internships, junior frontend roles, freelance opportunities, and collaborative projects where I can contribute and keep growing."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <a href={`mailto:${developer.email}`} className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/10 p-5">
                <FiMail className="text-xl text-aqua" />
                <div>
                  <p className="text-sm text-slate-400">Email</p>
                  <p className="text-white">{developer.email}</p>
                </div>
              </a>
              <a href={`tel:${developer.phone}`} className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/10 p-5">
                <FiPhone className="text-xl text-accent" />
                <div>
                  <p className="text-sm text-slate-400">Phone</p>
                  <p className="text-white">{developer.phone}</p>
                </div>
              </a>
              <a href={developer.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/10 p-5">
                <FiLinkedin className="text-xl text-sky-300" />
                <div>
                  <p className="text-sm text-slate-400">LinkedIn</p>
                  <p className="text-white">linkedin.com/in/aarav-sharma-dev</p>
                </div>
              </a>
              <a href={developer.github} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/10 p-5">
                <FiGithub className="text-xl text-white" />
                <div>
                  <p className="text-sm text-slate-400">GitHub</p>
                  <p className="text-white">github.com/aarav-sharma-dev</p>
                </div>
              </a>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              onSubmit={handleSubmit}
              className="rounded-[30px] border border-white/10 bg-slate-950/50 p-6 md:p-8"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">Your Name</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-aqua"
                    placeholder="Enter your name"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">Email Address</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-aqua"
                    placeholder="Enter your email"
                  />
                </label>
              </div>
              <label className="mt-5 block">
                <span className="mb-2 block text-sm text-slate-300">Message</span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-aqua"
                  placeholder="Tell me about your project or opportunity"
                />
              </label>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" className="btn-primary gap-2">
                  Send Message
                  <FiSend />
                </button>
                {submitted && <p className="text-sm text-emerald-300">Thanks! Your message has been noted.</p>}
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
