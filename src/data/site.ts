import projectsJson from './projects.json';
import toolsJson from './tools.json';

export interface Project {
  slug: string;
  title: string;
  status: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
  createdAt: string;
}

export interface Tool {
  slug: string;
  title: string;
  status: string;
  description: string;
  url: string;
  logo: string;
  logoAlt: string;
}

export const projects: Project[] = projectsJson;
export const tools: Tool[] = toolsJson;

export const homeProjectCount = 3;
export const homeToolCount = 6;

export const profile = {
  name: 'Arin Kumar',
  role: 'Robotics Software Engineer',
  cardBio:
    'Aspiring Robotics Software Engineer, currently in 3rd year of Engineering',
  heroLead:
    "Hi, I'm Arin! I'm a third-year B.Tech student pursuing Information Technology at Rajiv Gandhi Institute of Petroleum Technology (RGIPT). I aspire to be a Robotics (maybe software) Engineer.",
  heroFollowUp:
    'I have built robots that have won at national competitions and projects that are being actively used to improve quality of life at my institute campus!',
  email: 'arinkumar10@outlook.com',
  links: {
    resume: '/resume.pdf',
    github: 'https://github.com/l4vndr',
    linkedin: 'https://www.linkedin.com/in/arinkumar/',
    email: 'mailto:arinkumar10@outlook.com',
  },
  location: {
    label: 'Lucknow, Uttar Pradesh, India',
    latitude: 26.8467,
    longitude: 80.9462,
    zoom: 10,
    mapsUrl:
      'https://www.openstreetmap.org/?mlat=26.8467&mlon=80.9462#map=10/26.8467/80.9462',
  },
  footer: '© 2026 Arin Kumar',
} as const;
