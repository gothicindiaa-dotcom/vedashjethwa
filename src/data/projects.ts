import { projectMedia } from '@/data/media';

export type ProjectOrientation = 'portrait' | 'landscape';
export type ProjectCategory = 'REELS' | 'VIDEO';

export type Project = {
  id: number;
  index: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  year: number;
  orientation: ProjectOrientation;
  video: string;
  thumbnail: string;
  featured: boolean;
  client?: string;
  description?: string;
};

const buildProject = (project: Omit<Project, 'video' | 'thumbnail'>): Project => ({
  ...project,
  video: projectMedia[project.id].video,
  thumbnail: projectMedia[project.id].thumbnail,
});

export const projects: Project[] = [
  buildProject({ id: 1, index: '01', slug: 'real-estate-ai-video', title: 'Real Estate AI Video', category: 'VIDEO', year: 2025, orientation: 'landscape', featured: false, client: 'AI Video', description: 'AI-generated real estate video presenting a property with cinematic visuals and smooth transitions.' }),
  buildProject({ id: 2, index: '02', slug: 'cafe-promotional-video', title: 'Cafe Promotional ', category: 'REELS', year: 2025, orientation: 'portrait', featured: true, client: 'Bench Deli', description: 'Short promotional reel for Bench Deli cafe, showcasing the food, ambience and vibe in a social-first format.' }),
  buildProject({ id: 3, index: '03', slug: 'song-motion-graphics', title: 'Song Motion', category: 'REELS', year: 2025, orientation: 'portrait', featured: true, description: 'Motion graphics reel with animated typography and visuals synced to the beat of a song' }),
  buildProject({ id: 4, index: '04', slug: 'office-edit', title: 'Office Edit', category: 'REELS', year: 2025, orientation: 'portrait', featured: true, description: 'Reel showcasing the Androsia office and team culture, edited with quick cuts and captions' }),
  buildProject({ id: 5, index: '05', slug: 'delhi-vidhan-sabha-history', title: 'Delhi Vidhan Sabha History', category: 'VIDEO', year: 2025, orientation: 'landscape', featured: false, description: 'Documentary-style motion graphics video on the history of the Delhi Vidhan Sabha, with archival photos, typewriter text and map animations.' }),
  buildProject({ id: 6, index: '06', slug: 'information-video', title: 'Information Video', category: 'REELS', year: 2026, orientation: 'portrait', featured: true, description: 'Informational short-form video explaining a topic clearly with captions and on-screen graphics.' }),
  buildProject({ id: 7, index: '07', slug: 'event-coverage', title: 'Event Coverage', category: 'REELS', year: 2025, orientation: 'portrait', featured: true, description: 'Event coverage shoot and edit for an IPS officer, delivered as a short reel.' }),
  buildProject({ id: 8, index: '08', slug: 'news-documentary', title: 'News Documentary', category: 'REELS', year: 2026, orientation: 'portrait', featured: false, description: 'Video editing and social-first news content for BN Samachar.' }),
  buildProject({ id: 9, index: '09', slug: 'motion-graphics', title: 'Motion Graphics', category: 'REELS', year: 2026, orientation: 'portrait', featured: false, description: 'Motion graphics reel promoting Wash4you services.' }),
  buildProject({ id: 10, index: '10', slug: 'podcast-intro-video', title: 'Podcast Intro Video', category: 'VIDEO', year: 2026, orientation: 'landscape', featured: false, description: 'Podcast intro video for Adops Network, edited with titles, graphics and a social-first look' }),
];

export const featuredProjects = projects.filter((project) => project.featured);
