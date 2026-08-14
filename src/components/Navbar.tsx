import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenCvModal: () => void;
}

export default function Navbar({ onOpenCvModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About Me', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F8F5F0]/95 backdrop-blur-md py-3 border-b border-[#E8E2D8] shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between">
        {/* Brand Monogram */}
        <a href="#about" className="group flex items-center space-x-3 flex-shrink-0">
          <span className="font-serif-title text-2xl md:text-3xl tracking-wide font-bold text-[#1A1817] group-hover:text-[#8C7E72] transition-colors">
            PHẠM MINH ÁNH
          </span>
        </a>

        {/* Horizontal Menu Bar without frame/pill box or numbers */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
              href={link.href}
              className="text-xs font-semibold tracking-wider uppercase text-[#4A443E] hover:text-[#1A1817] transition-colors relative group py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#2D2A26] group-hover:w-full transition-all duration-300"></span>
            </motion.a>
          ))}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#2D2A26] hover:text-[#8C7E72] focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Horizontal Scrollable Nav Bar on Small Screens (Mobile) */}
      <div className="md:hidden bg-[#EFECE6]/80 border-t border-b border-[#D8CFC4] mt-2 px-4 py-2.5 overflow-x-auto whitespace-nowrap scrollbar-none flex items-center gap-4 justify-between">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-xs font-semibold uppercase tracking-wider text-[#4A443E] hover:text-[#1A1817] transition-colors flex-shrink-0"
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F8F5F0] border-b border-[#E2DAD0] px-6 py-6 space-y-3 shadow-lg animate-fadeIn">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-serif-title tracking-wider text-[#2D2A26] hover:text-[#8C7E72] py-2 border-b border-[#EFECE6]"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </motion.header>
  );
}
