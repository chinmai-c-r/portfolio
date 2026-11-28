"use client";

import About from "./_common/components/HomePage/About";
import ExperienceSection from "./_common/components/HomePage/Experience";
import Footer from "./_common/components/HomePage/Footer";
import HeroSection from "./_common/components/HomePage/HeroSection";
import Nav from "./_common/components/HomePage/Nav";
import Projects from "./_common/components/HomePage/Projects/Projects";
import SkillsSection from "./_common/components/HomePage/Skills";
import ThemeSwitcher from "./_common/components/Theme";
import { ThemeWrapper } from "./_common/components/Theme/ThemeWrapper";
import Cursor from "./_common/components/fx/Cursor";
import Konami from "./_common/components/fx/Konami";
import ScrollProgress from "./_common/components/fx/ScrollProgress";
import ResumeLink from "./_common/components/ResumeLink";

export default function Home() {
  return (
    <ThemeWrapper className="bg-background text-foreground">
      <ScrollProgress />
      <ResumeLink />
      <Cursor />
      <Konami />
      <Nav />
      <ThemeSwitcher />
      <main className="relative w-full overflow-x-clip">
        <HeroSection />
        <About />
        <ExperienceSection />
        <Projects />
        <SkillsSection />
        <Footer />
      </main>
    </ThemeWrapper>
  );
}
