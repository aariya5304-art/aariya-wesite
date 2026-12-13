import { Code2, Database, Layers3, Sparkles, Terminal } from 'lucide-react';

/**
 * Technical skills grouped by category.
 */
export const skillGroups = [
  {
    id: 'technical',
    category: 'Technical Skills',
    items: [
      {
        name: 'HTML and CSS',
        detail: 'Basic web page structure and styling',
      },
      {
        name: 'JavaScript',
        detail: 'Basic programming and interactive web features',
      },
      {
        name: 'Python',
        detail: 'Basic programming and problem-solving',
      },
      {
        name: 'SQL',
        detail: 'Basic database queries',
      },
      {
        name: 'Git and GitHub',
        detail: 'Basic version control and project sharing',
      },
    ],
  },
];

export const portfolioSkills = [
  { n: '01', title: 'Frontend Development', text: 'Building responsive and user-friendly web interfaces with HTML, CSS, JavaScript, React.js and modern frontend tools.', icon: Code2, tags: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { n: '02', title: 'Backend Development', text: 'Developing backend applications and REST APIs with Python, FastAPI, Node.js and Express.js.', icon: Terminal, tags: ['Python', 'FastAPI', 'Node.js', 'REST APIs'] },
  { n: '03', title: 'Database Management', text: 'Working with relational database concepts, SQL operations, data management and PostgreSQL.', icon: Database, tags: ['PostgreSQL', 'SQL', 'SQLAlchemy'] },
  { n: '04', title: 'Full-Stack Development', text: 'Connecting frontend interfaces, backend services and databases to create complete web applications.', icon: Layers3, tags: ['API Integration', 'Authentication', 'Web Apps'] },
  { n: '05', title: 'Programming & Tools', text: 'Practising programming fundamentals and using modern tools while continuously learning new technologies.', icon: Sparkles, tags: ['JavaScript', 'Python', 'Java', 'Git', 'VS Code'] },
];
