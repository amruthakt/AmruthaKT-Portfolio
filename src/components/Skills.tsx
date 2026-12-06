import { motion } from 'motion/react';
import { Code2, Globe, BrainCircuit, Wrench, Check } from 'lucide-react';
import { portfolioData, SkillCategory } from '../data/portfolioData';

const categoryConfig: Record<
  SkillCategory['accent'],
  {
    icon: typeof Code2;
    iconBg: string;
    topBar: string;
    checkColor: string;
  }
> = {
  violet: {
    icon: Code2,
    iconBg: 'bg-violet-500/15 text-violet-700 dark:text-violet-300',
    topBar: 'from-violet-600 to-purple-500',
    checkColor: 'text-violet-600 dark:text-violet-400',
  },
  blue: {
    icon: Globe,
    iconBg: 'bg-blue-500/15 text-blue-700 dark:text-blue-300',
    topBar: 'from-blue-600 to-indigo-500',
    checkColor: 'text-blue-600 dark:text-blue-400',
  },
  pink: {
    icon: BrainCircuit,
    iconBg: 'bg-pink-500/15 text-pink-700 dark:text-pink-300',
    topBar: 'from-pink-600 to-violet-500',
    checkColor: 'text-pink-600 dark:text-pink-400',
  },
  indigo: {
    icon: Wrench,
    iconBg: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
    topBar: 'from-indigo-600 to-blue-500',
    checkColor: 'text-indigo-600 dark:text-indigo-400',
  },
};

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-pink-600 dark:text-pink-400">
            Capabilities &amp; Stack
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Core languages, frameworks, machine learning libraries, and developer tools I work with.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {portfolioData.skillCategories.map((category, idx) => {
            const config = categoryConfig[category.accent];
            const Icon = config.icon;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden rounded-3xl p-6 glass-surface transition-transform duration-200 hover:-translate-y-1"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${config.topBar}`}
                />

                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${config.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 divide-y divide-slate-200/70 dark:divide-violet-500/15">
                  {category.items.map((skill) => (
                    <li key={skill.name} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-start gap-2.5">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${config.checkColor}`} />
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {skill.name}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                            {skill.detail}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
