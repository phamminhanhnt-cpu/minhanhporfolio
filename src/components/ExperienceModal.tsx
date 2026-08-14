import { motion } from 'motion/react';
import { WorkExperience } from '../types';
import { X, Briefcase, CheckCircle2, FileText, Share2, MessageSquare, Award } from 'lucide-react';

interface ExperienceModalProps {
  experience: WorkExperience | null;
  onClose: () => void;
}

export default function ExperienceModal({ experience, onClose }: ExperienceModalProps) {
  if (!experience) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#1A1817]/70 backdrop-blur-md overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="bg-[#F8F5F0] w-full max-w-4xl rounded-3xl editorial-shadow editorial-border overflow-hidden my-auto max-h-[90vh] flex flex-col relative"
      >
        
        {/* Modal Header Bar */}
        <div className="sticky top-0 z-30 bg-[#F8F5F0]/95 backdrop-blur-md px-6 py-5 border-b border-[#E8E2D8] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-xs uppercase tracking-widest px-3 py-1 bg-[#2D2A26] text-[#F8F5F0] rounded-full">
              Work Experience
            </span>
            <span className="text-xs text-[#8C7E72] font-serif-title italic">
              {experience.period}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#EFECE6] hover:bg-[#2D2A26] hover:text-[#F8F5F0] transition-colors flex items-center justify-center text-[#2D2A26]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8">
          
          {/* Header Card with Logo */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 p-6 rounded-2xl bg-[#EFECE6] border border-[#D8CFC4]">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-[#D8CFC4] bg-white flex-shrink-0">
              <img
                src={experience.logo}
                alt={experience.company}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-1">
              <h2 className="font-serif-title text-2xl sm:text-3xl font-medium text-[#1A1817]">
                {experience.role}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#8C7E72]">
                {experience.company}
              </p>
              <p className="text-xs text-[#5A524A] font-light">
                {experience.shortSummary}
              </p>
            </div>
          </div>

          {/* Assigned Tasks Summary */}
          <div className="space-y-3">
            <h3 className="font-serif-title text-2xl font-medium text-[#1A1817] flex items-center space-x-2">
              <Briefcase className="w-5 h-5 text-[#8C7E72]" />
              <span>Các Nhiệm Vụ Chính</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {experience.tasks.map((task, idx) => (
                <div
                  key={idx}
                  className="bg-[#F2EDE4] p-4 rounded-xl border border-[#D8CFC4] flex items-center space-x-3 text-xs sm:text-sm text-[#2D2A26] font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#8C7E72] flex-shrink-0" />
                  <span>{task}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Work Breakdown */}
          <div className="space-y-6 pt-4 border-t border-[#E8E2D8]">
            <h3 className="font-serif-title text-2xl font-medium text-[#1A1817]">
              Nội Dung Công Việc Chi Tiết
            </h3>

            <div className="space-y-4">
              
              {/* Lên kế hoạch nội dung */}
              <div className="bg-[#EFECE6] p-6 rounded-2xl border border-[#D8CFC4] space-y-2">
                <div className="flex items-center space-x-2 text-[#8C7E72] font-semibold text-xs uppercase tracking-widest">
                  <FileText className="w-4 h-4" />
                  <span>1. Lên Kế Hoạch Nội Dung (Content Calendar)</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D2A26] leading-relaxed">
                  {experience.details.contentPlan}
                </p>
              </div>

              {/* Content Facebook, Tiktok */}
              <div className="bg-[#EFECE6] p-6 rounded-2xl border border-[#D8CFC4] space-y-2">
                <div className="flex items-center space-x-2 text-[#8C7E72] font-semibold text-xs uppercase tracking-widest">
                  <Share2 className="w-4 h-4" />
                  <span>2. Sáng Tạo Content Facebook & TikTok</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D2A26] leading-relaxed">
                  {experience.details.facebookTikTokWork}
                </p>
              </div>

              {/* Tư vấn sản phẩm */}
              <div className="bg-[#EFECE6] p-6 rounded-2xl border border-[#D8CFC4] space-y-2">
                <div className="flex items-center space-x-2 text-[#8C7E72] font-semibold text-xs uppercase tracking-widest">
                  <MessageSquare className="w-4 h-4" />
                  <span>3. Tư Vấn & Trải Nghiệm Khách Hàng</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D2A26] leading-relaxed">
                  {experience.details.customerConsulting}
                </p>
              </div>

            </div>
          </div>

          {/* Key Achievements */}
          <div className="space-y-3 pt-4 border-t border-[#E8E2D8]">
            <h3 className="font-serif-title text-2xl font-medium text-[#1A1817] flex items-center space-x-2">
              <Award className="w-5 h-5 text-[#8C7E72]" />
              <span>Kết Quả & Thành Tựu Đạt Được</span>
            </h3>

            <div className="bg-[#2D2A26] text-[#F8F5F0] p-6 rounded-2xl space-y-3">
              {experience.details.keyAchievements.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-[#D8CFC4]">
                  <span className="w-2 h-2 rounded-full bg-[#8C7E72] mt-1.5 flex-shrink-0"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-[#F8F5F0] px-6 py-4 border-t border-[#E8E2D8] flex items-center justify-between">
          <p className="text-xs text-[#8C7E72] uppercase tracking-wider">
            Đức Thông Furniture — Marketing Internship
          </p>
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#2D2A26] text-[#F8F5F0] text-xs uppercase tracking-widest rounded-full hover:bg-[#4A443E] transition-colors"
          >
            Đóng
          </button>
        </div>

      </motion.div>
    </motion.div>
  );
}
