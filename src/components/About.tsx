import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Rocket, User, Layers } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const features = [
  {
    icon: <Code2 size={22} />,
    title: 'Clean Code',
    description: 'Writing maintainable and scalable code following modern best practices and design patterns.',
    color: 'from-cyan-500/20 to-blue-500/20',
    iconColor: 'text-cyan-400',
    borderColor: 'border-cyan-400/10',
  },
  {
    icon: <Palette size={22} />,
    title: 'UI/UX Design',
    description: 'Creating beautiful, intuitive interfaces that delight users and drive engagement.',
    color: 'from-purple-500/20 to-pink-500/20',
    iconColor: 'text-purple-400',
    borderColor: 'border-purple-400/10',
  },
  {
    icon: <Rocket size={22} />,
    title: 'Performance',
    description: 'Building fast, optimized web applications with excellent Core Web Vitals.',
    color: 'from-amber-500/20 to-orange-500/20',
    iconColor: 'text-amber-400',
    borderColor: 'border-amber-400/10',
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { isDark } = useTheme();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-24 relative overflow-hidden ${isDark ? 'bg-[#0a0e1a]' : 'bg-white'}`}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] top-1/4 -left-40 bg-cyan-600/[0.04] rounded-full blur-[100px]" />
        <div className="absolute w-[400px] h-[400px] bottom-0 right-1/4 bg-purple-600/[0.04] rounded-full blur-[100px]" />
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
            isDark ? 'bg-purple-500/5 border-purple-500/15 text-purple-400' : 'bg-purple-50 border-purple-200 text-purple-600'
          }`}>
            <User size={14} />
            <span className="text-sm font-medium tracking-wide">About Me</span>
          </div>
          <h2 className={`text-4xl sm:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Who I Am
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-purple-400 to-transparent mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className={`relative rounded-2xl overflow-hidden p-8 ${
              isDark
                ? 'bg-[rgba(15,23,42,0.6)] backdrop-blur-xl border border-white/[0.06] hover:border-purple-400/20 transition-all duration-500'
                : 'bg-white border border-gray-100 shadow-xl hover:shadow-purple-100 transition-all duration-500'
            }`}>
              {/* Top accent */}
              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-purple-400/40 to-transparent mb-6" />

              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-purple-400 border border-purple-400/10">
                  <Layers size={20} />
                </div>
                <h3 className={`text-lg font-bold ${isDark ? 'text-white/90' : 'text-gray-900'}`}>
                  My Story
                </h3>
              </div>

              <div className="space-y-4">
                <p className={`leading-relaxed ${isDark ? 'text-gray-400/90' : 'text-gray-600'}`}>
                  I'm a Frontend Developer skilled in{' '}
                  <span className="text-cyan-400 font-semibold">React.js</span>,{' '}
                  <span className="text-cyan-400 font-semibold">Tailwind CSS</span>,{' '}
                  <span className="text-cyan-400 font-semibold">Bootstrap</span>, and{' '}
                  <span className="text-cyan-400 font-semibold">UI/UX design</span>.
                </p>
                <p className={`leading-relaxed ${isDark ? 'text-gray-400/90' : 'text-gray-600'}`}>
                  I have experience building Web3 applications, crypto wallet integrations, and responsive web development. I'm passionate about creating seamless user experiences and turning ideas into functional, beautiful web applications.
                </p>
                <p className={`leading-relaxed ${isDark ? 'text-gray-400/90' : 'text-gray-600'}`}>
                  When I'm not coding, I explore new technologies, contribute to open-source projects, and stay updated with the latest trends in web development.
                </p>
              </div>

              {/* Stats row */}
              <div className={`mt-6 pt-6 border-t grid grid-cols-3 gap-4 text-center ${isDark ? 'border-white/[0.06]' : 'border-gray-100'}`}>
                {[
                  { label: 'Projects', value: '10+' },
                  { label: 'Tech Stack', value: '12+' },
                  { label: 'Internships', value: '3' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                    <div className={`text-xs font-medium mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: feature cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className={`group relative rounded-2xl overflow-hidden transition-all duration-500 ${
                  isDark
                    ? 'bg-[rgba(15,23,42,0.6)] backdrop-blur-xl border border-white/[0.06] hover:border-white/[0.12] hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,0,0,0.3)]'
                    : 'bg-white border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                {/* Neon glow on hover */}
                <div className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-r opacity-0 group-hover:opacity-100 blur-xl transition-all duration-700 ${feature.color}`} />
                {/* Top neon line */}
                <div className={`h-[1px] w-full bg-gradient-to-r from-transparent to-transparent relative z-10 ${
                  index === 0 ? 'via-cyan-400/40' : index === 1 ? 'via-purple-400/40' : 'via-amber-400/40'
                }`} />

                <div className="relative z-10 p-5 flex items-start gap-4">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${feature.color} ${feature.iconColor} border ${feature.borderColor} shrink-0`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className={`text-base font-bold mb-1 ${isDark ? 'text-white/90' : 'text-gray-900'}`}>
                      {feature.title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400/80' : 'text-gray-500'}`}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
