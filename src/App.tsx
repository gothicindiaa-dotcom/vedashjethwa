import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { LoadingScreen } from '@/components/LoadingScreen';
import { CustomCursor, SiteHeader } from '@/components/SiteHeader';
import { VideoLightbox } from '@/components/VideoLightbox';
import { ExperienceBlock } from '@/components/ExperienceBlock';
import { HomePage } from '@/components/HomePage';
import { ProjectPage } from '@/pages/ProjectPage';
import { ContactPage } from '@/pages/ContactPage';
import { projects } from '@/data/projects';

const metadata: Record<string, { title: string; description: string }> = {
  '/': { title: 'Vedansh Jethwa — Video Editor & Content Creator', description: 'Portfolio of Vedansh Jethwa, a video editor and content creator from New Delhi.' },
  '/experience': { title: 'Experience — Vedansh Jethwa', description: 'The video editing and content creation experience of Vedansh Jethwa.' },
  '/project': { title: 'Projects — Vedansh Jethwa', description: 'Selected reels, videos, and brand films by Vedansh Jethwa.' },
  '/contact': { title: 'Contact — Vedansh Jethwa', description: 'Work with Vedansh Jethwa on your next reel, video, or brand story.' },
};

function ScrollToTop() {
  const location = useLocation();
  const wasLightbox = useRef(false);
  useEffect(() => {
    if (location.state?.backgroundLocation) {
      wasLightbox.current = true;
      return;
    }
    if (wasLightbox.current) {
      wasLightbox.current = false;
      return;
    }
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function MetaManager() {
  const location = useLocation();
  useEffect(() => {
    const slug = location.pathname.startsWith('/project/') ? location.pathname.split('/')[2] : undefined;
    const project = slug ? projects.find((item) => item.slug === slug) : undefined;
    const current = project ? { title: `${project.title} — Vedansh Jethwa`, description: `${project.title}, a selected video by Vedansh Jethwa.` } : metadata[location.pathname] ?? metadata['/'];
    document.title = current.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', current.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', current.title);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', `${window.location.origin}${location.pathname}`);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://vedanshjethwa.site${location.pathname}`);
  }, [location.pathname]);
  return null;
}

function ProjectRoute() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <Navigate to="/project" replace />;
  return <ProjectPage />;
}

function RoutedApp() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;
  const selectedProject = location.pathname.startsWith('/project/') ? projects.find((project) => project.slug === location.pathname.split('/')[2]) : undefined;
  const [loaded, setLoaded] = useState(false);
  const finishLoading = useCallback(() => setLoaded(true), []);

  return <>
    {!loaded && <LoadingScreen onComplete={finishLoading} />}
    <MetaManager />
    <SiteHeader />
    <CustomCursor />
    <ScrollToTop />
    <Routes location={backgroundLocation || location}>
      <Route path="/" element={<HomePage />} />
      <Route path="/experience" element={<ExperienceBlock standalone />} />
      <Route path="/project" element={<ProjectPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/project/:slug" element={<ProjectRoute />} />
      <Route path="/archive" element={<Navigate to="/project" replace />} />
      <Route path="/about" element={<Navigate to="/contact" replace />} />
      <Route path="/profil" element={<Navigate to="/experience" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    {selectedProject && <VideoLightbox project={selectedProject} />}
  </>;
}

export default function App() {
  return <BrowserRouter><RoutedApp /></BrowserRouter>;
}
