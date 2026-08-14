import { motion } from 'motion/react';
import { ABOUT_DATA, EDUCATION_DATA, EXPERIENCE_DATA } from '../data/portfolioData';
import { X, Download, Printer, Mail, Phone, MapPin, Award, GraduationCap, Briefcase, CheckCircle2 } from 'lucide-react';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvModal({ isOpen, onClose }: CvModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#1A1817]/80 backdrop-blur-md overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="bg-[#F8F5F0] w-full max-w-4xl rounded-3xl editorial-shadow editorial-border overflow-hidden my-auto max-h-[92vh] flex flex-col relative"
      >
        
        {/* Modal Toolbar Header */}
        <div className="sticky top-0 z-30 bg-[#F8F5F0]/95 backdrop-blur-md px-6 py-4 border-b border-[#E8E2D8] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="font-serif-title font-bold text-xl text-[#1A1817]">
              CURRICULUM VITAE
            </span>
            <span className="text-xs uppercase tracking-widest px-3 py-1 bg-[#EFECE6] border border-[#D8CFC4] rounded-full text-[#4A443E]">
              Phạm Minh Ánh
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest px-4 py-2 rounded-full bg-[#EFECE6] border border-[#D8CFC4] text-[#2D2A26] hover:bg-[#2D2A26] hover:text-[#F8F5F0] transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">In / Tải PDF</span>
            </button>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-[#EFECE6] hover:bg-[#2D2A26] hover:text-[#F8F5F0] transition-colors flex items-center justify-center text-[#2D2A26]"
              aria-label="Close CV Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Content Sheet */}
        <div id="printable-cv" className="p-8 sm:p-12 overflow-y-auto space-y-8 bg-white text-[#2D2A26]">
          
          {/* Header Contact Strip */}
          <div className="border-b-2 border-[#2D2A26] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h1 className="font-serif-title text-4xl sm:text-5xl font-bold tracking-tight text-[#1A1817]">
                PHẠM MINH ÁNH
              </h1>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#8C7E72]">
                Content Marketing | Digital Marketing
              </p>
              <p className="text-xs text-[#5A524A] font-medium">Năm sinh: 2004</p>
            </div>

            <div className="space-y-1.5 text-xs text-[#4A443E] border-l-2 md:border-l-0 md:border-r-0 border-[#D8CFC4] pl-4 md:pl-0 md:text-right">
              <p className="flex items-center md:justify-end space-x-2">
                <span>{ABOUT_DATA.introText ? 'Phamminhanhnt@gmail.com' : ''}</span>
                <Mail className="w-3.5 h-3.5 text-[#8C7E72]" />
              </p>
              <p className="flex items-center md:justify-end space-x-2">
                <span>0812142611</span>
                <Phone className="w-3.5 h-3.5 text-[#8C7E72]" />
              </p>
              <p className="flex items-center md:justify-end space-x-2">
                <span>Ho Chi Minh City, Vietnam</span>
                <MapPin className="w-3.5 h-3.5 text-[#8C7E72]" />
              </p>
            </div>
          </div>

          {/* Objective Statement */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#8C7E72] flex items-center space-x-2 border-b border-[#E8E2D8] pb-1">
              <span>MỤC TIÊU NGHỀ NGHIỆP</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#4A443E] leading-relaxed font-light">
              Sinh viên chuyên ngành Marketing Truyền thông HUTECH. Mục tiêu trở thành Marketing Executive chuyên nghiệp, có khả năng xây dựng chiến lược nội dung hiệu quả, phát triển thương hiệu bền vững và mang lại giá trị chuyển đổi cho doanh nghiệp.
            </p>
          </div>

          {/* Education & Certifications Grid */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#8C7E72] flex items-center space-x-2 border-b border-[#E8E2D8] pb-1">
              <GraduationCap className="w-4 h-4" />
              <span>HỌC VẤN & CHỨNG CHỈ</span>
            </h2>

            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-serif-title font-semibold text-lg text-[#1A1817]">
                    {EDUCATION_DATA.university}
                  </h3>
                  <p className="text-xs font-medium text-[#8C7E72]">
                    Chuyên ngành: {EDUCATION_DATA.major}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#2D2A26] bg-[#EFECE6] px-3 py-1 rounded-full">
                  {EDUCATION_DATA.period}
                </span>
              </div>

              {/* Certs list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {EDUCATION_DATA.certifications.map((c, i) => (
                  <div key={i} className="bg-[#F8F5F0] p-3 rounded-xl border border-[#E8E2D8] text-xs space-y-0.5">
                    <p className="font-bold text-[#1A1817]">{c.title}</p>
                    <p className="text-[11px] text-[#8C7E72]">{c.issuer}</p>
                    <p className="text-[11px] text-[#5A524A]">{c.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#8C7E72] flex items-center space-x-2 border-b border-[#E8E2D8] pb-1">
              <Briefcase className="w-4 h-4" />
              <span>KINH NGHIỆM LÀM VIỆC</span>
            </h2>

            {EXPERIENCE_DATA.map((exp) => (
              <div key={exp.id} className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif-title font-semibold text-lg text-[#1A1817]">
                      {exp.role}
                    </h3>
                    <p className="text-xs font-semibold text-[#8C7E72]">
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#2D2A26] bg-[#EFECE6] px-3 py-1 rounded-full">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-1.5 text-xs text-[#4A443E]">
                  {exp.tasks.map((task, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8C7E72] mt-1.5 flex-shrink-0"></span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Core Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#8C7E72] flex items-center space-x-2 border-b border-[#E8E2D8] pb-1">
              <Award className="w-4 h-4" />
              <span>KỸ NĂNG CHUYÊN MÔN</span>
            </h2>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                'Content Creation (Facebook, TikTok)',
                'Kế hoạch Nội dung & IMC',
                'Tư vấn & Chăm sóc khách hàng',
                'Nghiên cứu Insight & Marketing Mix (4P)',
                'Tin học Văn phòng & Canva',
                'Tiếng Anh B1'
              ].map((skill, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-[#EFECE6] border border-[#D8CFC4] px-3 py-1 rounded-lg text-[#2D2A26] font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-[#F8F5F0] px-6 py-4 border-t border-[#E8E2D8] flex items-center justify-between">
          <p className="text-xs text-[#8C7E72] uppercase tracking-wider">
            Curriculum Vitae — Phạm Minh Ánh
          </p>
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="px-5 py-2.5 bg-[#2D2A26] text-[#F8F5F0] text-xs uppercase tracking-widest rounded-full hover:bg-[#4A443E] transition-colors inline-flex items-center space-x-2"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Tải CV / In</span>
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-[#EFECE6] text-[#2D2A26] text-xs uppercase tracking-widest rounded-full hover:bg-[#D8CFC4] transition-colors"
            >
              Đóng
            </button>
          </div>
        </div>

      </motion.div>
    </motion.div>
  );
}
