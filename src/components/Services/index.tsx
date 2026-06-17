import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiArrowRight } from 'react-icons/hi';
import { services } from '../../data';
import { fadeInUp, staggerContainer, scaleIn } from '../../animations/variants';

const Services = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#f472b6]/20 to-transparent" />

      <div ref={ref} className="section-container">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="text-[#38bdf8] font-mono text-sm tracking-wider uppercase mb-3 block">
            — What I Do —
          </span>
          <h2 className="section-title gradient-text">My Services</h2>
          <p className="section-subtitle">
            Professional services I offer to help bring your ideas to life
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, i) => {
            const gradients = [
              'from-[#38bdf8] to-[#0ea5e9]',
              'from-[#818cf8] to-[#6366f1]',
              'from-[#34d399] to-[#10b981]',
              'from-[#f472b6] to-[#ec4899]',
            ];

            return (
              <motion.div
                key={service.id}
                variants={scaleIn}
                whileHover={{ y: -8 }}
                className="glass-card p-6 group relative overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradients[i]} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradients[i]} flex items-center justify-center text-2xl text-white mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  {service.icon}
                </div>

                {/* Title & Description */}
                <h3 className="text-lg font-bold text-[#f8fafc] mb-2 group-hover:text-[#38bdf8] transition-colors">
                  {service.title}
                </h3>
                <p className="text-[#94a3b8] text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-[#94a3b8]"
                    >
                      <HiArrowRight className="text-[#38bdf8] text-xs flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Bottom border accent */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradients[i]} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
