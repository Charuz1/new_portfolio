import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { projects } from '../../data';
import { fadeInUp, staggerContainer, scaleIn } from '../../animations/variants';

import campuslinkImg from '../../assets/project-campuslink.png';
import weatherhubImg from '../../assets/project-weatherhub.png';
import lifevaultImg from '../../assets/project-lifevault.png';
import portfolioImg from '../../assets/project-portfolio.png';

const projectImages: Record<string, string> = {
  'LifeVault AI': lifevaultImg,
  'Weather Hub': weatherhubImg,
  'Portfolio Website': portfolioImg,
  'Japanese Learning Web Site': campuslinkImg,
  'To-Do List Web App': campuslinkImg,
  'Lumina Media Engine': campuslinkImg,
};

const categories = ['All', 'Full Stack', 'Frontend'];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const filtered = filter === 'All'
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative">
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
            — Portfolio —
          </span>
          <h2 className="section-title gradient-text">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of projects that showcase my skills and experience
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                filter === cat
                  ? 'bg-gradient-to-r from-[#38bdf8] to-[#0ea5e9] text-[#0f172a] shadow-lg shadow-[#38bdf8]/20'
                  : 'glass-card-sm text-[#94a3b8] hover:text-[#f8fafc]'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                variants={scaleIn}
                whileHover={{ y: -6 }}
                className="glass-card overflow-hidden group"
              >
                {/* Project Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={projectImages[project.title] || ''}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-[#38bdf8]/20 backdrop-blur-md border border-[#38bdf8]/30 text-[#38bdf8] text-xs font-semibold">
                    {project.category}
                  </div>

                  {/* Links - shown on hover */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg bg-[#0f172a]/80 backdrop-blur-md border border-[rgba(56,189,248,0.2)] flex items-center justify-center text-[#f8fafc] hover:text-[#38bdf8] hover:border-[#38bdf8]/50 transition-all"
                      aria-label={`GitHub - ${project.title}`}
                    >
                      <FaGithub size={16} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg bg-[#0f172a]/80 backdrop-blur-md border border-[rgba(56,189,248,0.2)] flex items-center justify-center text-[#f8fafc] hover:text-[#38bdf8] hover:border-[#38bdf8]/50 transition-all"
                      aria-label={`Live Demo - ${project.title}`}
                    >
                      <FaExternalLinkAlt size={14} />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#f8fafc] mb-2 group-hover:text-[#38bdf8] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#94a3b8] text-sm mb-4 leading-relaxed line-clamp-2">
                    {project.longDescription}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.features.map((f) => (
                      <span
                        key={f}
                        className="text-xs px-2.5 py-1 rounded-md bg-[#38bdf8]/8 text-[#38bdf8]/80 border border-[#38bdf8]/10"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[rgba(56,189,248,0.08)]">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1.5 rounded-lg bg-[#1e293b] text-[#94a3b8] font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-5">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-outline !py-2.5 !text-sm justify-center"
                    >
                      <FaGithub />
                      GitHub
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-primary !py-2.5 !text-sm justify-center"
                    >
                      <FaExternalLinkAlt size={12} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
