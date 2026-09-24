import { useEffect, useState } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { motion } from 'framer-motion';
import { navLinks } from '../../data/portfolioData';

function Navbar({ isLightMode, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (targetId) => {
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        isScrolled ? 'px-4 pt-3' : 'px-0 pt-0'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-5 py-4 md:px-7 ${
          isScrolled
            ? 'border-white/10 bg-slate-950/70 shadow-lg shadow-black/20 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 font-display text-lg font-semibold tracking-[0.2em] text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-aqua via-sky-400 to-accent text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/25 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            V
          </span>
          VISHNU
        </button>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="group relative text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-aqua to-accent transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:border-aqua/50"
          >
            {isLightMode ? 'Dark' : 'Light'} Mode
          </button>
          <button type="button" onClick={() => handleNavClick('contact')} className="btn-primary">
            Hire Me
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="rounded-full border border-white/10 bg-white/10 p-2 text-white lg:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
        </button>
      </nav>

      {isOpen && (
        <div className="mx-4 mt-3 rounded-[28px] border border-white/10 bg-slate-950/90 p-5 shadow-xl shadow-black/30 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="text-left text-sm font-medium text-slate-200"
              >
                {link.label}
              </button>
            ))}
            <button type="button" onClick={onToggleTheme} className="btn-secondary">
              Switch to {isLightMode ? 'Dark' : 'Light'} Mode
            </button>
          </div>
        </div>
      )}
    </motion.header>
  );
}

export default Navbar;
