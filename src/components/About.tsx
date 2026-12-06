import { motion } from 'motion/react';
import { Code2, Cpu, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const focusIcons = [Code2, Layers, Cpu];

export function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Section header & editorial bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-semibold text-violet-700 dark:text-violet-300">
              About Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
              {about.heading}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-7 text-slate-600 dark:text-slate-300">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Right column: Core focus areas separated by clean spacing and hairline dividers */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl p-6 sm:p-8 glass-surface">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Core Areas of Interest
              </h3>
              <div className="mt-6 divide-y divide-slate-200/70 dark:divide-violet-500/15">
                {about.focusAreas.map((area, idx) => {
                  const Icon = focusIcons[idx % focusIcons.length];
                  return (
                    <div key={area.title} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 via-blue-500/15 to-pink-500/15 text-violet-700 dark:text-violet-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                            {area.title}
                          </h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {area.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
