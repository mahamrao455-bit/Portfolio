// ---- Edit your content here ----
export const REDUCE =
  typeof matchMedia !== 'undefined' &&
  matchMedia('(prefers-reduced-motion: reduce)').matches;

export const LINKS = {
  github: 'https://github.com/mahamrao455-bit/',
  freelancer: 'https://www.freelancer.com/u/mahamr85',
};

export const PHRASES = [
  'Full Stack Developer',
  'React.js Developer',
  'Node.js and Express Builder',
  'REST API Designer',
];

export const ABOUT =
  'I’m Maham, a full stack developer from Pakistan. I work across the frontend, the backend and the database, so one person can take a feature from idea to working product. I specialise in React.js, Node.js, Express.js and REST APIs, and I love backend-integrated web development where the interface and the data stay in sync.';

export const PANELS = [
  { t: 'Frontend', d: 'Responsive interfaces that feel fast and clear, built from reusable components.', k: ['React', 'Vue', 'Angular', 'Tailwind CSS', 'SCSS'] },
  { t: 'Backend', d: 'Servers and REST APIs that move data safely between the screen and the database.', k: ['Node.js', 'Express.js', 'FastAPI', 'JWT auth', 'WebSocket'] },
  { t: 'Database', d: 'Data models and queries that keep the whole app consistent.', k: ['SQLite', 'MySQL', 'MongoDB'] },
];

export const EXP = [
  { t: 'Freelance Full Stack Developer', p: 'Self-employed on Freelancer.com', l: '3 years' },
  { t: 'Development Intern', p: 'Zidio Development', l: 'Internship' },
  { t: 'Development Intern', p: 'CodeAlpha, built a social media platform', l: 'Internship' },
  { t: 'Front-End Web Developer Trainee', p: 'Aptech Computer Education, ACCP AI 3rd semester', l: 'Now', now: true },
];

// w: 1 shows the peach "in progress" dot. Add url: 'https://...' to show an Open project button.
export const PROJECTS = [
  { n: 'Velora', t: 'Full-Stack E-Commerce Application', s: 'Frontend deployed', w: 0, d: 'E-commerce app that connects a React frontend to a Node and Express backend.', k: ['React 18', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'REST API'] },
  { n: 'Vibely', t: 'Social Media Platform', s: 'In development', w: 1, d: 'Instagram-inspired social platform. The login interface and Express backend are done; profiles, posts, likes, comments and the feed come next.', k: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'SQLite', 'JWT'] },
  { n: 'Elyra Chat', t: 'Real-Time Chat Application', s: 'Backend integration pending', w: 1, d: 'Real-time chat with an Angular frontend and a FastAPI backend talking over WebSocket.', k: ['Angular 12', 'TypeScript', 'Python', 'FastAPI', 'WebSocket'] },
  { n: 'Careera', t: 'Career Portal Web Application', s: 'Deployed', w: 0, d: 'Career web app built with Vue’s component-based architecture.', k: ['Vue 3', 'JavaScript', 'Vue Router', 'SCSS'] },
  { n: 'Lumeá Retreats', t: 'Travel and Hospitality Website', s: 'Deployed', w: 0, d: 'Luxury retreat themed website for travel and hospitality.', k: ['HTML5', 'CSS3', 'JavaScript'] },
];

export const NAMES = ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue', 'Angular', 'Tailwind', 'SCSS', 'Redux', 'Vite', 'Node.js', 'Express', 'FastAPI', 'Python', 'REST API', 'JWT', 'WebSocket', 'Postman', 'SQLite', 'MySQL', 'PostgreSQL', 'MongoDB', 'Git', 'GitHub', 'npm', 'Figma'];
