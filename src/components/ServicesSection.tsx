import imgImage from "figma:asset/494fe5e480ec76fda1998770ae4f11b59ba49199.png";
import imgImage1 from "figma:asset/503ee2440039379a7c7b05f6a9e4e4ec6e5225e1.png";
import imgImage2 from "figma:asset/019fc80d97bab559c4831ad8465ac93ddcf334c1.png";
import imgImage3 from "figma:asset/ea4c0e1a27f895dc501fe6637ec1d31a2c2d450d.png";
import imgImage4 from "figma:asset/b61c673e70c188b73cdff84612b8814d8e0029a1.png";
import imgImage5 from "figma:asset/0aa88c630045ab8bbe120201d9c4d2309ce3f068.png";
import { Sparkles, Users, Heart, ArrowRight } from 'lucide-react';

interface ServiceCard {
  image: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
  badgeColor?: string;
}

const services: ServiceCard[] = [
  {
    image: imgImage,
    icon: <Sparkles className="w-5 h-5" />,
    title: "Behavioral Skills",
    description: "We teach practical skills to help children manage anger, listen better, and make positive choices at home and school.",
    badge: "Core Service",
    badgeColor: "bg-[#e3fee3] text-[#126812]"
  },
  {
    image: imgImage1,
    icon: <Users className="w-5 h-5" />,
    title: "Family Counseling",
    description: "Strengthen your family bond. We help you communicate better and solve problems together.",
    badge: "Most Popular",
    badgeColor: "bg-[#e3fee3] text-[#126812]"
  },
  {
    image: imgImage2,
    icon: <Heart className="w-5 h-5" />,
    title: "Crisis Intervention",
    description: "Immediate support when you need it most. Our team is ready to help your family navigate difficult moments.",
    badge: "24/7 Available",
    badgeColor: "bg-red-50 text-red-700"
  },
  {
    image: imgImage3,
    icon: <Sparkles className="w-5 h-5" />,
    title: "Parent Training",
    description: "Learn effective strategies to support your child's development and manage challenging behaviors at home.",
    badge: "Core Service",
    badgeColor: "bg-[#e3fee3] text-[#126812]"
  },
  {
    image: imgImage4,
    icon: <Users className="w-5 h-5" />,
    title: "School Support",
    description: "We work with teachers and school staff to ensure your child receives consistent support across all environments.",
    badge: "Collaborative",
    badgeColor: "bg-blue-50 text-blue-700"
  },
  {
    image: imgImage5,
    icon: <Heart className="w-5 h-5" />,
    title: "Community Resources",
    description: "Connect with local programs, support groups, and services to strengthen your family's support network.",
    badge: "Free Resources",
    badgeColor: "bg-purple-50 text-purple-700"
  }
];

export function ServicesSection() {
  return (
    <section className="w-full bg-[#f9fdf9] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-[87px] py-16 sm:py-20 lg:py-32">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[48px] font-bold text-[#072b07] mb-4 lg:mb-6">
            Real Support for Real Life
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600">
            Comprehensive services designed to meet your family where they are.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: ServiceCard }) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#59c159]/30 transition-all duration-300 hover:-translate-y-1">
      {/* Image with Overlay */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={service.image} 
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
        
        {/* Icon Badge */}
        <div className="absolute top-4 right-4 w-10 h-10 bg-[rgba(18,104,18,0.9)] rounded-xl shadow-lg flex items-center justify-center text-white">
          {service.icon}
        </div>

        {/* Title on Image */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-xl lg:text-2xl font-bold text-white">
            {service.title}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 lg:p-8 space-y-6">
        {/* Progress Indicator */}
        <div className="flex items-center gap-2">
          <div className="h-1 w-8 bg-gradient-to-r from-[#126812] to-[#59c159] rounded-full"></div>
          <div className="h-1 w-2 bg-[rgba(89,193,89,0.5)] rounded-full"></div>
          <div className="h-1 w-1 bg-[rgba(89,193,89,0.3)] rounded-full"></div>
        </div>

        {/* Description */}
        <p className="text-sm lg:text-base text-gray-600 leading-relaxed">
          {service.description}
        </p>

        {/* Footer with Badge */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className={`px-3 py-1.5 ${service.badgeColor} rounded-full flex items-center gap-2`}>
              <span className="text-xs font-semibold">{service.badge}</span>
            </div>
          </div>
          
          <button className="text-[#126812] hover:text-[#59c159] hover:translate-x-1 transition-all duration-200">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Decorative Dots */}
        <div className="flex items-center gap-3 justify-end">
          <div className="w-2 h-2 bg-[#126812] rounded-full"></div>
          <div className="w-2 h-2 bg-[#59c159] rounded-full"></div>
          <div className="w-2 h-2 bg-[#e3fee3] rounded-full"></div>
        </div>
      </div>
    </div>
  );
}