import { useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  message: string;
  additionalChildren: boolean;
  captcha: boolean;
  consent: boolean;
}

export function ContactFormSection() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    city: '',
    message: '',
    additionalChildren: false,
    captcha: false,
    consent: false
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validateForm = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.city) {
      newErrors.city = 'Please select a city';
    }
    if (!formData.captcha) {
      newErrors.captcha = 'Please verify you are not a robot';
    }
    if (!formData.consent) {
      newErrors.consent = 'You must consent to receive messages';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      console.log('Form submitted:', formData);
      alert('Thank you! We will contact you within 24 hours.');
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        city: '',
        message: '',
        additionalChildren: false,
        captcha: false,
        consent: false
      });
      setErrors({});
    }
  };

  const handleChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contact" className="w-full bg-[#f9fdf9] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-[87px] py-16 sm:py-24 lg:py-32">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[48px] font-bold text-[#072b07] mb-4 lg:mb-6">
            Take the First Step Today
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600">
            Fill out this simple form to check eligibility. We will call you within 24 hours.
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-2xl mx-auto bg-white rounded-[32px] p-6 sm:p-8 lg:p-12 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5 lg:space-y-6">
            {/* Name Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
              <div className="space-y-1.5">
                <label className="block text-xs lg:text-sm font-medium text-[#5a6b5a]">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  placeholder="First Name"
                  className={`w-full px-4 py-3 lg:py-3.5 bg-[#f7f9f7] border ${
                    errors.firstName ? 'border-red-500' : 'border-[#e0e6e0]'
                  } rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-[#59c159] focus:border-transparent transition-all`}
                />
                {errors.firstName && (
                  <p className="text-xs text-red-500">{errors.firstName}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs lg:text-sm font-medium text-[#5a6b5a]">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  placeholder="Last Name"
                  className={`w-full px-4 py-3 lg:py-3.5 bg-[#f7f9f7] border ${
                    errors.lastName ? 'border-red-500' : 'border-[#e0e6e0]'
                  } rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-[#59c159] focus:border-transparent transition-all`}
                />
                {errors.lastName && (
                  <p className="text-xs text-red-500">{errors.lastName}</p>
                )}
              </div>
            </div>

            {/* Contact Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
              <div className="space-y-1.5">
                <label className="block text-xs lg:text-sm font-medium text-[#5a6b5a]">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="Phone Number"
                  className={`w-full px-4 py-3 lg:py-3.5 bg-[#f7f9f7] border ${
                    errors.phone ? 'border-red-500' : 'border-[#e0e6e0]'
                  } rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-[#59c159] focus:border-transparent transition-all`}
                />
                {errors.phone && (
                  <p className="text-xs text-red-500">{errors.phone}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs lg:text-sm font-medium text-[#5a6b5a]">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="Email Address"
                  className={`w-full px-4 py-3 lg:py-3.5 bg-[#f7f9f7] border ${
                    errors.email ? 'border-red-500' : 'border-[#e0e6e0]'
                  } rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-[#59c159] focus:border-transparent transition-all`}
                />
                {errors.email && (
                  <p className="text-xs text-red-500">{errors.email}</p>
                )}
              </div>
            </div>

            {/* City Select */}
            <div className="space-y-1.5">
              <label className="block text-xs lg:text-sm font-medium text-[#5a6b5a]">
                Which City are you nearest? <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={formData.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  className={`w-full px-4 py-3 lg:py-3.5 bg-[#f7f9f7] border ${
                    errors.city ? 'border-red-500' : 'border-[#e0e6e0]'
                  } rounded-xl text-base appearance-none focus:outline-none focus:ring-2 focus:ring-[#59c159] focus:border-transparent transition-all ${
                    !formData.city ? 'text-gray-400' : 'text-[#4a5a4a]'
                  }`}
                >
                  <option value="">Select a city</option>
                  <option value="houston">Houston</option>
                  <option value="dallas">Dallas</option>
                  <option value="fort-worth">Fort Worth</option>
                  <option value="austin">Austin</option>
                  <option value="san-antonio">San Antonio</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7b6b] pointer-events-none" />
              </div>
              {errors.city && (
                <p className="text-xs text-red-500">{errors.city}</p>
              )}
              <div className="flex items-start gap-2 mt-2">
                <Info className="w-3 h-3 text-[#8a9b8a] mt-0.5 flex-shrink-0" />
                <p className="text-xs text-[#8a9b8a]">
                  This helps us route you to the right local team.
                </p>
              </div>
            </div>

            {/* Message Textarea */}
            <div className="space-y-1.5">
              <label className="block text-xs lg:text-sm font-medium text-[#5a6b5a]">
                How can we help? (Optional)
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Tell us about your situation..."
                rows={4}
                className="w-full px-4 py-3 bg-[#f7f9f7] border border-[#e0e6e0] rounded-xl text-base resize-none focus:outline-none focus:ring-2 focus:ring-[#59c159] focus:border-transparent transition-all"
              />
            </div>

            {/* Additional Children Checkbox */}
            <div className="flex items-start gap-3 px-1">
              <input
                type="checkbox"
                id="additionalChildren"
                checked={formData.additionalChildren}
                onChange={(e) => handleChange('additionalChildren', e.target.checked)}
                className="w-5 h-5 mt-0.5 border-2 border-gray-400 rounded text-[#126812] focus:ring-2 focus:ring-[#59c159]"
              />
              <label htmlFor="additionalChildren" className="text-xs lg:text-sm text-[#4a5a4a] cursor-pointer">
                I have an additional Child/Children I would like to receive services.
              </label>
            </div>

            {/* Captcha */}
            <div className="space-y-2">
              <label className="block text-xs lg:text-sm font-medium text-[#5a6b5a]">
                Captcha
              </label>
              <div className="bg-[#f9f9f9] border border-[#d3d3d3] rounded-lg p-4 lg:p-6">
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    id="captcha"
                    checked={formData.captcha}
                    onChange={(e) => handleChange('captcha', e.target.checked)}
                    className="w-7 h-7 border-2 border-gray-400 rounded text-[#1a2e1a] focus:ring-2 focus:ring-[#59c159]"
                  />
                  <label htmlFor="captcha" className="text-xs lg:text-sm text-[#4a4a4a] cursor-pointer">
                    I'm not a robot
                  </label>
                  <div className="ml-auto flex flex-col items-center">
                    <div className="w-8 h-8 mb-1">
                      <svg viewBox="0 0 32 32" fill="none">
                        <path d="M29.5 10.29V21.709L16 29.4229L2.5 21.709V10.29L16 2.57617L29.5 10.29Z" fill="#4285F4" stroke="black"/>
                        <path d="M28.9912 10L16 17.4229L3.00781 10L16 2.57617L28.9912 10Z" fill="#EA4335" stroke="black"/>
                        <path d="M15.5 18.29V29.1377L2.5 21.709V10.8613L15.5 18.29Z" fill="#34A853" stroke="black"/>
                        <path d="M29.5 21.709L16.5 29.1377V18.29L29.5 10.8613V21.709Z" fill="#FBBC05" stroke="black"/>
                      </svg>
                    </div>
                    <div className="text-[8px] text-gray-500">reCAPTCHA</div>
                    <div className="text-[6px] text-gray-400">Privacy - Terms</div>
                  </div>
                </div>
              </div>
              {errors.captcha && (
                <p className="text-xs text-red-500">{errors.captcha}</p>
              )}
            </div>

            {/* Consent Checkbox */}
            <div className="flex items-start gap-3 px-1">
              <input
                type="checkbox"
                id="consent"
                checked={formData.consent}
                onChange={(e) => handleChange('consent', e.target.checked)}
                className={`w-5 h-5 mt-0.5 border-2 ${
                  errors.consent ? 'border-red-500' : 'border-gray-400'
                } rounded text-[#126812] focus:ring-2 focus:ring-[#59c159]`}
              />
              <label htmlFor="consent" className="text-xs lg:text-sm text-[#4a5a4a] leading-relaxed cursor-pointer">
                By checking this box, I consent to receive transactional messages related to my account and services I have requested. These messages may include appointment reminders, order confirmations, and account notifications among others. Message frequency may vary. Message & Data rates may apply. Reply HELP for help or STOP to opt out.
              </label>
            </div>
            {errors.consent && (
              <p className="text-xs text-red-500 px-1">{errors.consent}</p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full px-8 py-4 lg:py-5 bg-[#0a2610] text-white text-base lg:text-lg font-semibold rounded-full hover:bg-[#126812] hover:shadow-[0px_6px_20px_0px_rgba(18,104,18,0.4)] active:scale-98 transition-all duration-200 shadow-lg mt-6"
            >
              Get My Free Consultation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}