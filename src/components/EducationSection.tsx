import { motion } from 'motion/react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { GraduationCap, Award, BookOpen, CheckCircle2, Laptop, Globe } from 'lucide-react';

export default function EducationSection() {
  return (
    <section id="education" className="py-20 md:py-28 bg-[#EFECE6] border-y border-[#E2DAD0] relative">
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
              02 / ACADEMIC BACKGROUND
            </span>
            <h2 className="font-serif-title text-3xl sm:text-5xl font-light text-[#1A1817]">
              Education & Certifications
            </h2>
          </div>
          <p className="text-sm text-[#5A524A] max-w-md mt-4 md:mt-0 font-light">
            Hành trình đào tạo chính quy ngành Marketing & Kinh doanh quốc tế, kết hợp trau dồi các chứng chỉ chuyên môn.
          </p>
        </motion.div>

        {/* Education Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main University Card (8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-7 bg-[#F8F5F0] p-8 sm:p-10 rounded-2xl editorial-shadow editorial-border space-y-6 relative overflow-hidden group"
          >
            
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-full bg-[#EFECE6] border border-[#D8CFC4] flex items-center justify-center text-[#2D2A26]">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="px-4 py-1.5 rounded-full bg-[#2D2A26] text-[#F8F5F0] text-xs uppercase tracking-widest font-medium">
                {EDUCATION_DATA.period}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif-title text-2xl sm:text-3xl font-medium text-[#1A1817] leading-tight">
                {EDUCATION_DATA.university}
              </h3>
              <div className="flex items-center space-x-2 text-[#8C7E72] font-medium text-sm sm:text-base tracking-wide uppercase">
                <span>{EDUCATION_DATA.major}</span>
              </div>
            </div>

            {/* Key Coursework Highlights */}
            <div className="pt-4 border-t border-[#E8E2D8] space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] flex items-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span>Môn học & Kiến thức cốt lõi</span>
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {EDUCATION_DATA.keyCourses.map((course, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + idx * 0.08 }}
                    className="inline-flex items-center space-x-1.5 text-xs bg-[#EFECE6] border border-[#D8CFC4] px-3 py-1.5 rounded-lg text-[#2D2A26] font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8C7E72]" />
                    <span>{course}</span>
                  </motion.span>
                ))}
              </div>
            </div>

          </motion.div>

          {/* Certifications Stack (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center space-x-3 mb-2"
            >
              <Award className="w-5 h-5 text-[#8C7E72]" />
              <h3 className="font-serif-title text-2xl font-medium text-[#1A1817]">
                Certifications
              </h3>
            </motion.div>

            <div className="space-y-4">
              {EDUCATION_DATA.certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.6, delay: 0.15 + idx * 0.15, ease: "easeOut" }}
                  className="bg-[#F8F5F0] p-6 rounded-2xl editorial-shadow editorial-border hover:border-[#8C7E72] transition-colors duration-300 space-y-2 relative group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] flex items-center space-x-2">
                      {cert.icon === 'laptop' ? (
                        <Laptop className="w-4 h-4 text-[#8C7E72]" />
                      ) : (
                        <Globe className="w-4 h-4 text-[#8C7E72]" />
                      )}
                      <span>{cert.issuer}</span>
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#8C7E72] group-hover:scale-125 transition-transform"></span>
                  </div>

                  <h4 className="font-serif-title text-xl font-medium text-[#1A1817]">
                    {cert.title}
                  </h4>

                  <p className="text-xs text-[#5A524A] leading-relaxed font-light">
                    {cert.detail}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
