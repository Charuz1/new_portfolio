import { motion } from 'framer-motion';
import { HiDownload, HiArrowRight, HiMail } from 'react-icons/hi';
import Particles from '../Particles';
import { useTypingEffect } from '../../hooks';
import { typingTexts, socialLinks } from '../../data';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../../animations/variants';
import profileImg from '../../assets/profile.png';

const Hero = () => {
  const typedText = useTypingEffect(typingTexts, 80, 40, 2000);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#0f172a] to-[#1e293b]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(129,140,248,0.06),transparent_50%)]" />

      <Particles />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(56,189,248,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left - Content */}
          <motion.div variants={fadeInLeft} className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/20 text-[#38bdf8] text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
              Available for Opportunities
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight mb-4"
            >
              Hi, I'm{' '}
              <span className="gradient-text">Charuka</span>
              <br />
              <span className="text-[#f8fafc]">Herath</span>
            </motion.h1>

            {/* Typing Effect */}
            <motion.div
              variants={fadeInUp}
              className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#94a3b8] mb-6 h-10"
            >
              <span className="text-[#38bdf8]">&lt;</span>
              {typedText}
              <span className="typing-cursor" />
              <span className="text-[#38bdf8]"> /&gt;</span>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeInUp}
              className="text-[#94a3b8] text-lg max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Passionate about building scalable web applications with the MERN stack.
              Turning ideas into elegant, high-performance digital experiences.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <button className="btn-primary" onClick={() => scrollTo('projects')}>
                <HiArrowRight />
                View Projects
              </button>
              <button className="btn-outline" onClick={() => scrollTo('contact')}>
                <HiMail />
                Contact Me
              </button>
              <a
                href="/resume.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-[#94a3b8] hover:text-[#f8fafc] font-medium transition-colors"
              >
                <HiDownload />
                Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeInUp}
              className="flex items-center justify-center lg:justify-start gap-4"
            >
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-xl bg-[#1e293b] border border-[rgba(56,189,248,0.15)] flex items-center justify-center text-[#94a3b8] hover:text-[#38bdf8] hover:border-[#38bdf8]/40 hover:bg-[#38bdf8]/10 transition-all duration-300 text-lg"
                  aria-label={link.name}
                >
                  {link.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Image */}
          <motion.div variants={fadeInRight} className="flex-shrink-0">
            <div className="relative">
              {/* Glow behind image */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#38bdf8]/20 to-[#818cf8]/20 blur-3xl scale-110" />

              {/* Profile Image Container */}
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 0px rgba(56,189,248,0)',
                    '0 0 40px rgba(56,189,248,0.2)',
                    '0 0 0px rgba(56,189,248,0)',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-2 border-[rgba(56,189,248,0.3)]"
              >
                <img
                  src={profileImg}
                  alt="Charuka Herath - MERN Stack Developer"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-4 top-8 glass-card-sm px-4 py-2 flex items-center gap-2"
              >
                <span className="text-xl">⚛️</span>
                <span className="text-sm font-semibold text-[#f8fafc]">React</span>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -left-4 bottom-16 glass-card-sm px-4 py-2 flex items-center gap-2"
              >
                <span className="text-xl">🟢</span>
                <span className="text-sm font-semibold text-[#f8fafc]">Node.js</span>
              </motion.div>

              <motion.div
                animate={{ y: [-3, 7, -3] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute right-4 -bottom-2 glass-card-sm px-4 py-2 flex items-center gap-2"
              >
                <span className="text-xl">🍃</span>
                <span className="text-sm font-semibold text-[#f8fafc]">MongoDB</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[#94a3b8] text-xs font-mono tracking-widest uppercase">
            Scroll Down
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 border-[#94a3b8]/30 flex items-start justify-center p-1"
          >
            <div className="w-1 h-2 rounded-full bg-[#38bdf8]" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
