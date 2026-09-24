import {
  FaBootstrap,
  FaCss3Alt,
  FaFigma,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJsSquare,
  FaReact,
} from 'react-icons/fa';
import { RiCodeSSlashLine, RiLayoutGridFill } from 'react-icons/ri';
import { SiTailwindcss } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export const developer = {
  name: 'Vishnu Kushwaha',
  title: 'Frontend Developer',
  tagline:
    'I build polished, responsive web experiences with React, clean UI systems, and thoughtful interaction design.',
  email: 'vishnukush10@gmail.com',
  phone: '+91 6395038674',
  location: 'Agra, India',
  github: 'https://github.com/vishnu10-droid',
  linkedin: 'https://www.linkedin.com/in/vishukushwah',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: '12+', label: 'Mini projects built' },
  { value: '6', label: 'Core frontend tools' },
  { value: '100%', label: 'Responsive-first mindset' },
];

export const skillGroups = [
  {
    title: 'Core Skills',
    skills: [
      { name: 'HTML5', level: 92, icon: FaHtml5, color: 'text-orange-400' },
      { name: 'CSS3', level: 90, icon: FaCss3Alt, color: 'text-sky-400' },
      { name: 'JavaScript (ES6)', level: 88, icon: FaJsSquare, color: 'text-yellow-300' },
    ],
  },
  {
    title: 'Frameworks / Libraries',
    skills: [
      { name: 'React.js', level: 86, icon: FaReact, color: 'text-cyan-300' },
      { name: 'Tailwind CSS', level: 90, icon: SiTailwindcss, color: 'text-cyan-200' },
      { name: 'Bootstrap', level: 80, icon: FaBootstrap, color: 'text-violet-300' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', level: 82, icon: FaGitAlt, color: 'text-orange-300' },
      { name: 'GitHub', level: 84, icon: FaGithub, color: 'text-white' },
      { name: 'VS Code', level: 93, icon: VscVscode, color: 'text-blue-300' },
      { name: 'Figma', level: 78, icon: FaFigma, color: 'text-pink-300' },
    ],
  },
  {
    title: 'Other Skills',
    skills: [
      { name: 'Responsive Design', level: 92, icon: RiLayoutGridFill, color: 'text-emerald-300' },
      { name: 'API Integration', level: 76, icon: RiCodeSSlashLine, color: 'text-amber-300' },
      { name: 'UI/UX Basics', level: 79, icon: FaFigma, color: 'text-rose-300' },
    ],
  },
];

export const projects = [
  {
    title: 'Portfolio Website',
    description:
      'A sleek personal portfolio with motion-driven storytelling, smooth anchor navigation, and responsive sections.',
    image:
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fsoftwaredevelopment-chi.vercel.app%2F?w=1200',
    fallback: '/images/project-portfolio.svg',
    domain: 'softwaredevelopment-chi.vercel.app',
    tech: ['React', 'Tailwind', 'Framer Motion'],
    github: 'https://github.com/vishnu10-droid/portfolio-website',
    live: 'https://softwaredevelopment-chi.vercel.app/',
  },
  {
    title: 'Babaji Herbal - Ayurvedic Store',
    description:
      'Ayurvedic & herbal products e-commerce store with product catalog, cart flows, Razorpay checkout and a clean green-themed storefront.',
    image:
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Ffrontend-tau-amber-fcjg2ssata.vercel.app%2F?w=1200',
    fallback: '/images/project-commerce.svg',
    domain: 'frontend-tau-amber-fcjg2ssata.vercel.app',
    tech: ['React', 'Tailwind', 'Razorpay', 'E-commerce'],
    github: 'https://github.com/vishnu10-droid',
    live: 'https://frontend-tau-amber-fcjg2ssata.vercel.app/',
  },
  {
    title: 'L&K Brands - Premium Footwear E-commerce',
    description:
      'Full-featured premium shoe store with category filters, product pages, bestsellers, new arrivals, cart flows, offers and a polished conversion-focused storefront.',
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Flkbrands.vercel.app%2F?w=1200',
    fallback: '/images/project-commerce.svg',
    domain: 'lkbrands.vercel.app',
    tech: ['Next.js', 'React', 'Tailwind', 'E-commerce'],
    github: 'https://github.com/vishnu10-droid',
    live: 'https://lkbrands.vercel.app/',
  },
  {
    title: 'FMS - System Management',
    description:
      'Management system dashboard (AI Scholars / FMS) for handling records, users and day-to-day operations with a clean responsive admin interface.',
    image:
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Ffms-system-managment.vercel.app%2F?w=1200',
    fallback: '/images/project-todo.svg',
    domain: 'fms-system-managment.vercel.app',
    tech: ['React', 'Tailwind', 'Management System'],
    github: 'https://github.com/vishnu10-droid',
    live: 'https://fms-system-managment.vercel.app/',
  },
];

export const githubHighlights = [
  {
    name: 'react-ui-lab',
    description: 'A playground of reusable components, layout experiments, and animated interface patterns.',
    stars: '24',
    link: 'https://github.com/vishnu10-droid/react-ui-lab',
  },
  {
    name: 'frontend-challenges',
    description: 'Collection of mini projects that sharpen JavaScript, accessibility, and responsive design skills.',
    stars: '18',
    link: 'https://github.com/vishnu10-droid/frontend-challenges',
  },
  {
    name: 'api-showcase',
    description: 'Small apps demonstrating API integration, async workflows, and loading-state handling.',
    stars: '13',
    link: 'https://github.com/vishnu10-droid/api-showcase',
  },
];

export const education = [
  {
    year: '2023 - 2026',
    title: 'B.Sc. in Computer Science',
    institution: 'City College of Technology',
    description:
      'Built a solid foundation in web development, programming fundamentals, and human-centered digital experiences.',
  },
  {
    year: '2022',
    title: 'Frontend Development Training',
    institution: 'Online Learning Track',
    description:
      'Focused on React fundamentals, component architecture, state management, and responsive UI implementation.',
  },
];

export const certifications = [
  {
    title: 'Web Development Bootcamp',
    issuer: 'Udemy',
    detail: 'Hands-on projects covering HTML, CSS, JavaScript, and full frontend workflow fundamentals.',
  },
  {
    title: 'JavaScript Certification',
    issuer: 'freeCodeCamp',
    detail: 'Strengthened ES6+, DOM manipulation, algorithmic thinking, and problem-solving confidence.',
  },
  {
    title: 'React Certification',
    issuer: 'Meta / Coursera',
    detail: 'Practiced component-driven development, hooks, state handling, and modern React patterns.',
  },
];
