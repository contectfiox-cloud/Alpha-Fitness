import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";

import ReviewsSection from "@/components/sections/ReviewsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />

      <ReviewsSection />
      <ContactSection />
    </>
  );
}
