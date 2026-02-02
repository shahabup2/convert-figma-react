import imgImage7 from "figma:asset/5dcb5b2ce1e157ff2998b3f9304c6b01fa54c1f9.png";
import svgPaths from "../imports/svg-x4ygf5hzfd";
import { ArrowRight, Star, Circle } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="w-full bg-[#f9fdf9] relative overflow-hidden">
      {/* Blur effect */}
      <div className="absolute bg-[rgba(18,104,18,0.4)] blur-[200px] h-[232px] w-[266px] left-[3px] top-[570px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-[88px] py-16 sm:py-20 lg:py-[89px]">
        <div className="relative max-w-[1201px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="flex flex-col space-y-12 lg:space-y-16 max-w-[584px] lg:pt-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#e3fee3] border border-[rgba(18,104,18,0.1)] rounded-full self-start">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                  <g clipPath="url(#clip0)">
                    <path d={svgPaths.pf0c8b00} stroke="#072B07" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </g>
                  <defs>
                    <clipPath id="clip0">
                      <rect fill="white" height="16" width="16" />
                    </clipPath>
                  </defs>
                </svg>
                <span className="text-xs lg:text-sm font-bold text-[#072b07]">
                  Trusted by 500+ Texas Families
                </span>
              </div>

              {/* Heading and Description */}
              <div className="space-y-4 lg:space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[61.2px] font-bold leading-tight lg:leading-[72px]">
                  <span className="text-[#072b07]">Help Your Child </span>
                  <span className="text-[#59c159]">Succeed.</span>
                </h1>
                
                <p className="text-base lg:text-[17px] text-[#4b5563] leading-relaxed lg:leading-[32px] max-w-[400px]">
                  Compassionate mental and behavioral health support for Texas families. We come to you, at home or school, fully covered by Medicaid.
                </p>
              </div>

              {/* CTA Button */}
              <button className="inline-flex items-center gap-2 px-9 py-5 bg-[#072b07] text-white text-base lg:text-[17px] font-semibold rounded-full hover:bg-[#0e520e] hover:shadow-[0px_6px_20px_0px_rgba(18,104,18,0.5)] active:scale-95 transition-all duration-200 shadow-[0px_4px_14px_0px_rgba(18,104,18,0.39)] self-start">
                <span>Check Eligibility</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* Check Mark Stats */}
              <div className="flex flex-wrap items-center gap-6 lg:gap-9">
                <div className="flex items-center gap-4">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                    <g clipPath="url(#checkmark1)">
                      <path d={svgPaths.p14d24500} stroke="#072B07" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d={svgPaths.p3e012060} stroke="#072B07" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </g>
                    <defs>
                      <clipPath id="checkmark1">
                        <rect fill="white" height="20" width="20" />
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="text-sm lg:text-base font-medium text-[#072b07]">
                    No waitlists
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                    <g clipPath="url(#checkmark2)">
                      <path d={svgPaths.p14d24500} stroke="#072B07" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d={svgPaths.p3e012060} stroke="#072B07" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </g>
                    <defs>
                      <clipPath id="checkmark2">
                        <rect fill="white" height="20" width="20" />
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="text-sm lg:text-base font-medium text-[#072b07]">
                    100% covered by Medicaid
                  </span>
                </div>
              </div>
            </div>

            {/* Right Image Container */}
            <div className="relative lg:ml-auto max-w-[540px]">
              {/* Main Image Container with Border */}
              <div className="relative">
                <div className="border-8 border-white rounded-[32px] overflow-hidden shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] relative">
                  <img 
                    src={imgImage7} 
                    alt="Happy child with family" 
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Support Card - Bottom Left */}
                <div className="hidden lg:block absolute -left-8 bottom-14 bg-white rounded-2xl p-6 shadow-[0px_8px_10px_0px_rgba(0,0,0,0.1),0px_20px_25px_0px_rgba(0,0,0,0.1)] border border-[#f3f4f6] max-w-[200px]">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Circle className="w-3 h-3 text-[#22c55e] fill-[#22c55e]" />
                      <span className="text-xs font-bold text-[#111827]">Active Support</span>
                    </div>
                    <div className="bg-[#f3f4f6] rounded-full h-2 overflow-hidden">
                      <div className="h-full w-4/5 bg-gradient-to-r from-[#126812] to-[#59c159] rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Review Card - Top Right */}
                <div className="hidden lg:flex absolute -top-4 right-8 bg-white rounded-2xl p-4 shadow-[0px_8px_10px_0px_rgba(0,0,0,0.1),0px_20px_25px_0px_rgba(0,0,0,0.1)] border border-[#f3f4f6] items-center gap-3">
                  <div className="bg-[#e3fee3] p-2 rounded-full">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                      <g>
                        <path d={svgPaths.p1cb8a680} stroke="#072B07" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </g>
                    </svg>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-bold text-[#6b7280] leading-none">Rated 5.0/5</p>
                    <p className="text-xs font-bold text-[#072b07] leading-none">By Parents</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}