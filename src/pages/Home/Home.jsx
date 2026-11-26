import React from "react";
import CloudHeroScene from "../../modules/home-scene/CloudHeroScene";
import AboutTeaser from "../../modules/home-sections/AboutTeaser";
import PopularDestinationsSection from "../../modules/home-sections/PopularDestinationsSection";
import WhyChooseUsSection from "../../modules/home-sections/WhyChooseUsSection";
import TestimonialsSection from "../../modules/home-sections/TestimonialsSection";
import FinalCtaSection from "../../modules/home-sections/FinalCtaSection";

export default function Home() {
  return (
    <div className="roamy-home-page" style={{ background: "var(--cream)", minHeight: "100vh" }}>
      {/* 1. Cloud Hero Scene with Pinned GSAP ScrollTrigger & Skydiver */}
      <CloudHeroScene />

      {/* 2. About Teaser: Statement, Parallax Photos, Stats Band */}
      <AboutTeaser />

      {/* 3. Travel Inspiration & Popular Destinations (9 cards linking to Explore) */}
      <PopularDestinationsSection />

      {/* 4. Why Choose Roamy Vibes (5 pillars with luxury icons) */}
      <WhyChooseUsSection />

      {/* 5. Testimonials (hidden automatically if no verified reviews exist) */}
      <TestimonialsSection reviews={[]} />

      {/* 6. Final Call to Action */}
      <FinalCtaSection />

    </div>
  );
}
