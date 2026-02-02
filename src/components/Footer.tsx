import svgPaths from "../imports/svg-x4ygf5hzfd";
import { imgGroup } from "../imports/svg-qpv8z";
import { Phone, Mail, Facebook, MessageCircle } from 'lucide-react';

function CareLogo() {
  return (
    <div className="relative w-[240px] sm:w-[280px] lg:w-[307px] h-[40px] sm:h-[48px] lg:h-[54px]">
      <div 
        className="absolute inset-0 bg-no-repeat bg-contain" 
        style={{ 
          maskImage: `url('${imgGroup}')`,
          WebkitMaskImage: `url('${imgGroup}')`,
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          maskPosition: 'center',
          WebkitMaskPosition: 'center'
        }}
      >
        <svg className="block w-full h-full" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 306.79 53.3203">
          <g>
            <path d={svgPaths.p36ab69f2} fill="#59C159" />
            <path d={svgPaths.p3eefeb00} fill="#59C159" />
            <path d={svgPaths.p2f26d600} fill="#59C159" />
            <path d={svgPaths.p29b18600} fill="#59C159" />
            <path d={svgPaths.p32fdd300} fill="#59C159" />
            <path d={svgPaths.p1d4f0a00} fill="#59C159" />
            <path d={svgPaths.p1ff11b00} fill="#59C159" />
            <path d={svgPaths.p8f18ef2} fill="#59C159" />
            <path d={svgPaths.p9a79600} fill="#59C159" />
            <path d={svgPaths.p1e74ce00} fill="#59C159" />
            <path d={svgPaths.p219d2a00} fill="#59C159" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-[#072b07] text-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-[87px] py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 lg:mb-16">
          {/* Company Info - Takes 5 columns on large screens */}
          <div className="lg:col-span-5 space-y-5 lg:space-y-6">
            <CareLogo />
            
            <p className="text-sm lg:text-base text-[#e3fee3] leading-relaxed max-w-md">
              Compassionate, Medicaid-approved behavioral health services for families across Texas.
            </p>

            <div className="inline-flex items-center gap-2 px-4 lg:px-5 py-2 lg:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full">
              <svg className="w-4 h-4 text-[#59c159]" fill="none" stroke="currentColor" viewBox="0 0 16 16" strokeWidth="2">
                <path d="M13.3337 8.66664C13.3337 12 11.0003 13.6666 8.22699 14.6333C8.08177 14.6825 7.92402 14.6802 7.78033 14.6266C5.00033 13.6666 2.66699 12 2.66699 8.66664V3.99997C2.66699 3.82316 2.73723 3.65359 2.86225 3.52857C2.98728 3.40355 3.15685 3.33331 3.33366 3.33331C4.66699 3.33331 6.33366 2.53331 7.49366 1.51997C7.6349 1.39931 7.81456 1.33301 8.00033 1.33301C8.18609 1.33301 8.36576 1.39931 8.50699 1.51997C9.67366 2.53997 11.3337 3.33331 12.667 3.33331C12.8438 3.33331 13.0134 3.40355 13.1384 3.52857C13.2634 3.65359 13.3337 3.82316 13.3337 3.99997V8.66664Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-xs lg:text-sm font-semibold text-[#e3fee3]">
                Medicaid-approved provider
              </span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <button className="w-10 h-10 lg:w-11 lg:h-11 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 hover:border-white/40 hover:scale-110 active:scale-95 transition-all duration-200">
                <Facebook className="w-5 h-5 text-[#e3fee3]" />
              </button>
              <button className="w-10 h-10 lg:w-11 lg:h-11 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 hover:border-white/40 hover:scale-110 active:scale-95 transition-all duration-200">
                <MessageCircle className="w-5 h-5 text-[#e3fee3]" />
              </button>
            </div>
          </div>

          {/* Contact Us - Takes 4 columns */}
          <div className="lg:col-span-4 space-y-5 lg:space-y-6">
            <h3 className="text-base lg:text-lg font-bold text-white">
              Contact Us
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-[#e3fee3]" />
                </div>
                <a href="tel:5551234567" className="text-sm lg:text-base text-[#e3fee3] hover:text-white transition-colors">
                  (555) 123-4567
                </a>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-[#e3fee3]" />
                </div>
                <a href="mailto:help@care1united.com" className="text-sm lg:text-base text-[#e3fee3] hover:text-white transition-colors">
                  help@care1united.com
                </a>
              </div>
            </div>
          </div>

          {/* Legal - Takes 3 columns */}
          <div className="lg:col-span-3 space-y-5 lg:space-y-6">
            <h3 className="text-base lg:text-lg font-bold text-white">
              Legal
            </h3>
            
            <div className="flex flex-col gap-4">
              <a href="#privacy" className="text-sm lg:text-base text-[#e3fee3] hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-sm lg:text-base text-[#e3fee3] hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 lg:pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs lg:text-sm font-medium text-[#e3fee3]">
              © 2026 Care 1 United. All rights reserved.
            </p>
            <p className="text-xs lg:text-sm text-[#e3fee3] text-center sm:text-right">
              Serving families in Houston, Dallas, and Fort Worth
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}