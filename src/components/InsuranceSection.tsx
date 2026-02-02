import { Shield, Check, Clock } from 'lucide-react';

export function InsuranceSection() {
  return (
    <section className="w-full bg-[#072b07] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-40 -right-20 w-96 h-96 bg-[#59c159] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 -left-20 w-96 h-96 bg-[#126812] rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-[119px] py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="flex flex-col space-y-6 lg:space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 lg:px-5 py-2 lg:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full self-start">
              <Shield className="w-4 h-4 lg:w-5 lg:h-5 text-[#e3fee3]" />
              <span className="text-xs lg:text-sm font-bold text-[#e3fee3]">
                100% Covered by Medicaid
              </span>
            </div>

            <div className="space-y-4 lg:space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[48px] font-bold text-white leading-tight">
                Cost Should Never Be a
                <br />
                Barrier.
              </h2>
              
              <div className="space-y-3">
                <p className="text-base sm:text-lg text-[rgba(227,254,227,0.9)]">
                  Our services are approved by Medicaid Providers,
                </p>
                <p className="text-base sm:text-lg text-[rgba(227,254,227,0.9)]">
                  There will be no additional cost to your Medicaid package.
                </p>
              </div>
            </div>

            {/* Benefits List */}
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-[#59c159] to-[#126812] border border-white/20 shadow-lg">
                  <Check className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
                <span className="text-base lg:text-lg font-medium text-white">
                  100% Medicaid Covered
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-[#59c159] to-[#126812] border border-white/20 shadow-lg">
                  <Check className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
                <span className="text-base lg:text-lg font-medium text-white">
                  No Hidden Fees
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-[#59c159] to-[#126812] border border-white/20 shadow-lg">
                  <Check className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
                <span className="text-base lg:text-lg font-medium text-white">
                  We Handle the Paperwork
                </span>
              </div>
            </div>
          </div>

          {/* Right - Insurance Partners Card */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-[40px] p-8 lg:p-12 shadow-2xl">
            <div className="space-y-6 lg:space-y-8">
              {/* Header */}
              <h3 className="text-2xl lg:text-3xl font-bold text-white text-center">
                Proud Insurance Partners
              </h3>

              {/* Currently Accepted */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#59c159]" />
                  <span className="text-xs lg:text-sm font-bold text-[#e3fee3]">
                    Currently Accepted
                  </span>
                </div>
                
                <div className="bg-white border-2 border-[#59c159] rounded-xl p-4 lg:p-5 shadow-lg">
                  <p className="text-base lg:text-lg font-bold text-[#126812] text-center">
                    Superior HealthPlan
                  </p>
                </div>
              </div>

              {/* Coming Soon */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-white/60" />
                  <span className="text-xs lg:text-sm font-bold text-white/60">
                    Coming Soon
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white border border-gray-200 rounded-xl p-4 shadow">
                    <p className="text-sm lg:text-base font-semibold text-gray-600 text-center">
                      Molina Healthcare
                    </p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl p-4 shadow">
                    <p className="text-sm lg:text-base font-semibold text-gray-600 text-center">
                      United Healthcare
                    </p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl p-4 shadow">
                    <p className="text-sm lg:text-base font-semibold text-gray-600 text-center">
                      Cook Children's
                    </p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl p-4 shadow">
                    <p className="text-sm lg:text-base font-semibold text-gray-600 text-center">
                      Aetna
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
