import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaFacebook, FaHeart } from 'react-icons/fa';
import { navLinks } from '../../data';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0c1322] border-t border-[rgba(56,189,248,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#38bdf8] to-[#818cf8] flex items-center justify-center font-bold text-[#0f172a] text-lg">
                C
              </div>
              <span className="text-xl font-bold text-[#f8fafc]">
                Charuka<span className="text-[#38bdf8]">.</span>
              </span>
            </div>
            <p className="text-[#94a3b8] text-sm leading-relaxed max-w-xs">
              MERN Stack Developer passionate about building modern, scalable web applications
              with cutting-edge technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#f8fafc] font-semibold mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="text-[#94a3b8] text-sm hover:text-[#38bdf8] transition-colors py-1"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-[#f8fafc] font-semibold mb-4">Connect</h4>
            <div className="flex gap-3 mb-4">
              {[
                { icon: <FaGithub />, url: 'https://github.com/Charuz1', label: 'GitHub' },
                { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/charuka-herath-503122354', label: 'LinkedIn' },
                { icon: <FaFacebook />, url: 'https://facebook.com/charuka', label: 'Facebook' },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-xl bg-[#1e293b] border border-[rgba(56,189,248,0.1)] flex items-center justify-center text-[#94a3b8] hover:text-[#38bdf8] hover:border-[#38bdf8]/30 transition-all"
                  aria-label={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
            <p className="text-[#94a3b8] text-sm">herathcwh@gmail.com</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[rgba(56,189,248,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#94a3b8] text-sm flex items-center gap-1.5">
            © {currentYear} Charuka Herath. Built with{' '}
            <FaHeart className="text-red-400 text-xs" /> using React & Tailwind CSS
          </p>
          <p className="text-[#475569] text-xs font-mono">v1.0.0</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
