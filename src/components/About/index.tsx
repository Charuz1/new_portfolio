import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { aboutInfo, stats } from '../../data';
import { useCountUp } from '../../hooks';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../../animations/variants';
import profileImg from '../../assets/profile.png';

const StatCard = ({ stat, index }: { stat: typeof stats[0]; index: number }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const { count, start } = useCountUp(stat.value, 2000);

  useEffect(() => {
    if (inView) start();
  }, [inView, start]);

  return (
    <motion.div
      ref={ref}
      variants={fadeInUp}
      custom={index}
      whileHover={{ scale: 1.05, y: -5 }}
      className="glass-card-sm p-5 text-center group cursor-default"
    >
      <div className="text-2xl text-[#38bdf8] mb-2 flex justify-center group-hover:scale-110 transition-transform">
        {stat.icon}
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-[#f8fafc] mb-1">
        {count}{stat.suffix}
      </div>
      <div className="text-xs sm:text-sm text-[#94a3b8] font-medium">{stat.label}</div>
    </motion.div>
  );
};

const About = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="relative">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#38bdf8]/20 to-transparent" />

      <div ref={ref} className="section-container">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="text-[#38bdf8] font-mono text-sm tracking-wider uppercase mb-3 block">
            — About Me —
          </span>
          <h2 className="section-title gradient-text">Get To Know Me</h2>
          <p className="section-subtitle">
            Passionate developer crafting digital experiences with modern technologies
          </p>
        </motion.div>

        {/* Content Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16"
        >
          {/* Left - Image */}
          <motion.div variants={fadeInLeft} className="relative mx-auto lg:mx-0">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80">
              {/* Decorative border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-[#38bdf8]/20 transform rotate-6" />
              <div className="absolute inset-0 rounded-2xl border-2 border-[#818cf8]/15 transform -rotate-3" />

              <div className="relative w-full h-full rounded-2xl overflow-hidden glass-card">
                <img
                  src={profileImg}
                  alt="Charuka Herath"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/60 to-transparent" />
              </div>

              {/* Experience badge */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-4 -right-4 glass-card-sm px-5 py-3 glow-accent"
              >
                <div className="text-2xl font-bold text-[#38bdf8]">10+</div>
                <div className="text-xs text-[#94a3b8]">Projects</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div variants={fadeInRight} className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-[#f8fafc] mb-4">
                Passionate <span className="text-[#38bdf8]">MERN Stack</span> Developer
              </h3>
              <p className="text-[#94a3b8] leading-relaxed mb-4">
                Passionate MERN Stack Developer with experience building full-stack web applications
                using MongoDB, Express.js, React, and Node.js. I specialize in creating responsive,
                user-friendly interfaces and robust backend APIs.
              </p>
              <p className="text-[#94a3b8] leading-relaxed">
                Currently pursuing my degree in Software Engineering while actively developing
                real-world projects and preparing for professional opportunities in the tech industry.
              </p>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {aboutInfo.map((info) => (
                <div
                  key={info.label}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1e293b]/50 border border-[rgba(56,189,248,0.08)] hover:border-[rgba(56,189,248,0.2)] transition-colors"
                >
                  <span className="text-[#38bdf8] text-lg flex-shrink-0">{info.icon}</span>
                  <div>
                    <div className="text-xs text-[#94a3b8]">{info.label}</div>
                    <div className="text-sm font-medium text-[#f8fafc]">{info.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
