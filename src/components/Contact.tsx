import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, MessageSquare,
  Github, Linkedin, HandshakeIcon,
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useTheme } from '../context/ThemeContext';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<null | 'success' | 'error'>(null);
  const [validationError, setValidationError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { isDark } = useTheme();

  const contactInfo = [
    {
      icon: <Mail size={20} />,
      label: 'Email',
      value: 'officialagamkakkar@gmail.com',
      link: 'mailto:officialagamkakkar@gmail.com',
      color: 'from-cyan-500/20 to-blue-500/20',
      iconColor: 'text-cyan-400',
    },
    {
      icon: <Phone size={20} />,
      label: 'Phone',
      value: '+91 9485833723',
      link: 'tel:+919485833723',
      color: 'from-green-500/20 to-emerald-500/20',
      iconColor: 'text-green-400',
    },
    {
      icon: <MapPin size={20} />,
      label: 'Location',
      value: 'Haryana, India',
      link: null,
      color: 'from-purple-500/20 to-pink-500/20',
      iconColor: 'text-purple-400',
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);
    setValidationError(false);

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setValidationError(true);
      setTimeout(() => setValidationError(false), 5000);
      return;
    }

    setIsLoading(true);
    const serviceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID || '').trim();
    const templateId = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '').trim();
    const publicKey = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '').trim();

    try {
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          title: `Message from ${formData.name}`,
        },
        publicKey
      );
      console.log('[Contact] Email sent:', result.status);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(null), 5000);
    } catch (error: unknown) {
      console.error('[Contact] EmailJS error:', error);
      setStatus('error');
      setTimeout(() => setStatus(null), 5000);
    } finally {
      setIsLoading(false);
    }
  };

  /* ── Shared input class ── */
  const inputCls = `w-full px-4 py-3 rounded-xl text-sm transition-all duration-300 focus:outline-none ${
    isDark
      ? 'bg-black/30 border border-white/[0.08] text-white placeholder-gray-600 focus:border-cyan-400/50 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.08)]'
      : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-400 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.08)]'
  }`;

  const cardCls = `relative rounded-2xl overflow-hidden transition-all duration-500 ${
    isDark
      ? 'bg-[rgba(15,23,42,0.6)] backdrop-blur-xl border border-white/[0.06] hover:border-cyan-400/20 hover:shadow-[0_0_30px_rgba(34,211,238,0.06)]'
      : 'bg-white border border-gray-100 shadow-sm hover:shadow-lg'
  }`;

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-24 relative overflow-hidden ${isDark ? 'bg-[#070b14]' : 'bg-slate-50'}`}
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] top-1/3 -left-40 bg-cyan-600/[0.04] rounded-full blur-[100px]" />
        <div className="absolute w-[400px] h-[400px] bottom-0 right-1/4 bg-blue-600/[0.03] rounded-full blur-[100px]" />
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
            <MessageSquare size={14} />
            <span className="text-sm font-medium tracking-wide">Get In Touch</span>
          </div>
          <h2 className={`text-4xl sm:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Contact Me
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6" />
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            I'm currently open to new opportunities. Whether you have a question or just want to say hi, feel free to reach out!
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Left: info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-4"
            >
              {/* Contact info cards */}
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className={cardCls}
                >
                  <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
                  <div className="p-4 flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl bg-gradient-to-br ${info.color} ${info.iconColor} shrink-0`}>
                      {info.icon}
                    </div>
                    <div>
                      <p className={`text-xs font-semibold uppercase tracking-wider mb-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                        {info.label}
                      </p>
                      {info.link ? (
                        <a
                          href={info.link}
                          className={`text-sm font-medium transition-colors duration-300 ${
                            isDark ? 'text-gray-200 hover:text-cyan-400' : 'text-gray-700 hover:text-blue-600'
                          }`}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{info.value}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Collaborate card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className={cardCls}
              >
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-purple-400/30 to-transparent" />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-purple-400">
                      <HandshakeIcon size={18} />
                    </div>
                    <h4 className={`font-bold ${isDark ? 'text-white/90' : 'text-gray-900'}`}>Let's Collaborate</h4>
                  </div>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    Always interested in hearing about new projects. Whether you're looking to hire or just want to connect — reach out!
                  </p>
                  {/* Social quick links */}
                  <div className="flex gap-3 mt-4">
                    {[
                      { href: 'https://github.com/OfficialAgamKakkar', icon: <Github size={16} />, label: 'GitHub' },
                      { href: 'https://linkedin.com', icon: <Linkedin size={16} />, label: 'LinkedIn' },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className={`p-2 rounded-lg border transition-all duration-300 ${
                          isDark
                            ? 'text-gray-400 border-white/[0.08] hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-cyan-500/10'
                            : 'text-gray-500 border-gray-200 hover:text-blue-500 hover:border-blue-300 hover:bg-blue-50'
                        }`}
                      >
                        {s.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className={cardCls}
            >
              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
              <div className="p-8">
                <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Send a Message
                </h3>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={inputCls}
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputCls}
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`${inputCls} resize-none`}
                      placeholder="Your message..."
                    />
                  </div>

                  {/* Status messages */}
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2.5 p-4 bg-green-500/10 border border-green-500/25 rounded-xl"
                    >
                      <CheckCircle size={18} className="text-green-400 shrink-0" />
                      <span className="text-green-400 text-sm">Message sent successfully!</span>
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2.5 p-4 bg-red-500/10 border border-red-500/25 rounded-xl"
                    >
                      <AlertCircle size={18} className="text-red-400 shrink-0" />
                      <span className="text-red-400 text-sm">Failed to send. Please try again.</span>
                    </motion.div>
                  )}
                  {validationError && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2.5 p-4 bg-yellow-500/10 border border-yellow-500/25 rounded-xl"
                    >
                      <AlertCircle size={18} className="text-yellow-400 shrink-0" />
                      <span className="text-yellow-400 text-sm">Please fill in all fields.</span>
                    </motion.div>
                  )}

                  {/* Submit */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-3.5 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2.5
                      transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
                      bg-gradient-to-r from-cyan-500 to-blue-600 text-white
                      hover:from-cyan-400 hover:to-blue-500
                      hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]`}
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className={`mt-20 pt-8 border-t text-center ${isDark ? 'border-white/[0.06]' : 'border-gray-100'}`}
        >
          <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            © 2025 <span className="text-cyan-400 font-medium">Agam Kakkar</span>. Built with React & Tailwind CSS. ✦ Designed with passion.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
