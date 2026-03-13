import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Button } from './ui/Button';

/* ── Typewriter hook ── */
const roles = [
  'Frontend Developer',
  'React Specialist',
  'Web3 Builder',
  'UI/UX Enthusiast',
  'Open Source Contributor',
];

function useTypewriter(words: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const current = words[wordIdx];
    if (!deleting && charIdx < current.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplay(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, speed);
    } else if (!deleting && charIdx === current.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplay(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      }, speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(timeoutRef.current);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

/* ── Floating orbs ── */
const Orb = ({ className }: { className: string }) => (
  <div className={`absolute rounded-full blur-[120px] opacity-25 animate-float pointer-events-none ${className}`} />
);

/* ── Particle dots ── */
const FloatingParticles = () => {
  const [particles] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 8,
    }))
  );
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-cyan-400/30"
          style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.1, 0.5, 0.1] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
};

/* ── Social link ── */
const SocialLink = ({
  href,
  icon,
  label,
  isDark,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  isDark: boolean;
}) => (
  <motion.a
    href={href}
    target={href.startsWith('mailto') ? undefined : '_blank'}
    rel="noopener noreferrer"
    aria-label={label}
    whileHover={{ scale: 1.15, y: -3 }}
    whileTap={{ scale: 0.9 }}
    className={`p-3 rounded-xl border transition-all duration-300 ${
      isDark
        ? 'text-gray-400 border-white/[0.08] hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-cyan-500/10 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]'
        : 'text-gray-500 border-black/10 hover:text-blue-500 hover:border-blue-400/30 hover:bg-blue-500/10'
    }`}
  >
    {icon}
  </motion.a>
);

const Hero = () => {
  const typedRole = useTypewriter(roles);
  const { isDark } = useTheme();

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center justify-center relative overflow-hidden ${
        isDark ? 'bg-[#070b14]' : 'bg-gradient-to-br from-[#f0f4ff] via-[#e8eeff] to-[#f0f4ff]'
      }`}
    >
      {/* Background dots */}
      <div className="absolute inset-0 dot-grid opacity-60" />

      {/* Orbs */}
      <Orb className="w-[600px] h-[600px] -top-60 -left-60 bg-cyan-500" />
      <Orb className="w-[500px] h-[500px] -bottom-40 -right-40 bg-blue-600" />
      <Orb className="w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-purple-600 opacity-10" />

      {/* Floating particles */}
      <FloatingParticles />

      {/* Scanline effect */}
      {isDark && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
          <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)' }} />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div className="text-center">
          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
              <Sparkles size={14} className="animate-pulse" />
              <span>Available for new opportunities</span>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </div>
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`text-lg font-medium mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}
          >
            Hi there, I'm
          </motion.p>

          {/* Name — gradient animated */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-6xl sm:text-7xl lg:text-8xl font-black mb-4 leading-tight"
          >
            <span className="gradient-text">Agam Kakkar</span>
          </motion.h1>

          {/* Typewriter role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className={`text-2xl sm:text-3xl lg:text-4xl font-semibold mb-6 min-h-[1.2em] flex items-center justify-center gap-2 ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            <span>{typedRole}</span>
            <span className="typewriter-cursor" />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className={`text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}
          >
            Building modern, responsive, and scalable web applications with a passion for great user experiences.
          </motion.p>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="flex justify-center gap-3 mb-10"
          >
            <SocialLink href="https://github.com/OfficialAgamKakkar" icon={<Github size={22} />} label="GitHub" isDark={isDark} />
            <SocialLink href="https://linkedin.com" icon={<Linkedin size={22} />} label="LinkedIn" isDark={isDark} />
            <SocialLink href="mailto:officialagamkakkar@gmail.com" icon={<Mail size={22} />} label="Email" isDark={isDark} />
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Button
              variant="glow"
              size="lg"
              onClick={() => scrollTo('#contact')}
            >
              <Mail size={18} />
              Get In Touch
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollTo('#projects')}
            >
              View My Work
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={() => scrollTo('#about')}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className={`flex flex-col items-center gap-1 ${isDark ? 'text-gray-500' : 'text-gray-400'} hover:text-cyan-400 transition-colors duration-300`}
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <ArrowDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
