import { useState } from 'react';
import { motion } from 'motion/react';
import { CaseStudy } from '../types';
import { X, Sparkles, Target, Users, ShoppingBag, Tag, MapPin, Megaphone, Lightbulb, Heart, ArrowUpRight } from 'lucide-react';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  if (!project) return null;

  const [activeTab, setActiveTab] = useState<'overview' | '4p' | 'insight'>('overview');
  const [selectedImage, setSelectedImage] = useState<string>(project.coverImage);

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
        className="bg-[#F8F5F0] w-full max-w-5xl rounded-3xl editorial-shadow editorial-border overflow-hidden my-auto max-h-[90vh] flex flex-col relative"
      >
        
        {/* Modal Header Bar */}
        <div className="sticky top-0 z-30 bg-[#F8F5F0]/95 backdrop-blur-md px-6 py-5 border-b border-[#E8E2D8] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="font-serif-title italic text-lg text-[#8C7E72]">
              Project {project.number}
            </span>
            <span className="text-xs uppercase tracking-widest px-3 py-1 bg-[#EFECE6] border border-[#D8CFC4] rounded-full text-[#4A443E]">
              {project.category}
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
        <div className="p-6 sm:p-10 overflow-y-auto space-y-10">
          
          {/* Main Title & Brand */}
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] block">
              {project.brand} Campaign
            </span>
            <h2 className="font-serif-title text-3xl sm:text-5xl font-light text-[#1A1817] leading-tight">
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-[#5A524A] font-light leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Section 1: Nguồn cảm hứng */}
          <div className="bg-[#EFECE6] p-6 sm:p-8 rounded-2xl border border-[#D8CFC4] space-y-3 relative overflow-hidden">
            <div className="flex items-center space-x-2 text-[#8C7E72] font-medium text-xs uppercase tracking-widest">
              <Lightbulb className="w-4 h-4 text-[#8C7E72]" />
              <span>1. Nguồn Cảm Hứng</span>
            </div>
            <p className="text-sm sm:text-base text-[#2D2A26] leading-relaxed font-light">
              {project.inspiration}
            </p>
          </div>

          {/* Section 2: Hình ảnh & Ý tưởng sản phẩm (Gallery & Big Idea) */}
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#E8E2D8] pb-3">
              <h3 className="font-serif-title text-2xl font-medium text-[#1A1817] flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-[#8C7E72]" />
                <span>2. Hình Ảnh & Ý Tưởng Sản Phẩm</span>
              </h3>
              <span className="text-xs uppercase tracking-widest text-[#8C7E72]">
                Bộ hình ảnh sản phẩm
              </span>
            </div>

            {/* Big Idea Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#2D2A26] text-[#F8F5F0] space-y-3 shadow-lg">
              <div className="flex items-center space-x-2 text-[#C8BCAE] text-xs uppercase tracking-widest">
                <Heart className="w-4 h-4" />
                <span>Big Idea</span>
              </div>
              <p className="font-serif-title text-2xl sm:text-4xl text-[#F8F5F0] italic font-light">
                "{project.bigIdea.slogan}"
              </p>
              <p className="text-xs sm:text-sm text-[#D8CFC4] font-light leading-relaxed">
                {project.bigIdea.concept}
              </p>
            </div>

            {/* Image Showcase Gallery */}
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden editorial-shadow border border-[#D8CFC4] bg-[#EFECE6] aspect-[16/10] sm:aspect-[16/9] max-h-[460px] w-full flex items-center justify-center">
                <img
                  src={selectedImage}
                  alt={project.title}
                  className="w-full h-full object-cover object-center transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Gallery Thumbnails */}
              {project.galleryImages.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {project.galleryImages.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`rounded-xl overflow-hidden h-24 border-2 transition-all ${
                        selectedImage === imgUrl ? 'border-[#2D2A26] scale-[0.98]' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Section 3: Insight thị trường */}
          <div className="space-y-6 pt-4 border-t border-[#E8E2D8]">
            <h3 className="font-serif-title text-2xl font-medium text-[#1A1817] flex items-center space-x-2">
              <Target className="w-5 h-5 text-[#8C7E72]" />
              <span>3. Insight Thị Trường & Target Customer</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Customer Insight */}
              <div className="bg-[#F2EDE4] p-6 rounded-2xl border border-[#D8CFC4] space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] block">
                  Customer Insight
                </span>
                <p className="font-serif-title text-xl text-[#1A1817] italic leading-snug">
                  "{project.insight.customerInsight}"
                </p>
              </div>

              {/* Target Customer Personas */}
              <div className="bg-[#F2EDE4] p-6 rounded-2xl border border-[#D8CFC4] space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] flex items-center space-x-2">
                  <Users className="w-4 h-4 text-[#8C7E72]" />
                  <span>Target Customer</span>
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-[#4A443E]">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8C7E72]"></span>
                    <span><strong>Độ tuổi:</strong> {project.insight.targetCustomer.age}</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8C7E72]"></span>
                    <span><strong>Đối tượng:</strong> {project.insight.targetCustomer.demographics}</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8C7E72]"></span>
                    <span><strong>Phong cách:</strong> {project.insight.targetCustomer.lifestyle}</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8C7E72]"></span>
                    <span><strong>Hành vi:</strong> {project.insight.targetCustomer.behavior}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Section 4: Marketing Mix (4P) */}
          <div className="space-y-6 pt-4 border-t border-[#E8E2D8]">
            <h3 className="font-serif-title text-2xl font-medium text-[#1A1817] flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-[#8C7E72]" />
              <span>4. Marketing Mix (4P)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Product */}
              <div className="bg-[#EFECE6] p-5 rounded-2xl border border-[#D8CFC4] space-y-2">
                <div className="flex items-center space-x-2 text-[#8C7E72] font-semibold text-xs uppercase tracking-widest">
                  <ShoppingBag className="w-4 h-4" />
                  <span>Product</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D2A26] leading-relaxed">
                  {project.marketingMix.product}
                </p>
              </div>

              {/* Price */}
              <div className="bg-[#EFECE6] p-5 rounded-2xl border border-[#D8CFC4] space-y-2">
                <div className="flex items-center space-x-2 text-[#8C7E72] font-semibold text-xs uppercase tracking-widest">
                  <Tag className="w-4 h-4" />
                  <span>Price</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D2A26] leading-relaxed">
                  {project.marketingMix.price}
                </p>
              </div>

              {/* Place */}
              <div className="bg-[#EFECE6] p-5 rounded-2xl border border-[#D8CFC4] space-y-2">
                <div className="flex items-center space-x-2 text-[#8C7E72] font-semibold text-xs uppercase tracking-widest">
                  <MapPin className="w-4 h-4" />
                  <span>Place</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D2A26] leading-relaxed">
                  {project.marketingMix.place}
                </p>
              </div>

              {/* Promotion */}
              <div className="bg-[#EFECE6] p-5 rounded-2xl border border-[#D8CFC4] space-y-2">
                <div className="flex items-center space-x-2 text-[#8C7E72] font-semibold text-xs uppercase tracking-widest">
                  <Megaphone className="w-4 h-4" />
                  <span>Promotion</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D2A26] leading-relaxed">
                  {project.marketingMix.promotion}
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-[#F8F5F0] px-6 py-4 border-t border-[#E8E2D8] flex items-center justify-between">
          <p className="text-xs text-[#8C7E72] uppercase tracking-wider">
            Phạm Minh Ánh — Marketing Portfolio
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
