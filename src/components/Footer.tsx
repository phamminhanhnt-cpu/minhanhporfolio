import { motion } from 'motion/react';
import { ArrowUp, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-[#1A1817] text-[#F8F5F0] pt-16 pb-12 border-t border-[#2D2A26]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        
        {/* Top Footer Banner */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-[#3A3632]">
          <div className="space-y-2">
            <h2 className="font-serif-title text-3xl sm:text-4xl font-light tracking-wide text-[#F8F5F0]">
              PHẠM MINH ÁNH
            </h2>
            <p className="text-xs uppercase tracking-widest text-[#8C7E72]">
              Marketing Executive Candidate — Class of 2026
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <a
              href="#about"
              className="text-xs uppercase tracking-widest text-[#D8CFC4] hover:text-[#F8F5F0] transition-colors"
            >
              About
            </a>
            <a
              href="#education"
              className="text-xs uppercase tracking-widest text-[#D8CFC4] hover:text-[#F8F5F0] transition-colors"
            >
              Education
            </a>
            <a
              href="#case-studies"
              className="text-xs uppercase tracking-widest text-[#D8CFC4] hover:text-[#F8F5F0] transition-colors"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="text-xs uppercase tracking-widest text-[#D8CFC4] hover:text-[#F8F5F0] transition-colors"
            >
              Experience
            </a>
            <a
              href="#contact"
              className="text-xs uppercase tracking-widest text-[#D8CFC4] hover:text-[#F8F5F0] transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Bottom copyright & back to top */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#8C7E72] gap-4">
          <p className="flex items-center space-x-1 font-light">
            <span>© {new Date().getFullYear()} Phạm Minh Ánh. Designed with passion & precision.</span>
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#D8CFC4] hover:text-[#F8F5F0] transition-colors group"
          >
            <span>Back to Top</span>
            <div className="w-8 h-8 rounded-full bg-[#2D2A26] flex items-center justify-center group-hover:-translate-y-1 transition-transform">
              <ArrowUp className="w-4 h-4 text-[#F8F5F0]" />
            </div>
          </button>
        </div>

      </div>
    </motion.footer>
  );
}
