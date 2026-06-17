import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { EducationSection } from './sections/EducationSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { GitHubStatsSection } from './sections/GitHubStatsSection';
import { LeetCodeStatsSection } from './sections/LeetCodeStatsSection';
import { ContactSection } from './sections/ContactSection';

function App() {
  return (
    <div className="main-wrapper overflow-x-clip min-h-screen text-textSoft dark:text-[#D7E2EA] selection:bg-purple-500 selection:text-white">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <SkillsSection />
      <ServicesSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationSection />
      <CertificationsSection />
      <GitHubStatsSection />
      <LeetCodeStatsSection />
      <ContactSection />
    </div>
  );
}

export default App;
