import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiAcademicCap, HiBriefcase, HiLightningBolt } from 'react-icons/hi';
import { experiences } from '../../data';
import { fadeInUp, staggerContainer } from '../../animations/variants';

const typeIcons = {
  education: <HiAcademicCap />,
  work: <HiBriefcase />,
  project: <HiLightningBolt />,
};

const typeColors = {
  education: '#818cf8',
  work: '#34d399',
  project: '#38bdf8',
};

const Experience = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#34d399]/20 to-transparent" />

      <div ref={ref} className="section-container">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="text-[#38bdf8] font-mono text-sm tracking-wider uppercase mb-3 block">
            — Journey —
          </span>
          <h2 className="section-title gradient-text">Experience & Education</h2>
          <p className="section-subtitle">
            My professional journey and learning milestones
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="relative max-w-3xl mx-auto"
        >
          {/* Timeline Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#38bdf8]/40 via-[#818cf8]/30 to-[#38bdf8]/10" />

          {experiences.map((exp, i) => {
            const isLeft = i % 2 === 0;
            const color = typeColors[exp.type];

            return (
              <motion.div
                key={exp.id}
                variants={fadeInUp}
                className={`relative flex items-start gap-6 mb-12 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-lg"
                    style={{
                      backgroundColor: `${color}15`,
                      border: `2px solid ${color}40`,
                      color: color,
                    }}
                  >
                    {typeIcons[exp.type]}
                  </motion.div>
                </div>

                {/* Content Card */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className={`ml-20 md:ml-0 md:w-[calc(50%-2rem)] glass-card p-6 ${
                    isLeft ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}
                >
                  {/* Period Badge */}
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-semibold mb-3"
                    style={{
                      backgroundColor: `${color}10`,
                      color: color,
                      border: `1px solid ${color}25`,
                    }}
                  >
                    {typeIcons[exp.type]}
                    {exp.period}
                  </div>

                  <h3 className="text-lg font-bold text-[#f8fafc] mb-1">{exp.title}</h3>
                  <p className="text-sm font-medium mb-3" style={{ color }}>
                    {exp.company}
                  </p>
                  <p className="text-[#94a3b8] text-sm leading-relaxed mb-4">{exp.description}</p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-md bg-[#1e293b] text-[#94a3b8] font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
