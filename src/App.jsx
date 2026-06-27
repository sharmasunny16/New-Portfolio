import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import EducationExperience from './components/EducationExperience';
import GithubStats from './components/GithubStats';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import ScrollToTop from './components/ScrollToTop';
import CursorGlow from './components/CursorGlow';
import ParticleBackground from './components/ParticleBackground';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light-mode');
      document.documentElement.classList.remove('light');
    } else {
      document.body.classList.add('light-mode');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!loading && (
        <div className="relative min-h-screen">
          <ParticleBackground darkMode={darkMode} />
          <CursorGlow />
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <EducationExperience />
            <GithubStats />
            <Contact />
          </main>

          <div className="relative z-10">
            <Footer />
          </div>

          <ScrollToTop />
        </div>
      )}
    </>
  );
}
