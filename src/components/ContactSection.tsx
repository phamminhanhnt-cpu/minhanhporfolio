import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { CONTACT_DATA } from '../data/portfolioData';
import { Mail, Phone, MapPin, Send, CheckCircle, Copy, ExternalLink } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#F8F5F0] relative overflow-hidden">
      {/* Decorative Blur Background */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#EFECE6] rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] block">
            05 / GET IN TOUCH
          </span>
          <h2 className="font-serif-title text-4xl sm:text-6xl font-light text-[#1A1817]">
            {CONTACT_DATA.title}
          </h2>
          <p className="text-base sm:text-lg text-[#5A524A] font-light leading-relaxed">
            {CONTACT_DATA.subtitle}
          </p>
        </motion.div>

        {/* Contact Grid: Info Cards + Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info Cards (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5 space-y-6"
          >
            
            <div className="bg-[#EFECE6] p-8 rounded-3xl editorial-shadow editorial-border space-y-6">
              
              <h3 className="font-serif-title text-2xl font-medium text-[#1A1817] pb-4 border-b border-[#D8CFC4]">
                Contact Information
              </h3>

              <div className="space-y-5">
                
                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F8F5F0] border border-[#D8CFC4] flex items-center justify-center text-[#2D2A26] flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72]">
                      Email
                    </span>
                    <div className="flex items-center space-x-2">
                      <a
                        href={`mailto:${CONTACT_DATA.email}`}
                        className="text-sm sm:text-base font-medium text-[#1A1817] hover:text-[#8C7E72] transition-colors"
                      >
                        {CONTACT_DATA.email}
                      </a>
                      <button
                        onClick={handleCopyEmail}
                        className="text-xs text-[#8C7E72] hover:text-[#1A1817] transition-colors p-1"
                        title="Copy Email"
                      >
                        {copiedEmail ? <CheckCircle className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F8F5F0] border border-[#D8CFC4] flex items-center justify-center text-[#2D2A26] flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72]">
                      Phone
                    </span>
                    <p className="text-sm sm:text-base font-medium text-[#1A1817]">
                      {CONTACT_DATA.phone}
                    </p>
                  </div>
                </motion.div>

                {/* Location */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F8F5F0] border border-[#D8CFC4] flex items-center justify-center text-[#2D2A26] flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72]">
                      Location
                    </span>
                    <p className="text-sm sm:text-base font-medium text-[#1A1817]">
                      {CONTACT_DATA.location}
                    </p>
                  </div>
                </motion.div>

              </div>

              {/* Social links */}
              <div className="pt-6 border-t border-[#D8CFC4] space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7E72] block">
                  Social Channels
                </span>
                <div className="flex flex-wrap gap-2">
                  {CONTACT_DATA.socials.map((s, idx) => (
                    <motion.a
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.45 + idx * 0.1 }}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs bg-[#F8F5F0] border border-[#D8CFC4] px-3.5 py-2 rounded-xl text-[#2D2A26] hover:bg-[#2D2A26] hover:text-[#F8F5F0] transition-colors"
                    >
                      <span>{s.label}: {s.handle}</span>
                      <ExternalLink className="w-3 h-3" />
                    </motion.a>
                  ))}
                </div>
              </div>

            </div>

          </motion.div>

          {/* Right Column: Contact Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-7 bg-[#EFECE6] p-8 sm:p-10 rounded-3xl editorial-shadow editorial-border"
          >
            
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto border border-emerald-300">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-serif-title text-3xl font-medium text-[#1A1817]">
                  Cảm ơn anh/chị đã liên hệ!
                </h3>
                <p className="text-sm text-[#5A524A] max-w-md mx-auto font-light">
                  Tin nhắn đã được gửi thành công đến Phạm Minh Ánh. Ánh sẽ phản hồi lại qua Email sớm nhất có thể.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-6 py-3 bg-[#2D2A26] text-[#F8F5F0] text-xs uppercase tracking-widest rounded-full hover:bg-[#4A443E] transition-colors"
                >
                  Gửi Tin Nhắn Khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div>
                  <h3 className="font-serif-title text-2xl sm:text-3xl font-medium text-[#1A1817]">
                    Send a Message
                  </h3>
                </div>

                <div className="space-y-4">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-[#2D2A26] font-semibold block">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Họ và tên của anh/chị..."
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F8F5F0] border border-[#D8CFC4] text-[#1A1817] text-sm focus:outline-none focus:border-[#2D2A26] focus:ring-1 focus:ring-[#2D2A26] transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-[#2D2A26] font-semibold block">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Địa chỉ Email..."
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F8F5F0] border border-[#D8CFC4] text-[#1A1817] text-sm focus:outline-none focus:border-[#2D2A26] focus:ring-1 focus:ring-[#2D2A26] transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-[#2D2A26] font-semibold block">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Nội dung lời nhắn hoặc đề xuất công việc..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F8F5F0] border border-[#D8CFC4] text-[#1A1817] text-sm focus:outline-none focus:border-[#2D2A26] focus:ring-1 focus:ring-[#2D2A26] transition-all resize-none"
                    ></textarea>
                  </div>
                </div>

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center space-x-3 bg-[#2D2A26] text-[#F8F5F0] hover:bg-[#4A443E] py-4 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-md disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Đang gửi...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

              </form>
            )}

          </motion.div>

        </div>

      </div>
    </section>
  );
}
