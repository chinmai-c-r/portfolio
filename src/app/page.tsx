"use client";

import ExperienceSection from "./_common/components/HomePage/Experience";
import Footer from "./_common/components/HomePage/Footer";
import HeroSection from "./_common/components/HomePage/HeroSection";
import Projects from "./_common/components/HomePage/Projects/Projects";
import SkillsSection from "./_common/components/HomePage/Skills";
import ThemeSwitcher from "./_common/components/Theme";
import { ThemeWrapper } from "./_common/components/Theme/ThemeWrapper";

export default function Home() {
  return (
    <ThemeWrapper>
      <div className="relative w-full h-screen">
        <ThemeSwitcher />
        <HeroSection />
        <Projects />
        <ExperienceSection />
        <SkillsSection />
        <Footer />
      </div>
    </ThemeWrapper>
  );
}
