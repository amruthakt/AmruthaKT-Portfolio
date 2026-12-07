import { useEffect } from 'react';
import { Download, FileText, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadResume: () => void;
}

export function ResumeModal({ isOpen, onClose, onDownloadResume }: ResumeModalProps) {
  const { fileName } = portfolioData.resume;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-violet-500/25 bg-white dark:bg-slate-900 shadow-2xl">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-violet-500/20 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-700 dark:text-violet-300">
              <FileText className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h3
                id="resume-modal-title"
                className="truncate font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg"
              >
                {portfolioData.personal.name} — Resume
              </h3>
              <p className="truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                {fileName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white gradient-button whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-violet-500/25 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean Document Sheet Preview */}
        <div className="overflow-y-auto bg-slate-100 dark:bg-slate-950 p-4 sm:p-6">
          <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 text-slate-800 shadow-sm">
            <div className="border-b border-slate-200 pb-4">
              <h4 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                AMRUTHA K.T.
              </h4>
              <p className="mt-1 text-sm font-medium text-teal-700">
                Aspiring Web Developer | Computer Science and Engineering (AI &amp; ML) Student
              </p>
              <p className="mt-1 text-xs text-slate-600">
                GitHub: github.com/amruthakt
              </p>
            </div>

            <div className="mt-5 space-y-5 text-sm leading-relaxed">
              <section>
                <h5 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                  Professional Profile
                </h5>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Motivated third-semester AIML student with a Diploma in Computer Science and
                  Engineering and a strong interest in web development. Familiar with Python, HTML,
                  CSS and DBMS, with hands-on academic project experience. Eager to strengthen
                  software development skills and contribute to practical, user-focused projects.
                </p>
              </section>

              <section>
                <h5 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                  Education
                </h5>
                <div className="mt-2 space-y-2.5 text-xs text-slate-700">
                  <div>
                    <p className="font-semibold text-slate-900">
                      B.Tech – Computer Science and Engineering (Artificial Intelligence and Machine Learning) | REVA University, Bengaluru
                    </p>
                    <p className="text-slate-600">
                      2026 Batch · 3rd Semester (Lateral Entry) · Pursuing
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Diploma – Computer Science and Engineering | Raichur, Karnataka
                    </p>
                    <p className="text-slate-600">CGPA: 8.02</p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Schooling | Mother&apos;s Education Trust
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h5 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                  Technical Skills
                </h5>
                <ul className="mt-2 space-y-1 text-xs text-slate-700">
                  <li>
                    <span className="font-semibold text-slate-900">Programming:</span> Python
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900">Web Technologies:</span> HTML, CSS
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900">Database:</span> DBMS, MySQL (academic practice)
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900">Tools:</span> Visual Studio Code, Git, GitHub
                  </li>
                </ul>
              </section>

              <section>
                <h5 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                  Projects
                </h5>
                <div className="mt-2 space-y-2.5 text-xs text-slate-700">
                  <div>
                    <p className="font-semibold text-slate-900">Student Management System</p>
                    <p className="mt-0.5 text-slate-600">
                      Developed an academic web application concept to organize student information
                      and support student record management. Includes dashboard-oriented navigation
                      and sections for student details, attendance, academic records and reports.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Football Ticket Booking System</p>
                    <p className="mt-0.5 text-slate-600">
                      Created a web project concept for browsing football events and managing
                      ticket-booking information, applying front-end development skills and basic
                      application structure.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h5 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                  Certifications
                </h5>
                <ul className="mt-2 list-disc pl-5 space-y-0.5 text-xs text-slate-700">
                  <li>Infosys – Python</li>
                  <li>Infosys – Java</li>
                  <li>Infosys – CSS</li>
                </ul>
              </section>

              <section>
                <h5 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                  Achievements
                </h5>
                <ul className="mt-2 list-disc pl-5 text-xs text-slate-700">
                  <li>Secured a Diploma CGPA of 8.02 in Computer Science and Engineering.</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
