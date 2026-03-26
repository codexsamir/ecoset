import { CTABanner } from '@/components/ecoset/CTABanner';
import { FeaturesBento } from '@/components/ecoset/FeaturesBento';
import { Footer } from '@/components/ecoset/Footer';
import { HeroSection } from '@/components/ecoset/HeroSection';
import { Navbar } from '@/components/ecoset/Navbar';
import { NewsletterSection } from '@/components/ecoset/NewsletterSection';
import { ServicesGrid } from '@/components/ecoset/ServicesGrid';
import { TestimonialsSection } from '@/components/ecoset/TestimonialsSection';
import { TrustBadges } from '@/components/ecoset/TrustBadges';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustBadges />
        <FeaturesBento />
        <ServicesGrid />
        <TestimonialsSection />
        <CTABanner />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
