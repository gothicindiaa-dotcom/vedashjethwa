export type ExperienceTool = {
  name: string;
  icon: string;
};

export type ExperienceJob = {
  id: number;
  initials: string;
  dates: string;
  duration: string;
  tag?: 'CURRENT' | 'FREELANCE';
  role: string;
  company: string;
  description: string;
};

export const aboutText = 'I have worked across 20+ categories in video editing. On every project, I talk directly with the client to understand their needs, then create reels and videos that follow current trends. From shoot to final edit, I handle the entire process myself.';

export const tools: ExperienceTool[] = [
  { name: 'CapCut', icon: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1798435794/capcut-logo-on-transparent-white-background-free-vector.jpg' },
  { name: 'VN', icon: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1798435682/image.png' },
  { name: 'Filmora', icon: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1798435694/Wondershare_filmora_logo.svg.webp' },
  { name: 'Canva', icon: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1798436024/logo.png' },
  { name: 'Photoshop', icon: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1798435850/Adobe_Photoshop_CC_icon.svg.webp' },
  { name: 'Alight Motion', icon: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1798435912/images.jpg' },
];

export const experienceJobs: ExperienceJob[] = [
  { id: 1, initials: 'BN', dates: 'JUN 2026 — DEC 2026', duration: '6 MONTHS', role: 'Video Editor', company: 'BN Samachar', description: 'Edited daily news videos for BN Samachar, from raw footage to final cut.' },
  { id: 2, initials: 'V', dates: 'NOV 2025 — MAY 2026', duration: '6 MONTHS', role: 'Video Editor + Content Creator', company: 'Venzo', description: 'Reels and shoot content, from idea to final edit.' },
  { id: 3, initials: 'AS', dates: 'AUG 2025 — DEC 2025', duration: '5 MONTHS', role: 'Video Editor + Videographer', company: 'Ananta Shri', description: 'Reels and shoot content with doctors.' },
  { id: 4, initials: 'FR', dates: 'JUN 2025 — SEP 2025', duration: '4 MONTHS', tag: 'FREELANCE', role: 'Video Editor', company: 'Freelance', description: 'Trendy Instagram reels as per client needs and current trends.' },
  { id: 5, initials: 'AB', dates: 'MAY 2025 — JUL 2025', duration: '3 MONTHS', role: 'Social Media Manager', company: 'Ambrosia Botanical, Delhi', description: 'Handled 3 social media accounts, reels and shoots.' },
  { id: 6, initials: 'AN', dates: 'FEB 2025 — APR 2025', duration: '3 MONTHS', role: 'YouTube Video Editor', company: 'Adops Network, Delhi', description: 'Created YouTube videos for the channel Adops Network.' },
];

export const skills = ['Video Editing', 'Social Media Handling', 'Videography', 'Photography'];
