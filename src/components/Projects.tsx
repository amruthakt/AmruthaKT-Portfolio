import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FolderGit2, Github, Layers } from 'lucide-react';
import { portfolioData, ProjectCategory, ProjectItem } from '../data/portfolioData';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
  onPlaceholderNotice: (title: string, message: string, fieldHint: string) => void;
}

const categories: ProjectCategory[] = [
  'All',
  'Machine Learning & AI',
  'Web Development',
  'Computer Vision',
];

export function Projects({ onSelectProject, onPlaceholderNotice }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.category === activeCategory);

  const handleGithubClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    project: ProjectItem
  ) => {
    if (project.isPlaceholderRepo) {
      e.preventDefault();
      onPlaceholderNotice(
        'Editable GitHub Repository Placeholder',
        `This repository button for "${project.title}" currently points to an editable placeholder. Add your real GitHub repository URL so recruiters and interviewers can inspect your source code directly.`,
        `portfolioData.projects (id: "${project.id}") -> githubUrl & set isPlaceholderRepo: false`
      );
    }
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-700 dark:text-violet-300">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Practical applications spanning machine learning, computer vision, energy analytics,
              and full-stack web engineering.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl p-1.5 glass-surface self-start md:self-auto"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/5 dark:hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const imgFailed = failedImages[project.id];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-3xl glass-surface transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-violet-950/10 dark:hover:shadow-black/50"
              >
                {/* Project Visual */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  {!imgFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br ${project.accentGradient} p-6 text-white`}
                    >
                      <Layers className="h-9 w-9 opacity-90" />
                      <p className="font-display text-center text-sm font-semibold">
                        {project.title}
                      </p>
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Quiet unboxed category kicker */}
                  <p className="text-xs font-semibold text-violet-700 dark:text-violet-300">
                    {project.category}
                  </p>

                  <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-slate-900 dark:text-white">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left hover:text-violet-700 dark:hover:text-violet-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.shortDescription}
                  </p>

                  {/* Unboxed technology list with typographic separators */}
                  <div className="mt-5 border-t border-slate-200/70 dark:border-violet-500/15 pt-4">
                    <p className="font-mono text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleGithubClick(e, project)}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-violet-500/25 bg-white/80 dark:bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors hover:border-violet-500 hover:text-violet-700 dark:hover:text-violet-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-500/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                    >
                      <FolderGit2 className="h-4 w-4" />
                      <span>Project Overview</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
