// Replace the placeholder GitHub/live links with your real ones before deploying.
const GITHUB_USER = 'your-github-username'

export const projects = [
  {
    id: 'portfolio',
    tag: 'TASK-11',
    version: 'v1.0.0',
    status: 'live',
    name: 'Personal Portfolio',
    description:
      'This site — a React portfolio built as the internship capstone, pulling together every skill from the previous ten tasks into one deployed product.',
    tech: ['React', 'Vite', 'CSS'],
    github: `https://github.com/${GITHUB_USER}/task-11-portfolio`,
    live: 'https://your-portfolio-site.netlify.app',
  },
  {
    id: 'windrose',
    tag: 'TASK-10',
    version: 'v1.0.0',
    status: 'live',
    name: 'Windrose — Weather App',
    description:
      'A React weather app with live city search, an animated sky background that shifts with real conditions, and custom SVG weather icons. Uses the free Open-Meteo API — no key required.',
    tech: ['React', 'Vite', 'Open-Meteo API'],
    github: `https://github.com/${GITHUB_USER}/task-10-weather-app`,
    live: 'https://your-windrose-site.netlify.app',
  },
  {
    id: 'daybook',
    tag: 'TASK-09',
    version: 'v1.0.0',
    status: 'live',
    name: 'Daybook — To-Do List',
    description:
      'A React to-do app styled like a ruled notebook page. Covers full CRUD on tasks, localStorage persistence, inline editing, and Active/Completed filtering.',
    tech: ['React', 'Vite', 'localStorage'],
    github: `https://github.com/${GITHUB_USER}/task-09-todo-app`,
    live: 'https://your-daybook-site.netlify.app',
  },
  {
    id: 'furniture',
    tag: 'TASK-08',
    version: 'v1.0.0',
    status: 'live',
    name: 'Furniture E-Commerce',
    description:
      'A Figma design turned into a fully working store page in vanilla JavaScript — dynamic product rendering, category filtering, live search, and a persistent cart.',
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    github: `https://github.com/${GITHUB_USER}/task-08-furniture-store`,
    live: 'https://your-furniture-site.netlify.app',
  },
  {
    id: 'student-registration',
    tag: 'PERSONAL',
    version: 'v1.2.0',
    status: 'live',
    name: 'Student Registration System',
    description:
      'A Bootstrap 5 registration system with a teal-emerald theme — live search, modal confirmations, toast notifications, and duplicate-entry detection.',
    tech: ['Bootstrap 5', 'JavaScript'],
    github: `https://github.com/${GITHUB_USER}/student-registration-system`,
    live: 'https://your-registration-site.netlify.app',
  },
  {
    id: 'loopline',
    tag: 'PERSONAL',
    version: 'v1.0.0',
    status: 'live',
    name: 'Loopline — SaaS Landing Page',
    description:
      'A team-chat product landing page clone built with Bootstrap 5 and no build tooling — animated product mockups and a responsive pricing slider.',
    tech: ['Bootstrap 5', 'JavaScript'],
    github: `https://github.com/${GITHUB_USER}/loopline-landing`,
    live: 'https://your-loopline-site.netlify.app',
  },
]
