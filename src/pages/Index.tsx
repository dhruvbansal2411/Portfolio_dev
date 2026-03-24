import { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import EducationSection from '@/components/EducationSection';
import PublicationsSection from '@/components/PublicationsSection';
import WhyHireMe from '@/components/WhyHireMe';
import AchievementsSection from '@/components/AchievementsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { useRevealOnScroll } from '@/hooks/useScrollReveal';

const PageLoader = ({ hidden }: { hidden: boolean }) => (
  <div className={`page-loader ${hidden ? 'hidden' : ''}`}>
    <div className="flex flex-col items-center gap-4">
      <div
        className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary"
        style={{ animation: 'loader-spin 0.8s linear infinite' }}
      />
      <span className="text-primary font-display font-bold text-xl tracking-widest">DB.</span>
    </div>
  </div>
);

const Index = () => {
  const [loaded, setLoaded] = useState(false);
  useRevealOnScroll();

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <PageLoader hidden={loaded} />
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <PublicationsSection />
        <WhyHireMe />
        <AchievementsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
