import { Translatable } from '../core/i18n.service';

/** Contenido del portafolio. Para agregar un proyecto o tecnología basta con editar este archivo. */

export const GITHUB_URL = 'https://github.com/DazzliBoy';
export const LINKEDIN_URL = 'https://linkedin.com/in/99183a28b';
export const CONTACT_EMAIL = 'u202222846@upc.edu.pe';
export const FORMSPREE_URL = 'https://formspree.io/f/manbabjv';
/** Foto de perfil (public/images): WebP optimizado y PNG original como respaldo. */
export const PROFILE_PHOTO = {
  webp: 'images/imagenPerfil.webp',
  png: 'images/imagenPerfil.png',
};
export const CV_FILE = 'Sebastian-Ramos-CV.pdf';

export interface NavLink {
  fragment: string;
  label: Translatable;
}

export const NAV_LINKS: NavLink[] = [
  { fragment: 'sobre-mi', label: { es: 'Sobre mí', en: 'About' } },
  { fragment: 'stack', label: { es: 'Stack', en: 'Stack' } },
  { fragment: 'proyectos', label: { es: 'Proyectos', en: 'Projects' } },
  { fragment: 'contacto', label: { es: 'Contacto', en: 'Contact' } },
];

export interface Skill {
  /** Nombre del ícono de Material Symbols. */
  icon: string;
  title: Translatable;
  description: Translatable;
}

export const SKILLS: Skill[] = [
  {
    icon: 'psychology',
    title: { es: 'Inteligencia Artificial', en: 'Artificial Intelligence' },
    description: {
      es: 'Integración de modelos para análisis predictivo y automatización.',
      en: 'Model integration for predictive analysis and automation.',
    },
  },
  {
    icon: 'insights',
    title: { es: 'Visualización de Datos', en: 'Data Visualization' },
    description: {
      es: 'Dashboards interactivos para comunicar insights de forma clara.',
      en: 'Interactive dashboards to communicate insights clearly.',
    },
  },
  {
    icon: 'settings_suggest',
    title: { es: 'Automatización & DevOps', en: 'Automation & DevOps' },
    description: {
      es: 'Pipelines eficientes para despliegue continuo y mantenimiento escalable.',
      en: 'Efficient pipelines for continuous deployment and scalable maintenance.',
    },
  },
];

export type TechGroup = 'frontend' | 'backend' | 'devops';

export interface Tech {
  name: string;
  icon: string;
  group: TechGroup;
}

export const TECH_GROUPS: { id: TechGroup; icon: string; label: Translatable }[] = [
  { id: 'frontend', icon: 'web', label: { es: 'Frontend', en: 'Frontend' } },
  { id: 'backend', icon: 'terminal', label: { es: 'Backend y lenguajes', en: 'Backend & languages' } },
  { id: 'devops', icon: 'cloud', label: { es: 'DevOps y cloud', en: 'DevOps & cloud' } },
];

const devicon = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

export const TECH_STACK: Tech[] = [
  { name: 'Angular', icon: devicon('angularjs/angularjs-original.svg'), group: 'frontend' },
  { name: 'React', icon: devicon('react/react-original.svg'), group: 'frontend' },
  { name: 'Vue', icon: devicon('vuejs/vuejs-original.svg'), group: 'frontend' },
  { name: 'TypeScript', icon: devicon('typescript/typescript-original.svg'), group: 'frontend' },
  { name: 'JavaScript', icon: devicon('javascript/javascript-original.svg'), group: 'frontend' },
  { name: 'HTML', icon: devicon('html5/html5-original.svg'), group: 'frontend' },
  { name: 'CSS', icon: devicon('css3/css3-original.svg'), group: 'frontend' },
  { name: 'Bootstrap', icon: devicon('bootstrap/bootstrap-original.svg'), group: 'frontend' },
  { name: 'Node.js', icon: devicon('nodejs/nodejs-original.svg'), group: 'backend' },
  { name: 'Python', icon: devicon('python/python-original.svg'), group: 'backend' },
  { name: 'Java', icon: devicon('java/java-original.svg'), group: 'backend' },
  { name: 'C++', icon: devicon('cplusplus/cplusplus-original.svg'), group: 'backend' },
  { name: 'C#', icon: devicon('csharp/csharp-original.svg'), group: 'backend' },
  { name: 'Dart', icon: devicon('dart/dart-original.svg'), group: 'backend' },
  { name: 'Git', icon: devicon('git/git-original.svg'), group: 'devops' },
  { name: 'Docker', icon: devicon('docker/docker-original.svg'), group: 'devops' },
  { name: 'Jenkins', icon: devicon('jenkins/jenkins-original.svg'), group: 'devops' },
  { name: 'GitHub Actions', icon: devicon('github/github-original.svg'), group: 'devops' },
  { name: 'Azure', icon: devicon('azure/azure-original.svg'), group: 'devops' },
  { name: 'AWS', icon: 'https://i.postimg.cc/7hgqp8VT/amazonwebservices-original-wordmark.png', group: 'devops' },
];

export type ProjectCategory = 'Frontend' | 'Backend' | 'Fullstack' | 'DevOps';

export interface Project {
  title: Translatable;
  description: Translatable;
  category: ProjectCategory;
  repoUrl: string;
}

export const PROJECTS: Project[] = [
  {
    title: { es: 'Portafolio en Angular', en: 'Angular Portfolio' },
    description: {
      es: 'Este sitio: Angular 22 con signals, Angular Material 3, prerenderizado estático y soporte bilingüe.',
      en: 'This site: Angular 22 with signals, Angular Material 3, static prerendering and bilingual support.',
    },
    category: 'Frontend',
    repoUrl: GITHUB_URL,
  },
  {
    title: { es: 'Dashboard React', en: 'React Dashboard' },
    description: {
      es: 'Panel con gráficos dinámicos y filtros usando React y Chart.js.',
      en: 'Dashboard with dynamic charts and filters using React and Chart.js.',
    },
    category: 'Frontend',
    repoUrl: GITHUB_URL,
  },
  {
    title: { es: 'API RESTful con Node.js', en: 'RESTful API with Node.js' },
    description: {
      es: 'CRUD para gestión de usuarios con Express y MongoDB.',
      en: 'User management CRUD using Express and MongoDB.',
    },
    category: 'Backend',
    repoUrl: GITHUB_URL,
  },
  {
    title: { es: 'Autenticación JWT', en: 'JWT Authentication' },
    description: {
      es: 'Sistema de login seguro con tokens y middleware personalizado.',
      en: 'Secure login system with tokens and custom middleware.',
    },
    category: 'Backend',
    repoUrl: GITHUB_URL,
  },
  {
    title: { es: 'Blog Fullstack', en: 'Fullstack Blog' },
    description: {
      es: 'Blog técnico con frontend en Vue y backend en Django REST.',
      en: 'Technical blog with Vue frontend and Django REST backend.',
    },
    category: 'Fullstack',
    repoUrl: GITHUB_URL,
  },
  {
    title: { es: 'CI/CD con Docker y Jenkins', en: 'CI/CD with Docker and Jenkins' },
    description: {
      es: 'Pipeline automatizado para pruebas y despliegue continuo.',
      en: 'Automated pipeline for testing and continuous deployment.',
    },
    category: 'DevOps',
    repoUrl: GITHUB_URL,
  },
];
