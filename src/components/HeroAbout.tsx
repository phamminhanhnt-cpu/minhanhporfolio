import { motion } from 'motion/react';
import { ABOUT_DATA } from '../data/portfolioData';
import { ArrowDownRight, Download, FolderKanban } from 'lucide-react';

interface HeroAboutProps {
  onOpenCvModal: () => void;
}

export default function HeroAbout({ onOpenCvModal }: HeroAboutProps) {
  return (
    <section id="about" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#F8F5F0]">
      {/* Decorative background aura */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#EFE9DF] rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-12">
        
        {/* 1. TOP HEADER: Greeting & Large Name Title */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center space-y-3"
        >
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="font-script text-3xl md:text-5xl text-[#8C7E72] block tracking-wide"
          >
            Hi, I am
          </motion.span>

          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="font-serif-title text-4xl sm:text-6xl lg:text-7xl font-light text-[#1A1817] tracking-tight leading-[1.05]"
            >
              {ABOUT_DATA.name}
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="pt-2 flex justify-center"
          >
            <div className="inline-flex items-center space-x-2 bg-[#EFECE6] border border-[#D8CFC4] px-5 py-2 rounded-full shadow-sm">
              <span className="text-xs md:text-sm font-semibold uppercase tracking-widest text-[#4A443E]">
                {ABOUT_DATA.subtitle}
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* 2. MAIN IMAGE COLLAGE */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
          className="relative max-w-2xl mx-auto my-6"
        >
          <div className="bg-[#EFECE6] p-6 sm:p-8 rounded-3xl editorial-shadow editorial-border flex justify-center">
            
            {/* Main Portrait */}
            <div className="w-full relative max-w-md">
              <div className="relative z-10 rounded-2xl overflow-hidden border border-[#D8CFC4] bg-[#F8F5F0] group">
                <img
                  src={ABOUT_DATA.portraitImage}
                  alt="Phạm Minh Ánh Portrait"
                  className="w-full aspect-[4/5] sm:aspect-[3/4] max-h-[460px] object-cover object-top filter brightness-[0.98] contrast-[1.02] group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image caption badge */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="absolute bottom-4 left-4 right-4 bg-[#F8F5F0]/95 backdrop-blur-md p-3.5 rounded-xl border border-[#D8CFC4]/60 flex items-center justify-between shadow-sm"
                >
                  <div>
                    <p className="font-serif-title text-base font-semibold text-[#1A1817]">Phạm Minh Ánh</p>
                    <p className="text-[11px] uppercase tracking-wider text-[#8C7E72] font-medium">Marketing Executive Candidate</p>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8C7E72] animate-pulse"></span>
                </motion.div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* 3. INTRODUCTION TEXT SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-8 bg-[#F8F5F0] p-6 sm:p-10 rounded-3xl border border-[#E8E2D8] shadow-sm"
        >
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center space-x-3 pb-3 border-b border-[#E8E2D8]"
          >
            <span className="w-3 h-3 rounded-full bg-[#8C7E72]"></span>
            <h2 className="font-serif-title text-2xl sm:text-3xl font-medium text-[#1A1817]">
              Lời Giới Thiệu
            </h2>
          </motion.div>

          {/* Paragraph Bio */}
          <div className="space-y-4 text-[#4A443E] text-base sm:text-lg leading-relaxed font-light border-l-2 border-[#8C7E72] pl-5 sm:pl-6 py-1">
            {ABOUT_DATA.introText.split('\n\n').map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 + idx * 0.12 }}
                className="whitespace-pre-line"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="pt-2 flex flex-wrap items-center gap-4"
          >
            <a
              href="#case-studies"
              className="inline-flex items-center space-x-3 bg-[#2D2A26] text-[#F8F5F0] hover:bg-[#4A443E] px-7 py-4 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-md hover:shadow-xl group"
            >
              <FolderKanban className="w-4 h-4" />
              <span>View My Projects</span>
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <button
              onClick={onOpenCvModal}
              className="inline-flex items-center space-x-3 bg-transparent border-2 border-[#2D2A26] text-[#2D2A26] hover:bg-[#2D2A26] hover:text-[#F8F5F0] px-7 py-4 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </button>
          </motion.div>

          {/* Quick Stats Grid */}
          <div className="pt-6 border-t border-[#E8E2D8] grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            {ABOUT_DATA.stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="space-y-1 bg-[#EFECE6] p-3.5 rounded-xl border border-[#D8CFC4]/70"
              >
                <span className="text-[10px] uppercase tracking-widest text-[#8C7E72] block font-semibold">
                  {stat.label}
                </span>
                <span className="font-serif-title text-base sm:text-lg font-bold text-[#2D2A26]">
                  {stat.value}
                </span>
              </motion.div>
            ))}
          </div>

        </motion.div>

      </div>
    </section>
  );
}
