import { useEffect, useState } from 'react';
import { X, Github, CheckCircle2, Layers } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPlaceholderNotice: (title: string, message: string, fieldHint: string) => void;
}

export function ProjectModal({ project, onClose, onPlaceholderNotice }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const handleGithubClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (project.isPlaceholderRepo) {
      e.preventDefault();
      onPlaceholderNotice(
        'Editable GitHub Repository Placeholder',
        `This repository button for "${project.title}" currently points to an editable placeholder. Add your real GitHub repository URL in the data file to link directly to your code.`,
        `portfolioData.projects (id: "${project.id}") -> githubUrl & set isPlaceholderRepo: false`
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm transition-opacity"
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-violet-500/25 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/70 text-white backdrop-blur-md transition-colors hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br ${project.accentGradient} p-6 text-white`}
            >
              <Layers className="h-10 w-10" />
              <p className="font-display text-lg font-semibold">{project.title}</p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="text-xs font-semibold text-violet-300">{project.category}</p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-xl font-bold text-white sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {project.fullDescription}
          </p>

          <div className="mt-6">
            <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Key Technical Highlights
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-slate-200 dark:border-violet-500/20 pt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Technologies Used
              </p>
              <p className="mt-1 font-mono text-xs text-slate-800 dark:text-slate-200">
                {project.technologies.join(' · ')}
              </p>
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleGithubClick}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white gradient-button whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <Github className="h-4 w-4" />
              <span>View Repository</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
