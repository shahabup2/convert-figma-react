import imgContainer from "figma:asset/f8b0c0f749633b18f37e98eb99076f2b09445fc2.png";
import svgPaths from "../imports/svg-x4ygf5hzfd";
import { ArrowRight } from 'lucide-react';

export function CommunityPartnersSection() {
  return (
    <section className="w-full relative py-16 lg:py-20 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-16">
        <div className="relative max-w-[1177px] mx-auto">
          {/* Main Container with Background Image */}
          <div className="relative rounded-[40px] overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 rounded-[40px]">
              <img 
                src={imgContainer} 
                alt="" 
                className="absolute w-full h-full object-cover rounded-[40px]"
              />
              <div className="absolute inset-0 bg-[rgba(7,43,7,0.85)] rounded-[40px]"></div>
            </div>

            {/* Content */}
            <div className="relative px-6 sm:px-12 lg:px-[93px] py-12 lg:py-[81px] min-h-[618px] grid grid-cols-1 lg:grid-cols-[768px_1fr] gap-8 lg:gap-[205px]">
              {/* Left Content */}
              <div className="flex flex-col gap-8 lg:gap-[37px] max-w-[768px]">
                {/* Icon Container */}
                <div className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-2xl p-[22px] inline-flex self-start">
                  <svg className="w-9 h-9" fill="none" viewBox="0 0 36 36">
                    <g>
                      <path d={svgPaths.p24b30e00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d={svgPaths.p38a6f700} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d="M15 13.5H12" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d="M24 19.5H12" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d="M24 25.5H12" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </g>
                  </svg>
                </div>

                {/* Heading */}
                <div className="py-[11px]">
                  <h2 className="text-3xl sm:text-4xl lg:text-[40.8px] font-bold text-white leading-tight lg:leading-[48px] max-w-[577px]">
                    For Community Partners & Professionals
                  </h2>
                </div>

                {/* Description */}
                <div className="max-w-[606px]">
                  <p className="text-base lg:text-[17px] text-[rgba(255,255,255,0.9)] leading-relaxed lg:leading-[28px]">
                    Are you a caseworker, school counselor, or court official? We provide reliable, rapid follow-through for your referrals. We handle the intake paperwork and meet families where they are, ensuring your clients get the mandated support they need without the friction.
                  </p>
                </div>

                {/* Button */}
                <div className="flex">
                  <button className="relative bg-white h-[80px] w-full sm:w-[345px] rounded-full border-2 border-[#e3fee3] shadow-[0px_8px_10px_-6px_rgba(0,0,0,0.1),0px_20px_25px_-5px_rgba(0,0,0,0.1)] hover:bg-[#f0fdf4] hover:border-[#59c159] hover:shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.15),0px_25px_30px_-5px_rgba(0,0,0,0.15)] active:scale-98 transition-all duration-200 overflow-hidden group">
                    <span className="flex items-center justify-center gap-2 text-[15.3px] font-bold text-[#126812]">
                      <span>Make a Professional Referral</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                    </span>
                  </button>
                </div>
              </div>

              {/* Right Decorative Elements - Desktop Only */}
              <div className="hidden lg:block relative">
                {/* Decorative square outline */}
                <div className="absolute left-[255px] top-[52px] w-[102.921px] h-[102.921px] rounded-[24px] border-2 border-[rgba(255,255,255,0.2)]"></div>
                
                {/* Green circle */}
                <div className="absolute left-[223px] top-[488px] w-[64.449px] h-[64.449px] rounded-full bg-[rgba(89,193,89,0.3)]"></div>
                
                {/* Small white circle */}
                <div className="absolute left-[346px] top-[340px] w-3 h-3 rounded-full bg-[rgba(255,255,255,0.4)]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}