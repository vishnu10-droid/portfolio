import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import About from './components/sections/About';
import Certifications from './components/sections/Certifications';
import Contact from './components/sections/Contact';
import Education from './components/sections/Education';
import GithubShowcase from './components/sections/GithubShowcase';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Loader from './components/ui/Loader';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('light-mode', isLightMode);
  }, [isLightMode]);

  return (
    <>
      <Loader isLoading={isLoading} />
      <div
        className={`min-h-screen transition-colors duration-500 ${
          isLightMode ? 'bg-transparent text-slate-900' : 'bg-transparent text-fog'
        }`}
      >
        <Navbar isLightMode={isLightMode} onToggleTheme={() => setIsLightMode((current) => !current)} />
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoading ? 0 : 1 }}
          transition={{ duration: 0.8 }}
        >
          <Hero />
          <About />
          <Skills />
          <Projects />
          <GithubShowcase />
          <Education />
          <Certifications />
          <Contact />
        </motion.main>
        <Footer />
      </div>
    </>
  );
}

export default App;
