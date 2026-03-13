import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Code2, Layers, Cpu, Flame, Database, GitBranch, Globe, Palette,
  Blocks, Zap,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

/* ── Skill data with icons ── */
const skills = [
  { name: 'React.js', level: 90, icon: <Layers size={16} />, color: 'from-cyan-500 to-blue-500', glow: 'rgba(34,211,238,0.5)' },
  { name: 'JavaScript', level: 85, icon: <Zap size={16} />, color: 'from-yellow-400 to-orange-500', glow: 'rgba(251,191,36,0.5)' },
  { name: 'HTML5', level: 95, icon: <Globe size={16} />, color: 'from-orange-400 to-red-500', glow: 'rgba(251,146,60,0.5)' },
  { name: 'CSS3', level: 90, icon: <Palette size={16} />, color: 'from-blue-400 to-indigo-500', glow: 'rgba(96,165,250,0.5)' },
  { name: 'Tailwind CSS', level: 90, icon: <Code2 size={16} />, color: 'from-sky-400 to-cyan-500', glow: 'rgba(56,189,248,0.5)' },
  { name: 'Bootstrap', level: 85, icon: <Blocks size={16} />, color: 'from-purple-500 to-violet-500', glow: 'rgba(168,85,247,0.5)' },
  { name: 'Material UI', level: 80, icon: <Cpu size={16} />, color: 'from-blue-500 to-cyan-400', glow: 'rgba(59,130,246,0.5)' },
  { name: 'Firebase', level: 75, icon: <Flame size={16} />, color: 'from-amber-400 to-orange-500', glow: 'rgba(245,158,11,0.5)' },
  { name: 'Git/GitHub', level: 85, icon: <GitBranch size={16} />, color: 'from-gray-400 to-slate-400', glow: 'rgba(148,163,184,0.5)' },
  { name: 'Web3 Basics', level: 70, icon: <Database size={16} />, color: 'from-emerald-400 to-teal-500', glow: 'rgba(52,211,153,0.5)' },
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const { isDark } = useTheme();

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-24 relative overflow-hidden ${isDark ? 'bg-[#070b14]' : 'bg-slate-50'}`}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[600px] h-[600px] top-0 right-1/4 bg-cyan-600/[0.03] rounded-full blur-[120px]" />
        <div className="absolute w-[400px] h-[400px] bottom-0 left-1/4 bg-purple-600/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-5 ${
            isDark ? 'bg-cyan-500/5 border-cyan-500/15 text-cyan-400' : 'bg-cyan-50 border-cyan-200 text-cyan-600'
          }`}>
            <Code2 size={14} />
            <span className="text-sm font-medium tracking-wide">Tech Stack</span>
          </div>
          <h2 className={`text-4xl sm:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Skills & Technologies
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6" />
          <p className={`text-base sm:text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400/80' : 'text-gray-500'}`}>
            Constantly learning and expanding my skillset to stay current with the latest web development technologies.
          </p>
        </motion.div>

        {/* Skill bars grid */}
        <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className={`group relative rounded-2xl overflow-hidden transition-all duration-500 ${
                isDark
                  ? 'bg-[rgba(15,23,42,0.6)] backdrop-blur-xl border border-white/[0.06] hover:border-cyan-400/20 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(34,211,238,0.06)]'
                  : 'bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1'
              }`}
            >
              {/* Neon hover glow */}
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-cyan-500/0 via-blue-500/0 to-cyan-500/0 group-hover:from-cyan-500/10 group-hover:via-blue-500/10 group-hover:to-cyan-500/10 blur-xl transition-all duration-700 opacity-0 group-hover:opacity-100" />

              {/* Top accent */}
              <div className={`h-[1px] w-full bg-gradient-to-r from-transparent to-transparent bg-[length:200%_100%] group-hover:via-cyan-400/40`}
                style={{ backgroundImage: `linear-gradient(to right, transparent, rgba(34,211,238,0.4), transparent)`, opacity: 0.6 }}
              />

              <div className="relative z-10 p-5">
                {/* Header row */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {/* Icon badge */}
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${skill.color} bg-opacity-10 text-white opacity-80`}
                      style={{ background: `linear-gradient(135deg, ${skill.glow.replace('0.5', '0.2')}, ${skill.glow.replace('0.5', '0.1')})` }}
                    >
                      {skill.icon}
                    </div>
                    <h3 className={`font-bold text-base ${isDark ? 'text-white/90' : 'text-gray-900'}`}>
                      {skill.name}
                    </h3>
                  </div>
                  {/* Percentage badge */}
                  <span className={`text-sm font-bold px-2.5 py-0.5 rounded-full ${
                    isDark ? 'bg-white/[0.05] text-cyan-400' : 'bg-gray-100 text-blue-600'
                  }`}>
                    {skill.level}%
                  </span>
                </div>

                {/* Progress track */}
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-white/[0.06]' : 'bg-gray-100'}`}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1.2, delay: index * 0.07 + 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className={`h-full rounded-full bg-gradient-to-r ${skill.color} relative`}
                    style={{ boxShadow: isInView ? `0 0 8px ${skill.glow}, 0 0 16px ${skill.glow.replace('0.5', '0.2')}` : 'none' }}
                  >
                    {/* Moving shimmer on bar */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
