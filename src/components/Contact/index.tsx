import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiMail, HiLocationMarker, HiPhone, HiPaperAirplane } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../../animations/variants';
import type { ContactFormData } from '../../types';

const contactInfo = [
  {
    icon: <HiMail />,
    label: 'Email',
    value: 'herathcwh@gmail.com',
    href: 'mailto:herathcwh@gmail.com',
  },
  {
    icon: <HiLocationMarker />,
    label: 'Location',
    value: 'Sri Lanka',
    href: '#',
  },
  {
    icon: <HiPhone />,
    label: 'Phone',
    value: '0769118050',
    href: 'tel:+94769118050',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const validate = (): boolean => {
    if (!formData.name.trim()) {
      toast.error('Please enter your name');
      return false;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Please enter a valid email');
      return false;
    }
    if (!formData.subject.trim()) {
      toast.error('Please enter a subject');
      return false;
    }
    if (!formData.message.trim()) {
      toast.error('Please enter a message');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success('Message sent successfully! I\'ll get back to you soon.', {
      duration: 4000,
      style: {
        background: '#1e293b',
        color: '#f8fafc',
        border: '1px solid rgba(56, 189, 248, 0.2)',
        borderRadius: '12px',
      },
    });

    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#38bdf8]/20 to-transparent" />

      <div ref={ref} className="section-container">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="text-[#38bdf8] font-mono text-sm tracking-wider uppercase mb-3 block">
            — Get In Touch —
          </span>
          <h2 className="section-title gradient-text">Contact Me</h2>
          <p className="section-subtitle">
            Have a project in mind? Let's work together to make it happen
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto"
        >
          {/* Left - Contact Info */}
          <motion.div variants={fadeInLeft} className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[#f8fafc] mb-2">Let's talk</h3>
              <p className="text-[#94a3b8] text-sm leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities
                to be part of your vision.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-3">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#1e293b]/50 border border-[rgba(56,189,248,0.08)] hover:border-[rgba(56,189,248,0.2)] transition-all group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#38bdf8]/10 flex items-center justify-center text-[#38bdf8] text-lg group-hover:scale-110 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-xs text-[#94a3b8]">{info.label}</div>
                    <div className="text-sm font-medium text-[#f8fafc]">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <p className="text-xs text-[#94a3b8] mb-3 font-medium uppercase tracking-wider">
                Connect with me
              </p>
              <div className="flex gap-3">
                <a
                  href="https://github.com/Charuz1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-[#1e293b] border border-[rgba(56,189,248,0.1)] flex items-center justify-center text-[#94a3b8] hover:text-[#38bdf8] hover:border-[#38bdf8]/30 transition-all"
                  aria-label="GitHub"
                >
                  <FaGithub size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/charuka-herath-503122354"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-[#1e293b] border border-[rgba(56,189,248,0.1)] flex items-center justify-center text-[#94a3b8] hover:text-[#38bdf8] hover:border-[#38bdf8]/30 transition-all"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div variants={fadeInRight} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#94a3b8] mb-2 uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-[#1e293b]/60 border border-[rgba(56,189,248,0.1)] text-[#f8fafc] placeholder-[#475569] text-sm focus:outline-none focus:border-[#38bdf8]/50 focus:ring-1 focus:ring-[#38bdf8]/30 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#94a3b8] mb-2 uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#1e293b]/60 border border-[rgba(56,189,248,0.1)] text-[#f8fafc] placeholder-[#475569] text-sm focus:outline-none focus:border-[#38bdf8]/50 focus:ring-1 focus:ring-[#38bdf8]/30 transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#94a3b8] mb-2 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Project Discussion"
                  className="w-full px-4 py-3 rounded-xl bg-[#1e293b]/60 border border-[rgba(56,189,248,0.1)] text-[#f8fafc] placeholder-[#475569] text-sm focus:outline-none focus:border-[#38bdf8]/50 focus:ring-1 focus:ring-[#38bdf8]/30 transition-all"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#94a3b8] mb-2 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-[#1e293b]/60 border border-[rgba(56,189,248,0.1)] text-[#f8fafc] placeholder-[#475569] text-sm focus:outline-none focus:border-[#38bdf8]/50 focus:ring-1 focus:ring-[#38bdf8]/30 transition-all resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary justify-center !py-3.5 !text-base disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="loading-spinner !w-5 !h-5 !border-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    <HiPaperAirplane className="rotate-90" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
