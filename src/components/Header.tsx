import imgNavLogo from "figma:asset/b61674b51dff4334e6f5dc71e81a9b9a2814e50e.png";
import { useState } from 'react';
import { X } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 xl:px-[64px]">
        <div className="flex items-center justify-between py-6 lg:py-[25px]">
          {/* Logo */}
          <div className="flex items-center">
            <img src={imgNavLogo} alt="Care 1 United" className="h-8 sm:h-9 lg:h-[38px] w-auto" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-[38px]">
            <a href="#services" className="text-sm lg:text-base text-gray-700 hover:text-[#126812] transition-colors">
              Services
            </a>
            <a href="#about" className="text-sm lg:text-base text-gray-700 hover:text-[#126812] transition-colors">
              About
            </a>
            <a href="#insurance" className="text-sm lg:text-base text-gray-700 hover:text-[#126812] transition-colors">
              Insurance
            </a>
            <a href="#contact" className="text-sm lg:text-base text-gray-700 hover:text-[#126812] transition-colors">
              Contact
            </a>
          </nav>

          {/* CTA Button */}
          <div className="flex items-center space-x-4">
            <button className="hidden sm:inline-flex items-center justify-center px-4 lg:px-6 py-2 lg:py-2.5 bg-[#0a2610] text-white text-sm lg:text-base font-medium rounded-full hover:bg-[#126812] hover:shadow-md active:scale-95 transition-all duration-200 shadow-sm">
              Get Started
            </button>
            
            {/* Mobile menu button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-[#126812] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-4">
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base text-gray-700 hover:text-[#126812] hover:bg-[#f9fdf9] px-4 py-3 rounded-lg transition-colors"
            >
              Services
            </a>
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base text-gray-700 hover:text-[#126812] hover:bg-[#f9fdf9] px-4 py-3 rounded-lg transition-colors"
            >
              About
            </a>
            <a 
              href="#insurance" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base text-gray-700 hover:text-[#126812] hover:bg-[#f9fdf9] px-4 py-3 rounded-lg transition-colors"
            >
              Insurance
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base text-gray-700 hover:text-[#126812] hover:bg-[#f9fdf9] px-4 py-3 rounded-lg transition-colors"
            >
              Contact
            </a>
            <button 
              className="w-full sm:hidden items-center justify-center px-6 py-3 bg-[#0a2610] text-white text-base font-medium rounded-full hover:bg-[#126812] hover:shadow-md active:scale-95 transition-all duration-200 shadow-sm"
            >
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}