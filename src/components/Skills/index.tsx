import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skillCategories } from '../../data';
import { fadeInUp, staggerContainer, scaleIn } from '../../animations/variants';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#818cf8]/20 to-transparent" />

      <div ref={ref} className="section-container">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="text-[#38bdf8] font-mono text-sm tracking-wider uppercase mb-3 block">
            — Tech Stack —
          </span>
          <h2 className="section-title gradient-text">Skills & Technologies</h2>
          <p className="section-subtitle">
            The tools and technologies I use to bring ideas to life
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {skillCategories.map((cat, i) => (
            <button
              key={cat.title}
              onClick={() => setActiveCategory(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === i
                  ? 'bg-gradient-to-r from-[#38bdf8] to-[#0ea5e9] text-[#0f172a] shadow-lg shadow-[#38bdf8]/20'
                  : 'glass-card-sm text-[#94a3b8] hover:text-[#f8fafc] hover:border-[rgba(56,189,248,0.3)]'
              }`}
            >
              <span className="text-lg">{cat.icon}</span>
              {cat.title}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {skillCategories[activeCategory].skills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={scaleIn}
                whileHover={{ scale: 1.03, y: -4 }}
                className="glass-card p-5 group cursor-default"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-transform group-hover:scale-110"
                    style={{
                      backgroundColor: `${skill.color}15`,
                      color: skill.color,
                    }}
                  >
                    {skill.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#f8fafc]">{skill.name}</h4>
                    <span className="text-xs text-[#94a3b8]">{skill.level}%</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-[#1e293b] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Category Summary */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-12 text-center"
        >
          <div className="glass-card-sm inline-flex items-center gap-3 px-6 py-3">
            <span className="text-2xl">{skillCategories[activeCategory].icon}</span>
            <span className="text-[#94a3b8] text-sm">
              <span className="font-semibold text-[#f8fafc]">
                {skillCategories[activeCategory].skills.length}
              </span>{' '}
              technologies in{' '}
              <span className="font-semibold" style={{ color: skillCategories[activeCategory].color }}>
                {skillCategories[activeCategory].title}
              </span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
