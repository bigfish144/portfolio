export type Category = 'installation' | 'ui-ux' | 'frontend-motion' | 'web-app';

export interface Project {
  slug: string;
  title: string;
  category: Category;
  year: string;
  shortDesc: string;
  description: string;
  tags: string[];
  thumbnail: string;
  featured: boolean;
}

export const categoryLabel: Record<Category, string> = {
  'installation': 'Interactive Installation',
  'ui-ux': 'UI / UX',
  'frontend-motion': 'Frontend & Motion',
  'web-app': 'Web / App',
};

export const projects: Project[] = [
  {
    slug: 'project-td-01',
    title: 'Placeholder: TD Exhibition 01',
    category: 'installation',
    year: '2024',
    shortDesc: 'Sensor-driven interactive installation for museum exhibition.',
    description: 'Placeholder description for TouchDesigner exhibition project.',
    tags: ['TouchDesigner', 'Kinect', 'GLSL', 'Real-time'],
    thumbnail: '',
    featured: true,
  },
  {
    slug: 'project-td-02',
    title: 'Placeholder: TD Exhibition 02',
    category: 'installation',
    year: '2024',
    shortDesc: 'Generative audio-visual performance piece.',
    description: 'Placeholder description.',
    tags: ['TouchDesigner', 'OSC', 'Generative'],
    thumbnail: '',
    featured: false,
  },
  {
    slug: 'project-ux-01',
    title: 'Placeholder: UX Project 01',
    category: 'ui-ux',
    year: '2023',
    shortDesc: 'End-to-end product design for a mobile application.',
    description: 'Placeholder description for UX project.',
    tags: ['Figma', 'User Research', 'Prototyping'],
    thumbnail: '',
    featured: true,
  },
  {
    slug: 'project-ux-02',
    title: 'Placeholder: UX Project 02',
    category: 'ui-ux',
    year: '2023',
    shortDesc: 'Design system and component library.',
    description: 'Placeholder description.',
    tags: ['Design System', 'Figma', 'Documentation'],
    thumbnail: '',
    featured: false,
  },
  {
    slug: 'project-motion-01',
    title: 'Placeholder: Motion Project 01',
    category: 'frontend-motion',
    year: '2024',
    shortDesc: 'WebGL-powered interactive landing experience.',
    description: 'Placeholder description for motion/frontend project.',
    tags: ['Three.js', 'GSAP', 'WebGL'],
    thumbnail: '',
    featured: true,
  },
  {
    slug: 'project-motion-02',
    title: 'Placeholder: Motion Project 02',
    category: 'frontend-motion',
    year: '2023',
    shortDesc: 'Scroll-driven narrative with complex animation.',
    description: 'Placeholder description.',
    tags: ['GSAP', 'ScrollTrigger', 'React'],
    thumbnail: '',
    featured: false,
  },
  {
    slug: 'project-web-01',
    title: 'Placeholder: Web/App Project 01',
    category: 'web-app',
    year: '2024',
    shortDesc: 'Full-stack web application with interactive dashboard.',
    description: 'Placeholder description for web/app project.',
    tags: ['Next.js', 'TypeScript', 'Framer Motion'],
    thumbnail: '',
    featured: true,
  },
  {
    slug: 'project-web-02',
    title: 'Placeholder: Web/App Project 02',
    category: 'web-app',
    year: '2023',
    shortDesc: 'Mobile app with gesture-based interaction.',
    description: 'Placeholder description.',
    tags: ['React Native', 'Reanimated', 'Gesture Handler'],
    thumbnail: '',
    featured: false,
  },
];
