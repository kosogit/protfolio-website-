import { useState } from 'react';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { IndexView } from './components/IndexView';
import { Navbar, NavSection, PageView } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('index');
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleNavigate = (page: PageView, sectionId?: NavSection) => {
    setActivePage(page);

    if (page === 'index') {
      const nextSection = sectionId ?? 'home';
      setActiveSection(nextSection);

      if (nextSection === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      window.requestAnimationFrame(() => {
        const target = document.getElementById(nextSection);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#f6f7f8] text-[#181c20]">
      <Navbar
        activePage={activePage}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {activePage === 'index' ? (
          <IndexView
            onOpenContact={() => handleNavigate('contact')}
            onSelectProject={(project) => setSelectedProject(project)}
            onOpenResume={() => setResumeOpen(true)}
          />
        ) : (
          <ContactView />
        )}
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onOpenContact={() => handleNavigate('contact')}
      />
    </div>
  );
}
