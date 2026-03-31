import { Navigation } from './components/navigation';
import { HeroSection } from './components/hero-section';
import { GapSection } from './components/gap-section';
import { MethodSection } from './components/method-section';
import { ProductSection } from './components/product-section';
import { BuildingSection } from './components/building-section';
import { Footer } from './components/footer';
import { ScrollProgress } from './components/scroll-progress';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--space-black)] text-[var(--star-white)] antialiased">
      <ScrollProgress />
      <Navigation />
      
      <main>
        <HeroSection />
        <GapSection />
        <div id="method">
          <MethodSection />
        </div>
        <div id="products">
          <ProductSection />
        </div>
        <div id="feed">
          <BuildingSection />
        </div>
        <div id="contact">
          <Footer />
        </div>
      </main>
    </div>
  );
}