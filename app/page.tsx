import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import TestimonialsSection from "@/components/testimonials";
import FeaturesSection from "@/components/features-section";
import WhyChooseUsSection from "@/components/why-choose-us";
import ProcessSection from "@/components/process-section";
import CTASection from "@/components/cta-section";
import FAQs from "@/components/faqs";
import FooterSection from "@/components/footer-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-16">
        <HeroSection />
        <TestimonialsSection />
        <FeaturesSection />
        <WhyChooseUsSection />
        <ProcessSection />
        <CTASection />
        <FAQs />
        <FooterSection />
      </div>
    </main>
  );
}
