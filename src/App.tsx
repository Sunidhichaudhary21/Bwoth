import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProductsSection } from './components/ProductsSection';
import { MissionVisionSection } from './components/MissionVisionSection';
import { BuybackSection } from './components/BuybackSection';
import { BrandAssociationSection } from './components/BrandAssociationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="bg-surface-50 min-h-screen text-text-main font-sans">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <MissionVisionSection />
      <BuybackSection />
      <BrandAssociationSection />
      <ContactSection /> 
      <Footer />
    </div>
  );
}

export default App;