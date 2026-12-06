import { useEffect, useState } from 'react';
import { CertificateItem, ProjectItem } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { SkillsAndContact } from './components/SkillsAndContact';
import {
  CertificateLightbox,
  ProjectModal,
  ResumeModal,
} from './components/Modals';

type ThemeMode = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access failures
    }
    return 'dark';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage write failures
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#090D16] dark:text-[#F1F5F9] flex flex-col transition-colors duration-200">
      <Navbar />

      <main className="flex-1">
        <HeroSection
          theme={theme}
          onToggleTheme={setTheme}
          onSelectProject={setSelectedProject}
          onOpenResumeModal={() => setResumeOpen(true)}
        />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <CertificatesSection onSelectCertificate={setSelectedCertificate} />
        <SkillsAndContact />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CertificateLightbox
        certificate={selectedCertificate}
        onSelectCertificate={setSelectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
