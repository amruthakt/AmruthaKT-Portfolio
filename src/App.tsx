import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { Resume } from './components/Resume';
import { ResumeModal } from './components/ResumeModal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PlaceholderInfoModal, PlaceholderNotice } from './components/PlaceholderInfoModal';
import { portfolioData, ProjectItem } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);
  const [placeholderNotice, setPlaceholderNotice] = useState<PlaceholderNotice | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('amrutha-portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const openPlaceholderNotice = (title: string, message: string, fieldHint: string) => {
    setPlaceholderNotice({ title, message, fieldHint });
  };

  const handleOpenResume = () => {
    setIsResumeOpen(true);
  };

  const handleDownloadResume = async () => {
    const { filePath, fileName } = portfolioData.resume;

    try {
      const response = await fetch(filePath);
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && !contentType.includes('text/html')) {
        const arrayBuffer = await response.arrayBuffer();
        const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
        const blobUrl = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = fileName;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
        setDownloadToast(`Downloading ${fileName}`);
        setTimeout(() => setDownloadToast(null), 3500);
        return;
      }
    } catch {
      // Fall through to helpful notice if missing
    }

    openPlaceholderNotice(
      'Resume PDF Not Added Yet',
      `To enable one-click PDF downloads, place your resume file at public${filePath} (or update the configurable path in the data file).`,
      `portfolioData.resume.filePath ("${filePath}") & set isPlaceholderFile: false`
    );
  };

  return (
    <div className="min-h-screen bg-mesh-light text-slate-900 dark:text-slate-100">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={handleOpenResume}
      />

      <main>
        <Hero
          onDownloadResume={handleDownloadResume}
          onPlaceholderNotice={openPlaceholderNotice}
        />
        <About />
        <Education />
        <Skills />
        <Projects
          onSelectProject={setSelectedProject}
          onPlaceholderNotice={openPlaceholderNotice}
        />
        <Resume
          onDownloadResume={handleDownloadResume}
          onOpenResume={handleOpenResume}
        />
        <Contact onPlaceholderNotice={openPlaceholderNotice} />
      </main>

      <Footer onPlaceholderNotice={openPlaceholderNotice} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPlaceholderNotice={openPlaceholderNotice}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onDownloadResume={handleDownloadResume}
      />

      <PlaceholderInfoModal
        notice={placeholderNotice}
        onClose={() => setPlaceholderNotice(null)}
      />

      {downloadToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl bg-slate-900 dark:bg-white px-4 py-3 text-sm font-medium text-white dark:text-slate-900 shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 dark:text-emerald-600" />
          <span>{downloadToast}</span>
        </div>
      )}
    </div>
  );
}
