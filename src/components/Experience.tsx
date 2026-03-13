import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Briefcase, ChevronDown, ChevronUp, Terminal, Building2, Calendar } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

/* ─── Floating Particles ─── */
const Particles = () => {
  const [particles] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
    }))
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-blue-400/20"
          style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%` }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

/* ─── Data ─── */
interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  build_report: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: 'Frontend Developer',
    company: 'Freelancer',
    period: 'Present',
    summary:
      'Developed modern responsive web interfaces using React.js and Tailwind CSS. Converted design mockups into scalable UI components and optimized performance for better user experience.',
    build_report: [
      'Built responsive landing pages using React.js',
      'Implemented Tailwind CSS utility-first design system',
      'Converted Figma/Design mockups into production-ready UI',
      'Optimized layout responsiveness across devices',
    ],
  },
  {
    role: 'Frontend Intern',
    company: 'Ethreol Softtech Pvt Ltd',
    period: 'Internship',
    summary:
      'Worked on production-level React applications and implemented Firebase integrations for real-time data synchronization.',
    build_report: [
      'Developed UI components using React.js',
      'Integrated Firebase for real-time updates',
      'Improved application performance and data handling',
      'Collaborated with development team for feature delivery',
    ],
  },
  {
    role: 'Web3 React Developer Intern',
    company: 'BlockOn Ventures',
    period: 'Internship',
    summary:
      'Developed Web3-based React applications and integrated crypto wallet functionality for decentralized platforms.',
    build_report: [
      'Built Web3 interfaces using React',
      'Integrated crypto wallet authentication',
      'Implemented blockchain event features',
      'Contributed to Malaysia Blockchain Week & India Blockchain Week projects',
    ],
  },
  {
    role: 'YouTube Thumbnail Designer',
    company: 'GenZway',
    period: 'Creative Work',
    summary:
      'Designed engaging YouTube thumbnails and visual assets to increase viewer engagement and CTR.',
    build_report: [
      'Designed high-conversion YouTube thumbnails',
      'Edited images and optimized visual layout',
      'Created engaging video visual concepts',
      'Improved viewer engagement metrics',
    ],
  },
  {
    role: 'Academic Counselor',
    company: 'CollegeDekho',
    period: 'Professional Role',
    summary:
      'Guided students through admission processes and provided academic counseling for higher education programs.',
    build_report: [
      'Guided students for UG/PG admissions',
      'Provided telephonic academic counseling',
      'Managed student queries and application guidance',
      'Assisted in college selection and admission process',
    ],
  },
];

const periodConfig: Record<string, { badge: string; dot: string; glow: string }> = {
  Present: {
    badge: 'text-green-300 bg-green-500/10 border-green-400/30 shadow-green-500/10',
    dot: 'bg-green-400',
    glow: 'shadow-[0_0_12px_rgba(74,222,128,0.6)]',
  },
  Internship: {
    badge: 'text-blue-300 bg-blue-500/10 border-blue-400/30 shadow-blue-500/10',
    dot: 'bg-blue-400',
    glow: 'shadow-[0_0_12px_rgba(96,165,250,0.6)]',
  },
  'Creative Work': {
    badge: 'text-purple-300 bg-purple-500/10 border-purple-400/30 shadow-purple-500/10',
    dot: 'bg-purple-400',
    glow: 'shadow-[0_0_12px_rgba(192,132,252,0.6)]',
  },
  'Professional Role': {
    badge: 'text-amber-300 bg-amber-500/10 border-amber-400/30 shadow-amber-500/10',
    dot: 'bg-amber-400',
    glow: 'shadow-[0_0_12px_rgba(251,191,36,0.6)]',
  },
};

/* ─── Shared Glass Card ─── */
const GlassCard = ({
  children,
  className = '',
  index = 0,
  isInView = false,
  direction = 'left',
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
  isInView?: boolean;
  direction?: 'left' | 'right' | 'up';
}) => {
  const xOffset = direction === 'left' ? -60 : direction === 'right' ? 60 : 0;
  const yOffset = direction === 'up' ? 40 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: xOffset, y: yOffset }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: 0.1 + index * 0.12,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={`group relative ${className}`}
    >
      {/* Neon glow on hover */}
      <div
        className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-blue-500/0 via-cyan-500/0 to-blue-500/0 
                    group-hover:from-blue-500/20 group-hover:via-cyan-500/20 group-hover:to-blue-500/20 
                    blur-xl transition-all duration-700 opacity-0 group-hover:opacity-100"
      />

      {/* Card body */}
      <div
        className="relative h-full rounded-2xl overflow-hidden
                    bg-[rgba(15,23,42,0.6)] backdrop-blur-xl
                    border border-white/[0.06]
                    hover:border-cyan-400/20
                    hover:shadow-[0_0_30px_rgba(34,211,238,0.08)]
                    hover:-translate-y-1 hover:scale-[1.01]
                    transition-all duration-500"
      >
        {/* Top neon accent line */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
        {children}
      </div>
    </motion.div>
  );
};

/* ─── Experience Card Content ─── */
const ExperienceCardContent = ({
  exp,
  defaultExpanded = false,
}: {
  exp: ExperienceItem;
  defaultExpanded?: boolean;
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const cfg = periodConfig[exp.period] || periodConfig.Internship;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-white/90 mb-1 leading-tight">{exp.role}</h3>
          <div className="flex items-center gap-2 text-gray-400">
            <Building2 size={14} className="shrink-0 text-cyan-400/60" />
            <span className="text-sm">{exp.company}</span>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${cfg.badge}`}
        >
          <Calendar size={11} />
          {exp.period}
        </span>
      </div>

      {/* Summary */}
      <p className="text-gray-400 text-sm leading-relaxed mb-4">{exp.summary}</p>

      {/* Build Report Toggle */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 
                   transition-colors duration-200 mb-2"
      >
        <Terminal size={14} />
        <span>Build Report</span>
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {/* Build Report */}
      <motion.div
        initial={false}
        animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="bg-black/30 rounded-xl border border-white/[0.04] p-4">
          <div className="flex items-center gap-1.5 mb-3 pb-2 border-b border-white/[0.06]">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
            <span className="text-gray-500 text-[10px] ml-2 font-mono">~/contributions</span>
          </div>
          <ul className="space-y-2">
            {exp.build_report.map((item, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={expanded ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
                className="flex items-start gap-2.5 text-sm"
              >
                <span className="text-cyan-400 font-mono mt-0.5 shrink-0">▸</span>
                <span className="text-gray-300/90">{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
};

/* ─── Main Component ─── */
const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [lineHeight, setLineHeight] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    if (timelineRef.current) {
      setLineHeight(timelineRef.current.scrollHeight);
    }
  }, []);

  return (
    <section id="experience" ref={ref} className={`py-24 relative overflow-hidden ${isDark ? 'bg-[#0a0e1a]' : 'bg-slate-50'}`}>
      {/* Background */}
      <Particles />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[600px] h-[600px] -top-60 -right-60 bg-blue-600/[0.04] rounded-full blur-[100px]" />
        <div className="absolute w-[500px] h-[500px] bottom-0 -left-40 bg-cyan-600/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/10 mb-5">
            <Briefcase size={14} className="text-cyan-400" />
            <span className="text-cyan-400 text-sm font-medium tracking-wide">Career Journey</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Experience</h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6" />
          <p className="text-gray-400/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Frontend Developer with experience in React.js, Tailwind CSS, and Web3 development.
            Skilled in building scalable user interfaces and delivering production-ready solutions.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative" ref={timelineRef}>
          {/* Center line — desktop */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.2, ease: 'easeInOut' }}
            className="hidden md:block absolute left-1/2 top-0 w-[1px] origin-top"
            style={{ height: lineHeight || '100%' }}
          >
            <div className="w-full h-full bg-gradient-to-b from-cyan-400/30 via-blue-400/20 to-transparent" />
          </motion.div>

          {/* Mobile left line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.2, ease: 'easeInOut' }}
            className="md:hidden absolute left-[11px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-cyan-400/30 via-blue-400/20 to-transparent origin-top"
          />

          <div className="space-y-10 md:space-y-14">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              const cfg = periodConfig[exp.period] || periodConfig.Internship;

              return (
                <div key={index} className="relative">
                  {/* ── Desktop Layout ── */}
                  <div className="hidden md:grid grid-cols-[1fr_auto_1fr] gap-8">
                    {/* Left card or spacer */}
                    {isEven ? (
                      <GlassCard index={index} isInView={isInView} direction="left">
                        <ExperienceCardContent exp={exp} defaultExpanded={index === 0} />
                      </GlassCard>
                    ) : (
                      <div />
                    )}

                    {/* Center dot */}
                    <div className="flex flex-col items-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: 0.2 + index * 0.12, type: 'spring', stiffness: 200 }}
                        className={`relative z-10 w-5 h-5 rounded-full ${cfg.dot} ${cfg.glow} border-[3px] border-[#0a0e1a]`}
                      >
                        {exp.period === 'Present' && (
                          <span className="absolute inset-0 rounded-full bg-green-400/30 animate-ping" />
                        )}
                      </motion.div>
                    </div>

                    {/* Right card or spacer */}
                    {!isEven ? (
                      <GlassCard index={index} isInView={isInView} direction="right">
                        <ExperienceCardContent exp={exp} defaultExpanded={false} />
                      </GlassCard>
                    ) : (
                      <div />
                    )}
                  </div>

                  {/* ── Mobile Layout ── */}
                  <div className="md:hidden relative">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.2 + index * 0.12, type: 'spring' }}
                      className={`absolute left-0 top-6 z-10 w-[22px] h-[22px] rounded-full ${cfg.dot} ${cfg.glow} border-[3px] border-[#0a0e1a]`}
                    >
                      {exp.period === 'Present' && (
                        <span className="absolute inset-0 rounded-full bg-green-400/30 animate-ping" />
                      )}
                    </motion.div>
                    <div className="pl-10">
                      <GlassCard index={index} isInView={isInView} direction="left">
                        <ExperienceCardContent exp={exp} defaultExpanded={index === 0} />
                      </GlassCard>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
