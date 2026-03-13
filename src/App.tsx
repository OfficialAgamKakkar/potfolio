import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import OpeningZoomAnimation from './components/OpeningZoomAnimation';
import { ThemeProvider } from './context/ThemeContext';
import { ScrollProgress } from './components/ui/ScrollProgress';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  const [showAnimation, setShowAnimation] = useState(true);

  return (
    <>
      <AnimatePresence>
        {showAnimation && (
          <OpeningZoomAnimation onComplete={() => setShowAnimation(false)} />
        )}
      </AnimatePresence>
      <ThemeProvider>
        <div className="min-h-screen bg-[#070b14] dark:bg-[#070b14] text-gray-100 relative">
          <ScrollProgress />
          <Navigation />
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </div>
      </ThemeProvider>
    </>
  );
}

export default App;
