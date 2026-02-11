import { LanguageProvider } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BeerCatalog from '@/components/BeerCatalog';
import About from '@/components/About';
import Events from '@/components/Events';
import Visit from '@/components/Visit';
import Footer from '@/components/Footer';

const Index = () => (
  <LanguageProvider>
    <Navbar />
    <main>
      <Hero />
      <BeerCatalog />
      <About />
      <Events />
      <Visit />
    </main>
    <Footer />
  </LanguageProvider>
);

export default Index;
