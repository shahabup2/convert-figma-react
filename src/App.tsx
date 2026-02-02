import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CommunityPartnersSection } from './components/CommunityPartnersSection';
import { FamilySection } from './components/FamilySection';
import { ServicesSection } from './components/ServicesSection';
import { InsuranceSection } from './components/InsuranceSection';
import { ContactFormSection } from './components/ContactFormSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-white">
      <Header />
      <main className="w-full">
        <HeroSection />
        <CommunityPartnersSection />
        <FamilySection />
        <ServicesSection />
        <InsuranceSection />
        <ContactFormSection />
      </main>
      <Footer />
    </div>
  );
}
