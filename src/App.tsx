import { useState, useEffect } from 'react';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { EngineeringPhilosophy } from './components/EngineeringPhilosophy';
import { ApiWatchdogCaseStudy } from './components/ApiWatchdogCaseStudy';
import { DeploymentPlatformCaseStudy } from './components/DeploymentPlatformCaseStudy';
import { TechStackAndConcepts } from './components/TechStackAndConcepts';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'architecture', 'api-watchdog', 'deployment-platform', 'skills', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ backgroundColor: 'var(--color-canvas)', minHeight: '100vh' }}>
      <TopNav activeSection={activeSection} />
      <main>
        <HeroSection />
        <EngineeringPhilosophy />
        <ApiWatchdogCaseStudy />
        <DeploymentPlatformCaseStudy />
        <TechStackAndConcepts />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
