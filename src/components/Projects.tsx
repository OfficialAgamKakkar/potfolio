import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Github,
  Sparkles,
  ArrowUpRight,
  Code2,
  Layers,
  ShoppingCart,
  Users,
  Shield,
} from 'lucide-react';

/* ─── Floating Particles ─── */
const Particles = () => {
  const [particles] = useState(() =>
    Array.from({ length: 15 }, (_, i) => ({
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
          className="absolute rounded-full bg-cyan-400/20"
          style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%` }}
          animate={{ y: [0, -25, 0], opacity: [0.15, 0.5, 0.15] }}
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
interface Project {
  title: string;
  description: string;
  tech: string[];
  features: string[];
  icon: React.ReactNode;
}

const projects: Project[] = [
  {
    title: 'E-commerce UI',
    description:
      'A modern e-commerce user interface with product listing, advanced filters, and shopping cart functionality. Built with a focus on user experience and responsive design.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    features: ['Product listing', 'Advanced filters', 'Cart UI', 'Responsive layout'],
    icon: <ShoppingCart size={22} />,
  },
  {
    title: 'WorkSync App',
    description:
      'A comprehensive team management dashboard for tracking projects, tasks, and team collaboration. Features real-time updates and intuitive interface design.',
    tech: ['React', 'Material UI', 'Firebase'],
    features: ['Team management', 'Task tracking', 'Real-time updates', 'Dashboard analytics'],
    icon: <Users size={22} />,
  },
  {
    title: 'Guard Sahab',
    description:
      'A secure authentication and dashboard system with role-based access control. Implements modern authentication patterns and user management features.',
    tech: ['React', 'Firebase', 'Tailwind CSS'],
    features: ['Authentication', 'User dashboard', 'Role management', 'Protected routes'],
    icon: <Shield size={22} />,
  },
];

const techColors: Record<string, string> = {
  React: 'text-cyan-300 bg-cyan-500/10 border-cyan-400/20',
  'Tailwind CSS': 'text-sky-300 bg-sky-500/10 border-sky-400/20',
  JavaScript: 'text-yellow-300 bg-yellow-500/10 border-yellow-400/20',
  'Material UI': 'text-blue-300 bg-blue-500/10 border-blue-400/20',
  Firebase: 'text-amber-300 bg-amber-500/10 border-amber-400/20',
};

/* ─── Glass Card — matches Experience section exactly ─── */
const GlassCard = ({
  children,
  className = '',
  index = 0,
  isInView = false,
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
  isInView?: boolean;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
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

    {/* Card body — identical to Experience GlassCard */}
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

/* ─── Project Card Content ─── */
const ProjectCardContent = ({ project }: { project: Project }) => (
  <div className="p-6">
    {/* Header with icon */}
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-400/10">
          {project.icon}
        </div>
        <h3 className="text-lg font-bold text-white/90">{project.title}</h3>
      </div>
      <ArrowUpRight
        size={18}
        className="text-gray-600 group-hover:text-cyan-400/60 transition-colors duration-300 mt-1"
      />
    </div>

    {/* Description */}
    <p className="text-gray-400/80 text-sm leading-relaxed mb-5">{project.description}</p>

    {/* Features */}
    <div className="mb-5">
      <div className="flex items-center gap-1.5 mb-3">
        <Sparkles size={12} className="text-gray-500" />
        <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
          Key Features
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {project.features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-2 text-sm">
            <span className="w-1 h-1 rounded-full bg-cyan-400/50" />
            <span className="text-gray-300/80">{feature}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Tech Stack */}
    <div>
      <div className="flex items-center gap-1.5 mb-3">
        <Code2 size={12} className="text-gray-500" />
        <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
          Tech Stack
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className={`px-2.5 py-1 text-[11px] font-medium rounded-lg border ${techColors[tech] || 'text-gray-400 bg-gray-500/10 border-gray-500/20'}`}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  </div>
);

/* ─── Main Component ─── */
const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="projects" ref={ref} className="py-24 relative overflow-hidden bg-[#0a0e1a]">
      {/* Background */}
      <Particles />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] top-1/3 -right-40 bg-cyan-600/[0.03] rounded-full blur-[100px]" />
        <div className="absolute w-[400px] h-[400px] bottom-0 left-1/4 bg-blue-600/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/10 mb-5">
            <Layers size={14} className="text-cyan-400" />
            <span className="text-cyan-400 text-sm font-medium tracking-wide">Portfolio</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6" />
          <p className="text-gray-400/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            A collection of projects showcasing my expertise in building modern, responsive, and
            user-friendly web applications.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <GlassCard key={project.title} index={index} isInView={isInView}>
              <ProjectCardContent project={project} />
            </GlassCard>
          ))}
        </div>

        {/* GitHub CTA — same glass style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 flex justify-center"
        >
          <div
            className="relative rounded-2xl overflow-hidden bg-[rgba(15,23,42,0.6)] backdrop-blur-xl 
                        border border-white/[0.06] hover:border-cyan-400/20 
                        hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] transition-all duration-500"
          >
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
            <div className="p-8 flex flex-col sm:flex-row items-center gap-5">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <Github size={24} className="text-gray-300" />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-white font-semibold mb-1">Want to see more?</p>
                <p className="text-gray-400/70 text-sm">
                  Check out my GitHub for additional projects
                </p>
              </div>
              <a
                href="https://github.com/OfficialAgamKakkar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium
                           text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 
                           hover:bg-cyan-500/20 hover:border-cyan-400/30 
                           hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]
                           transition-all duration-300 group"
              >
                <Github size={16} />
                <span>View Profile</span>
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
