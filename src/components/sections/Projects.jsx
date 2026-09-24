import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import { projects } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

function ProjectCard({ project, index }) {
  const [imgSrc, setImgSrc] = useState(project.image);
  const number = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/60 backdrop-blur-xl transition-colors duration-300 hover:border-aqua/40 hover:shadow-[0_24px_70px_rgba(34,211,238,0.18)]"
    >
      {/* Top glow line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
        </span>
        <span className="ml-2 flex-1 truncate rounded-full bg-slate-950/70 px-3 py-1 text-[11px] tracking-wide text-slate-400">
          {project.domain || project.live}
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Live
        </span>
      </div>

      {/* Preview image */}
      <a
        href={project.live}
        target="_blank"
        rel="noreferrer"
        className="relative block h-60 overflow-hidden md:h-64"
      >
        <motion.img
          src={imgSrc}
          alt={`${project.title} front page preview`}
          loading="lazy"
          onError={() => {
            if (project.fallback && imgSrc !== project.fallback) setImgSrc(project.fallback);
          }}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

        {/* Hover overlay CTA */}
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 opacity-0 backdrop-blur-0 transition-all duration-500 group-hover:bg-slate-950/45 group-hover:opacity-100">
          <span className="inline-flex translate-y-3 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-xl transition-transform duration-500 group-hover:translate-y-0">
            <FiArrowUpRight className="text-base" />
            Visit Live Site
          </span>
        </div>

        {/* Index badge */}
        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-slate-950/70 px-3 py-1 font-display text-xs tracking-[0.25em] text-white backdrop-blur-md">
          {number}
        </span>
      </a>

      {/* Body */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl leading-snug text-white transition-colors duration-300 group-hover:text-aqua">
            {project.title}
          </h3>
        </div>
        <p className="mt-3 leading-7 text-slate-300">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="rounded-full border border-aqua/20 bg-gradient-to-r from-aqua/15 to-sky-400/10 px-3 py-1 text-xs font-medium text-aqua"
            >
              {item}
            </motion.span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={project.github} target="_blank" rel="noreferrer" className="btn-secondary gap-2">
            <FiGithub />
            GitHub
          </a>
          <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary gap-2">
            <FiExternalLink />
            Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function Projects() {
  return (
    <section id="projects" className="relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Real websites, live on the web — hover any preview to visit."
          description="Each card shows the actual front page of the deployed site. Click the preview or Live Demo to open the real website."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
