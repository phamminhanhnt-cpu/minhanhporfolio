import { useState } from 'react';
import { motion } from 'motion/react';
import { CASE_STUDIES_DATA } from '../data/portfolioData';
import { CaseStudy } from '../types';
import CaseStudyModal from './CaseStudyModal';
import { ArrowUpRight, FolderKanban, Sparkles, Lightbulb } from 'lucide-react';

export default function CaseStudiesSection() {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);

  return (
    <section id="case-studies" className="py-20 md:py-28 bg-[#F8F5F0] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#E8E2D8]"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] block mb-2">
              03 / FEATURED PROJECTS
            </span>
            <h2 className="font-serif-title text-3xl sm:text-5xl font-light text-[#1A1817]">
              Case Studies & Campaigns
            </h2>
          </div>
          <p className="text-sm text-[#5A524A] max-w-md mt-4 md:mt-0 font-light">
            Các dự án Marketing thực tế và chiến dịch IMC được xây dựng chỉn chu từ Insight, Ý tưởng Big Idea đến Marketing Mix (4P).
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 gap-8">
          {CASE_STUDIES_DATA.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer bg-[#EFECE6] rounded-3xl p-6 sm:p-10 editorial-shadow editorial-border hover:border-[#8C7E72] transition-all duration-500 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Cover Image Column (5 cols) */}
              <div className="lg:col-span-5 relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-[#E2DAD0] border border-[#D8CFC4] flex items-center justify-center">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Badges */}
                <div className="absolute top-4 left-4 flex items-center space-x-2">
                  <span className="bg-[#2D2A26] text-[#F8F5F0] text-xs font-serif-title px-3.5 py-1 rounded-full shadow-md">
                    Project {project.number}
                  </span>
                  <span className="bg-[#F8F5F0]/90 backdrop-blur-md text-[#2D2A26] text-[11px] uppercase tracking-wider px-3 py-1 rounded-full font-medium border border-[#D8CFC4]">
                    {project.brand}
                  </span>
                </div>

                <div className="absolute top-4 right-4 bg-[#F8F5F0] text-[#2D2A26] w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>

              {/* Content Details Column (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] block mb-1">
                    {project.category}
                  </span>
                  <h3 className="font-serif-title text-2xl sm:text-4xl font-medium text-[#1A1817] group-hover:text-[#8C7E72] transition-colors leading-snug">
                    {project.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#5A524A] font-light leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Strategy & Big Idea Highlights */}
                <div className="space-y-3 pt-2 border-t border-[#D8CFC4]">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] block">
                    Big Idea & Định hướng chiến lược:
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    <div className="inline-flex items-center space-x-2 bg-[#F8F5F0] px-4 py-2 rounded-xl border border-[#D8CFC4] text-xs text-[#2D2A26]">
                      <Sparkles className="w-3.5 h-3.5 text-[#8C7E72] flex-shrink-0" />
                      <span className="font-serif-title italic font-semibold">"{project.bigIdea.slogan}"</span>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold py-3 px-6 rounded-full bg-[#2D2A26] text-[#F8F5F0] hover:bg-[#4A443E] transition-all duration-300"
                  >
                    <span>Xem Chi Tiết Dự Án</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Interactive Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
