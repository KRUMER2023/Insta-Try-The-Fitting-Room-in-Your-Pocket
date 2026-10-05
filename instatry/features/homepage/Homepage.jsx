import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "./HeroSection";
import FeatureCategoryStrip from "./FeatureCategoryStrip";
import ProblemSolutionSection from "./ProblemSolutionSection";
import FeaturesSection from "./FeaturesSection";
import HowItWorksSection from "./HowItWorksSection";
import StyleGallerySection from "./StyleGallerySection";
import ComparisonSection from "./ComparisonSection";
import FinalCTASection from "./FinalCTASection";
import { Agentation } from "agentation";

export default function Homepage() {

  return (
    <div className="min-h-screen flex flex-col bg-[#08080A] text-gray-200 antialiased overflow-x-hidden">
      {process.env.NODE_ENV === "development" && <Agentation />}
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeatureCategoryStrip />
        <ProblemSolutionSection />
        <FeaturesSection />
        <HowItWorksSection />
        <StyleGallerySection />
        <ComparisonSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
}
