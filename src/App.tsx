import {useState} from 'react';
import {Analytics} from '@vercel/analytics/react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {OffersSection} from './components/OffersSection';
import {ProductsSection} from './components/ProductsSection';
import {TestimonialsSection} from './components/TestimonialsSection';
import type {SpecialOffer} from './data/bakeryData';

export default function App() {
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);
  const [selectedOfferId, setSelectedOfferId] = useState<string>('');

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleToggleProduct = (productId: string) => {
    setSelectedProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleSelectOffer = (offer: SpecialOffer) => {
    setSelectedOfferId(offer.id);
    scrollToSection('#contact');
  };

  const totalInquiryItems = selectedProductIds.length + (selectedOfferId ? 1 : 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF9F5] text-[#3B231A]">
      <Navbar
        inquiryCount={totalInquiryItems}
        onOpenInquiry={() => scrollToSection('#contact')}
      />

      <main className="flex-1">
        <Hero
          onExploreMenu={() => scrollToSection('#menu')}
          onDiscoverStory={() => scrollToSection('#about')}
        />
        <AboutSection />
        <ProductsSection
          selectedProductIds={selectedProductIds}
          onToggleProduct={handleToggleProduct}
        />
        <OffersSection
          selectedOfferId={selectedOfferId}
          onSelectOffer={handleSelectOffer}
        />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection
          selectedProductIds={selectedProductIds}
          onRemoveProduct={handleToggleProduct}
          selectedOfferId={selectedOfferId}
          onClearOffer={() => setSelectedOfferId('')}
        />
      </main>

      <Footer />
      <Analytics />
    </div>
  );
}
