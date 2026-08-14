import { useState } from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { WorkExperience } from '../types';
import ExperienceModal from './ExperienceModal';
import { ArrowUpRight, CheckCircle2, Briefcase } from 'lucide-react';

export default function ExperienceSection() {
  const [selectedExperience, setSelectedExperience] = useState<WorkExperience | null>(null);

  return (
    <section id="experience" className="py-20 md:py-28 bg-[#EFECE6] border-y border-[#E2DAD0] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#D8CFC4]"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] block mb-2">
              04 / PROFESSIONAL EXPERIENCE
            </span>
            <h2 className="font-serif-title text-3xl sm:text-5xl font-light text-[#1A1817]">
              Work Experience
            </h2>
          </div>
          <p className="text-sm text-[#5A524A] max-w-md mt-4 md:mt-0 font-light">
            Kinh nghiệm thực chiến tại doanh nghiệp thực tế, tích lũy kỹ năng sáng tạo nội dung và tương tác khách hàng.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 gap-8">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
              onClick={() => setSelectedExperience(exp)}
              className="group cursor-pointer bg-[#F8F5F0] rounded-3xl p-6 sm:p-10 editorial-shadow editorial-border hover:border-[#8C7E72] transition-all duration-500 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Company Logo Cover Box (4 cols) */}
              <div className="lg:col-span-4 relative h-60 sm:h-64 rounded-2xl overflow-hidden bg-[#EFECE6] border border-[#D8CFC4] flex items-center justify-center p-4">
                <img
                  src={exp.logo}
                  alt={exp.company}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 rounded-xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-[#2D2A26] text-[#F8F5F0] text-xs font-serif-title px-3 py-1 rounded-full">
                  {exp.period}
                </div>
              </div>

              {/* Main Content Info (8 cols) */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] block mb-1">
                    Internship
                  </span>
                  <h3 className="font-serif-title text-2xl sm:text-4xl font-medium text-[#1A1817] group-hover:text-[#8C7E72] transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-base sm:text-lg text-[#5A524A] font-semibold mt-1">
                    {exp.company}
                  </p>
                </div>

                <p className="text-sm text-[#5A524A] font-light leading-relaxed">
                  {exp.shortSummary}
                </p>

                {/* Tasks Bullet List */}
                <div className="space-y-2 pt-2 border-t border-[#E8E2D8]">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] block">
                    Nhiệm vụ chính:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {exp.tasks.map((task, tIdx) => (
                      <motion.div
                        key={tIdx}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.2 + tIdx * 0.08 }}
                        className="flex items-center space-x-2 text-xs text-[#2D2A26] bg-[#EFECE6] px-3 py-2 rounded-lg border border-[#D8CFC4]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#8C7E72] flex-shrink-0" />
                        <span>{task}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Action button */}
                <div className="pt-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedExperience(exp);
                    }}
                    className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold py-3 px-6 rounded-full bg-[#2D2A26] text-[#F8F5F0] hover:bg-[#4A443E] transition-all duration-300"
                  >
                    <span>Xem Chi Tiết Công Việc</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Experience Detail Modal */}
      <ExperienceModal
        experience={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
    </section>
  );
}
