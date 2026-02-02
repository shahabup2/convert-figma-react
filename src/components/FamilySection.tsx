import imgImage6 from "figma:asset/97c31ab9695582ff21795e963fdfc30bd4c66626.png";
import svgPaths from "../imports/svg-x4ygf5hzfd";

export function FamilySection() {
  return (
    <section className="w-full bg-[#f9fdf9] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[53px] py-16 sm:py-20 lg:py-32">
        <div className="max-w-[1201px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            {/* Left Image Container */}
            <div className="relative order-2 lg:order-1 max-w-[568.5px]">
              {/* Pattern Overlay Container - positioned behind */}
              <div className="relative">
                <div className="border-8 border-white rounded-[32px] overflow-hidden shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] relative">
                  {/* Main Image */}
                  <div className="relative w-full aspect-[552.5/368.516]">
                    <img 
                      src={imgImage6} 
                      alt="Family support" 
                      className="w-full h-full object-cover"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[50%] to-[rgba(0,0,0,0.5)] to-[79.58%]"></div>
                    
                    {/* Compassionate Care Badge */}
                    <div className="absolute bottom-8 left-8 right-8">
                      <div className="flex items-start gap-3">
                        <svg className="w-6 h-6 flex-shrink-0" fill="none" viewBox="0 0 24 24">
                          <g>
                            <path d={svgPaths.p1dff4600} stroke="#59C159" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                            <path d={svgPaths.p2e4de100} stroke="#59C159" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                            <path d="M18 15L16 13" stroke="#59C159" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                            <path d="M15 18L13 16" stroke="#59C159" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                          </g>
                        </svg>
                        <div>
                          <h3 className="text-sm font-bold text-white leading-6">Compassionate Care</h3>
                          <p className="text-xs text-white leading-5 mt-2">
                            "We treat every family with the dignity and respect they deserve."
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="flex flex-col gap-6 lg:gap-9 order-1 lg:order-2 max-w-[568.5px]">
              {/* Badge */}
              <div className="inline-flex items-center justify-center px-4 py-2 bg-[#e3fee3] border border-[rgba(18,104,18,0.1)] rounded-full self-start">
                <span className="text-xs font-bold text-[#072b07] leading-5">
                  You Are Not Alone
                </span>
              </div>

              {/* Heading */}
              <div className="pb-[10px]">
                <h2 className="text-3xl sm:text-4xl lg:text-[40.8px] font-bold leading-tight lg:leading-[48px]">
                  <span className="text-[#072b07]">You want the best </span>
                  <span className="text-[#072b07]">for your family. </span>
                  <span className="text-[#59c159]">We help you get there.</span>
                </h2>
              </div>

              {/* Content with Quote Icon */}
              <div className="relative w-full">
                <div className="absolute left-0 top-0 bottom-0 w-1 border-l-4 border-[rgba(89,193,89,0.3)]"></div>
                
                <div className="pl-8 space-y-2 lg:space-y-[10px] relative">
                  {/* Quote Icon */}
                  <svg className="absolute -left-2 -top-4 w-8 h-8" fill="none" viewBox="0 0 32 32">
                    <g>
                      <path d={svgPaths.p12239f80} stroke="#59C159" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d={svgPaths.p16aa4630} stroke="#59C159" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </g>
                  </svg>

                  {/* Paragraph 1 */}
                  <div className="space-y-0">
                    <p className="text-base lg:text-[17px] text-[#4b5563] leading-7">
                      When a child or teen is struggling with behavior, the whole house feels the stress. Whether you are dealing with trouble at school, court involvement, or just hard days at home, you don't have to handle it alone.
                    </p>
                  </div>

                  {/* Paragraph 2 - Bold */}
                  <div className="pt-6 lg:pt-8">
                    <p className="text-lg lg:text-[20.4px] font-bold text-[#072b07] leading-8">
                      We help families in Houston, Dallas, and Fort Worth find their way back to calm.
                    </p>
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
