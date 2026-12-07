/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * Edit this single file to update your personal details, links,
 * skills, education, projects, and resume file path.
 */

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  isGithubPlaceholder: boolean;
  isLinkedinPlaceholder: boolean;
  isEmailPlaceholder: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  fieldNote: string;
  accent: 'violet' | 'blue';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'violet' | 'blue' | 'pink' | 'indigo';
  items: {
    name: string;
    detail: string;
  }[];
}

export type ProjectCategory =
  | 'All'
  | 'Machine Learning & AI'
  | 'Web Development'
  | 'Computer Vision';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  /**
   * Replace `githubUrl` with your actual repository URL and set
   * `isPlaceholderRepo` to `false` once published on GitHub.
   */
  githubUrl: string;
  isPlaceholderRepo: boolean;
  accentGradient: string;
}

export const portfolioData = {
  personal: {
    name: 'Amrutha K.T.',
    title: 'Aspiring Software Developer',
    introduction:
      "Hi, I'm Amrutha K.T. I'm a Computer Science and Engineering (AI & ML) student passionate about software development, programming, artificial intelligence, machine learning, and building innovative solutions.",
    profileImage: '/assets/aistudio/Professional_Portrait_of_a_South_Asian_Woman_d24cf7a9.webp',
    profileImageAlt: 'Portrait of Amrutha K.T., Aspiring Software Developer',
  },

  /**
   * Replace these placeholders with your actual GitHub, LinkedIn, and Email
   * and change the corresponding `is*Placeholder` flag to `false`.
   */
  social: {
    github: 'https://github.com/amruthakt',
    linkedin: 'https://www.linkedin.com/in/amrutha-k-t-2a181434a',
    email: 'amruthakt65@gmail.com',
    isGithubPlaceholder: false,
    isLinkedinPlaceholder: false,
    isEmailPlaceholder: false,
  } satisfies SocialLinks,

  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],

  about: {
    heading: 'Bridging Engineering Foundations with Intelligent Software',
    paragraphs: [
      'As a Computer Science and Engineering (Artificial Intelligence and Machine Learning) student, I bring strong analytical thinking and problem-solving discipline into modern software development. My academic focus on artificial intelligence, machine learning, and computing fundamentals led me to focus on programming, full-stack web engineering, and applied machine learning.',
      'I enjoy turning real-world engineering and everyday challenges into clean, dependable software products—from building responsive web marketplaces with Django to training predictive models with Scikit-learn and convolutional neural networks with TensorFlow.',
      'I am continuously sharpening my fundamentals in Python, C, and JavaScript while seeking software development internships and entry-level opportunities where I can collaborate with engineering teams and deliver meaningful impact.',
    ],
    focusAreas: [
      {
        title: 'Software Engineering',
        description:
          'Writing clean, structured, maintainable code in Python, C, and JavaScript with strong attention to algorithmic thinking.',
      },
      {
        title: 'Full-Stack Web Development',
        description:
          'Crafting accessible, responsive user interfaces paired with structured Django backends and clean data modeling.',
      },
      {
        title: 'Applied Machine Learning & AI',
        description:
          'Designing predictive classification, fault detection, and computer vision pipelines using Scikit-learn and TensorFlow.',
      },
    ],
  },

  education: [
    {
      id: 'btech-cse-aiml',
      degree: 'B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
      institution: 'REVA University',
      fieldNote:
        'Undergraduate engineering program building strong foundations in computer science, artificial intelligence, machine learning, and software problem solving.',
      accent: 'violet',
    },
    {
      id: 'diploma',
      degree: 'Diploma',
      institution: 'H.K.E. Society Polytechnic, Raichur',
      fieldNote:
        'Technical diploma establishing hands-on engineering discipline, structured problem solving, and practical laboratory rigor.',
      accent: 'blue',
    },
  ] satisfies EducationItem[],

  skillCategories: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages & problem solving',
      accent: 'violet',
      items: [
        { name: 'Python', detail: 'Scripting, backend logic & ML pipelines' },
        { name: 'C', detail: 'Procedural programming & memory fundamentals' },
        { name: 'JavaScript', detail: 'Interactive web logic & DOM workflows' },
      ],
    },
    {
      id: 'web-development',
      title: 'Web Development',
      subtitle: 'Frontend craft & backend frameworks',
      accent: 'blue',
      items: [
        { name: 'HTML', detail: 'Semantic, accessible document structure' },
        { name: 'CSS', detail: 'Responsive layouts & modern styling' },
        { name: 'Django', detail: 'MVC web architecture, ORM & routing' },
      ],
    },
    {
      id: 'machine-learning',
      title: 'Machine Learning',
      subtitle: 'Predictive modeling & neural networks',
      accent: 'pink',
      items: [
        { name: 'Scikit-learn', detail: 'Classification, preprocessing & evaluation' },
        { name: 'TensorFlow', detail: 'Deep learning & convolutional models' },
        {
          name: 'Machine Learning algorithms',
          detail: 'Supervised classification, CNNs & fault prediction',
        },
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      subtitle: 'Version control & daily workflow',
      accent: 'indigo',
      items: [
        { name: 'Git', detail: 'Branching, commits & source history' },
        { name: 'GitHub', detail: 'Repository hosting & collaboration' },
        { name: 'VS Code', detail: 'Debugging, extensions & code editing' },
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: 'smart-renewable-energy',
      title: 'Smart Renewable Energy Monitoring and Fault Prediction Using AI',
      category: 'Machine Learning & AI',
      shortDescription:
        'An intelligent monitoring and predictive analytics system designed to track renewable energy performance and identify anomalies or equipment faults early.',
      fullDescription:
        'Combines electrical engineering domain knowledge with machine learning algorithms to analyze operational energy generation parameters, detect performance degradation, and predict potential faults before system downtime occurs.',
      highlights: [
        'Monitors key electrical generation metrics across renewable energy setups',
        'Applies supervised machine learning models to flag irregular patterns and predict faults',
        'Supports proactive maintenance workflows to improve grid and inverter reliability',
      ],
      technologies: ['Python', 'Machine Learning algorithms', 'Scikit-learn'],
      image: '/src/assets/images/project_renewable_energy_1796579598622.jpg',
      imageAlt: 'Solar and wind renewable energy facility with digital grid monitoring reflection',
      githubUrl: 'https://github.com/your-github-username/smart-renewable-energy-ai',
      isPlaceholderRepo: true,
      accentGradient: 'from-violet-600 via-indigo-600 to-blue-600',
    },
    {
      id: 'craft-connect',
      title: 'CraftConnect – Handmade Products Marketplace',
      category: 'Web Development',
      shortDescription:
        'A full-stack web marketplace connecting independent artisans with buyers seeking authentic, handcrafted goods through clean browsing and storefront workflows.',
      fullDescription:
        'Built to give local artisans a dedicated digital storefront where creators can showcase handmade products and customers can explore curated craft categories with an intuitive shopping experience.',
      highlights: [
        'Structured web application built with Django, HTML, CSS, and JavaScript',
        'Organized product catalog, category browsing, and artisan showcase pages',
        'Clean, responsive layout designed for smooth navigation across desktop and mobile devices',
      ],
      technologies: ['Django', 'Python', 'HTML', 'CSS', 'JavaScript'],
      image: '/src/assets/images/project_craft_connect_1796579598967.jpg',
      imageAlt: 'Artisan handmade ceramics, woven textiles, and wooden craft items',
      githubUrl: 'https://github.com/your-github-username/craftconnect-marketplace',
      isPlaceholderRepo: true,
      accentGradient: 'from-pink-600 via-purple-600 to-violet-600',
    },
    {
      id: 'personality-classification',
      title: 'Personality Type Classification Using Machine Learning',
      category: 'Machine Learning & AI',
      shortDescription:
        'A machine learning classification pipeline that analyzes behavioral and text-based indicators to categorize personality traits accurately and consistently.',
      fullDescription:
        'Explores feature extraction, data cleaning, and multi-class classification workflows in Python to map structured behavioral inputs and textual responses to distinct personality dimensions.',
      highlights: [
        'End-to-end preprocessing pipeline with feature engineering and train-test validation',
        'Compares classical machine learning classifiers using Scikit-learn evaluation metrics',
        'Clean modular Python codebase structured for reproducible model experimentation',
      ],
      technologies: ['Python', 'Scikit-learn', 'Machine Learning algorithms'],
      image: '/src/assets/images/project_personality_ml_1796579598506.jpg',
      imageAlt: 'Geometric data cluster visualization representing machine learning classification',
      githubUrl: 'https://github.com/your-github-username/personality-type-classification-ml',
      isPlaceholderRepo: true,
      accentGradient: 'from-purple-600 via-fuchsia-600 to-pink-600',
    },
    {
      id: 'diabetes-detection',
      title: 'Diabetes Detection Using Machine Learning',
      category: 'Machine Learning & AI',
      shortDescription:
        'A healthcare prediction model that evaluates clinical diagnostic features to assist in early diabetes risk screening.',
      fullDescription:
        'Processes structured clinical health indicators through supervised classification algorithms to predict diabetes likelihood, emphasizing clean preprocessing, balanced evaluation, and interpretable results.',
      highlights: [
        'Handles missing-value imputation, feature scaling, and clinical feature analysis',
        'Trains and evaluates supervised classification algorithms in Scikit-learn',
        'Focuses on reliable sensitivity and precision metrics for healthcare screening support',
      ],
      technologies: ['Python', 'Scikit-learn', 'Machine Learning algorithms'],
      image: '/src/assets/images/project_diabetes_ml_1796579598910.jpg',
      imageAlt: 'Modern biomedical diagnostics laboratory glassware with health analytics backdrop',
      githubUrl: 'https://github.com/your-github-username/diabetes-detection-ml',
      isPlaceholderRepo: true,
      accentGradient: 'from-blue-600 via-indigo-600 to-violet-600',
    },
    {
      id: 'automated-welding-cnn',
      title: 'Automated Welding Quality Inspection Using CNN',
      category: 'Computer Vision',
      shortDescription:
        'A deep learning computer vision solution that inspects weld seam imagery to automatically distinguish sound welds from structural defects.',
      fullDescription:
        'Applies Convolutional Neural Networks (CNNs) built with TensorFlow to analyze surface weld images, reducing manual inspection bottlenecks and improving consistency in manufacturing quality checks.',
      highlights: [
        'Image preprocessing and augmentation workflow tailored for metallic weld surfaces',
        'Convolutional Neural Network architecture trained with TensorFlow for defect classification',
        'Bridges industrial engineering quality assurance with automated visual deep learning',
      ],
      technologies: ['Python', 'TensorFlow', 'Machine Learning algorithms'],
      image: '/src/assets/images/project_welding_cnn_1796579599918.jpg',
      imageAlt: 'Robotic precision welding arm inspecting a clean metal seam weld',
      githubUrl: 'https://github.com/your-github-username/welding-quality-inspection-cnn',
      isPlaceholderRepo: true,
      accentGradient: 'from-indigo-600 via-violet-600 to-pink-600',
    },
  ] satisfies ProjectItem[],

  resume: {
    /**
     * Place your actual PDF resume inside `public/resume/Amrutha_KT_Resume.pdf`
     * or update `filePath` below to match your hosted/local PDF path.
     */
    filePath: '/assets/aistudio/Amrutha_KT_Resume_a3fc190d.pdf',
    fileName: 'Amrutha_KT_Resume.pdf',
    isPlaceholderFile: false,
    headline: 'Ready for Software Developer Internships & Graduate Roles',
    summary:
      'Download a clean, structured copy of my resume covering my engineering education, technical skills across Python, Django, JavaScript, and Machine Learning, and hands-on project experience.',
    highlights: [
      'B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning) — REVA University',
      'Core Stack: Python, C, JavaScript, Django, HTML, CSS',
      'Applied AI/ML: Scikit-learn, TensorFlow, CNN Computer Vision',
      '5 Academic & Applied Projects across AI, Web, and Automation',
    ],
  },

  footer: {
    credit: 'Designed & Developed by Amrutha K.T.',
  },
};
