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
    icon: 'dns',
    title: { es: 'Backend con C# y .NET', en: 'Backend with C# and .NET' },
    description: {
      es: 'Middleware y handlers en .NET, mensajería con RabbitMQ y ciclo de vida en Azure DevOps.',
      en: '.NET middleware and handlers, RabbitMQ messaging and lifecycle management in Azure DevOps.',
    },
  },
  {
    icon: 'database',
    title: { es: 'Bases de datos e infraestructura', en: 'Databases & infrastructure' },
    description: {
      es: 'Modelado y validación de datos en SQL Server y MySQL, y configuración de servidores IIS.',
      en: 'Data modeling and validation in SQL Server and MySQL, and IIS server configuration.',
    },
  },
  {
    icon: 'design_services',
    title: { es: 'Frontend y diseño UX/UI', en: 'Frontend & UX/UI design' },
    description: {
      es: 'Interfaces con Angular y wireframes web y móvil en Figma, con metodologías ágiles (Scrum).',
      en: 'Angular interfaces and web and mobile wireframes in Figma, following agile methodologies (Scrum).',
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

export type ProjectCategory = 'design' | 'web' | 'desktop' | 'cli';

export const PROJECT_CATEGORIES: Record<ProjectCategory, { icon: string; label: Translatable }> = {
  design: { icon: 'design_services', label: { es: 'UX/UI', en: 'UX/UI' } },
  web: { icon: 'web', label: { es: 'Web', en: 'Web' } },
  desktop: { icon: 'desktop_windows', label: { es: 'Escritorio', en: 'Desktop' } },
  cli: { icon: 'terminal', label: { es: 'Línea de comandos', en: 'Command line' } },
};

export interface Project {
  title: Translatable;
  description: Translatable;
  category: ProjectCategory;
  /** Tecnologías principales, tal como aparecen en el CV. */
  tech: string[];
  /** Enlace al repositorio; si se omite, la tarjeta no muestra el botón. */
  repoUrl?: string;
}

/** Mismos proyectos que la sección "Proyectos destacados" del CV (public/Sebastian-Ramos-CV.pdf). */
export const PROJECTS: Project[] = [
  {
    title: {
      es: 'Proyecto Veyra – Cuidado de adultos mayores',
      en: 'Veyra Project – Elderly care platform',
    },
    description: {
      es: 'Diseño y conceptualización de interfaces para módulos de personal, gestión de residentes y dashboards clínicos, orientados a mejorar la comunicación en tiempo real entre cuidadores y familias en residencias.',
      en: 'Interface design and concept for staff modules, resident management and clinical dashboards, aimed at improving real-time communication between caregivers and families in care homes.',
    },
    category: 'design',
    tech: ['Figma', 'UX/UI'],
  },
  {
    title: { es: 'Portafolio web personal', en: 'Personal portfolio website' },
    description: {
      es: 'Sitio bilingüe (ES/EN) con prerenderizado estático, modo claro/oscuro, formulario de contacto con validación y pruebas automatizadas.',
      en: 'Bilingual site (ES/EN) with static prerendering, light/dark mode, a validated contact form and automated tests.',
    },
    category: 'web',
    tech: ['Angular', 'Angular Material', 'TypeScript'],
    repoUrl: `${GITHUB_URL}/My-Page`,
  },
  {
    title: { es: 'Sistema de Gestión de Inventario', en: 'Inventory Management System' },
    description: {
      es: 'Proyecto académico: aplicación de escritorio para registrar, consultar y editar productos, con operaciones CRUD completas, conexión segura a base de datos y validación estricta de formularios.',
      en: 'Academic project: desktop application to register, look up and edit products, with full CRUD operations, a secure database connection and strict form validation.',
    },
    category: 'desktop',
    tech: ['Java', 'MySQL', 'JavaFX'],
  },
  {
    title: { es: 'Aplicación de Registro de Estudiantes', en: 'Student Registration App' },
    description: {
      es: 'Proyecto académico: aplicación gráfica para registrar y visualizar datos de estudiantes en una base de datos local, aplicando POO y manejo de excepciones para validar entradas.',
      en: 'Academic project: GUI application to register and view student data in a local database, applying OOP and exception handling to validate input.',
    },
    category: 'desktop',
    tech: ['Python', 'SQLite', 'Tkinter'],
  },
  {
    title: { es: 'Generador de contraseñas seguras', en: 'Secure Password Generator' },
    description: {
      es: 'Proyecto personal: herramienta de línea de comandos que genera contraseñas aleatorias seguras con opciones de personalización y exportación a archivo.',
      en: 'Personal project: command-line tool that generates secure random passwords with customization options and export to file.',
    },
    category: 'cli',
    tech: ['Python'],
  },
];
