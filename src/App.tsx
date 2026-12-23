import { HeroSection } from './components/HeroSection';
import { GallerySection } from './components/GallerySection';
import {
  SpecsAndSizeSection,
  StorySection,
} from './components/SpecsAndSizeSection';
import { ScenesAndVideoSection } from './components/ScenesAndVideoSection';
import {
  PurchaseAndFaqSection,
  StickyMobileBuyBar,
} from './components/PurchaseAndFaqSection';
import { PRODUCT, isPriceConfirmed } from './data/product';

export default function App() {
  return (
    <div
      className={`min-h-[100svh] bg-[#08080A] text-[#F2EFE8] ${
        isPriceConfirmed ? 'pb-20 md:pb-0' : ''
      }`}
    >
      <main>
        <HeroSection />
        <GallerySection />
        <StorySection />
        <SpecsAndSizeSection />
        <ScenesAndVideoSection />
        <PurchaseAndFaqSection />
      </main>

      <footer className="border-t border-[#F2EFE8]/10 bg-[#08080A] px-5 py-12 text-center sm:px-8">
        <p className="font-serif text-sm font-semibold tracking-[0.2em] text-[#F2EFE8]">
          {PRODUCT.brandName} / {PRODUCT.brandAbbr}
        </p>
        <p className="mt-3 text-xs tracking-[0.08em] text-[#B5B0A5]">
          © {PRODUCT.copyrightYear} {PRODUCT.brandName}
        </p>
      </footer>

      <StickyMobileBuyBar />
    </div>
  );
}
