import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { media, releaseVisibleCard, updateVisibleCard, isImageUrl } from '@/data/media';
import { featuredProjects, type Project } from '@/data/projects';
import { ExperienceBlock } from '@/components/ExperienceBlock';
import { OpeningVideo } from '@/components/OpeningVideo';
import { ScrollEdge } from '@/components/SiteHeader';

const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
const isImage = isImageUrl;

function Hero() {
  return <section className="hero page-section"><video className="hero-video" src={media.heroVideo} muted loop autoPlay playsInline preload="metadata" /><div className="hero-overlay" /><div className="hero-content"><div className="section-kicker">VIDEO EDITOR — CONTENT CREATOR — NEW DELHI</div><h1 className="hero-title"><span>VEDANSH</span></h1><p className="hero-quote">A video editor. It is not just my job, it is my passion. I have been editing videos for 2 years, and I absolutely love shooting them</p></div><div className="hero-meta"><span>2025</span><span>NEW DELHI, IN</span><span>10 FILMS</span></div><div className="section-index">00 —— INTRO</div><ScrollEdge /></section>;
}

function GalleryCard({ project }: { project: Project }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const location = useLocation();
  const hasPoster = isImageUrl(project.thumbnail);

  useEffect(() => {
    const frame = frameRef.current;
    const video = videoRef.current;
    if (!frame || !video) return undefined;
    const observer = new IntersectionObserver(([entry]) => updateVisibleCard(video, entry.intersectionRatio), { threshold: [0, .1, .25, .5, .75, 1] });
    observer.observe(frame);
    return () => {
      observer.disconnect();
      releaseVisibleCard(video);
    };
  }, []);

  return <Link className={`video-card video-card--${project.orientation}`} to={`/project/${project.slug}`} state={{ backgroundLocation: location }}><div className="video-card-number">{project.index}</div><div className="video-card-frame" ref={frameRef}>{hasPoster && <img className="video-card-poster" src={project.thumbnail} alt="" loading="lazy" aria-hidden="true" />}<video ref={videoRef} src={project.video} poster={hasPoster ? project.thumbnail : undefined} muted loop playsInline preload="metadata" onLoadedMetadata={(event) => { if (!hasPoster) event.currentTarget.currentTime = 0.01; }} /><span className="video-play">PLAY</span></div><div className="video-card-caption"><span>{project.index} — {project.category}</span><span>{project.year}</span></div><h3>{project.title}</h3></Link>;
}

function WorkGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [sectionHeight, setSectionHeight] = useState('180svh');
  const drag = useRef({ x: 0, y: 0, moved: false, active: false });
  const location = useLocation();
  const isPinned = !coarse;

  useEffect(() => {
    if (!isPinned) return undefined;
    const update = () => {
      const trackWidth = trackRef.current?.scrollWidth ?? window.innerWidth * 4;
      setSectionHeight(`${Math.max(window.innerHeight, window.innerHeight + trackWidth - window.innerWidth)}px`);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [isPinned]);

  useEffect(() => {
    if (!isPinned) return undefined;
    let raf = 0;
    let x = 0;
    const render = () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (section && track) {
        const distance = Math.max(1, section.offsetHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, (window.scrollY - section.offsetTop) / distance));
        const maxX = Math.max(0, track.scrollWidth - window.innerWidth + 48);
        const target = -p * maxX;
        x += (target - x) * 0.085;
        track.style.transform = `translate3d(${x}px, 0, 0)`;
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [isPinned]);

  const scrollToCard = (direction: number) => {
    if (isPinned) {
      const section = sectionRef.current;
      if (!section) return;
      const next = Math.min(featuredProjects.length - 1, Math.max(0, active + direction));
      const distance = section.offsetHeight - window.innerHeight;
      window.scrollTo({ top: section.offsetTop + (distance * next) / (featuredProjects.length - 1), behavior: 'smooth' });
      return;
    }
    const track = trackRef.current;
    const card = track?.querySelectorAll<HTMLElement>('.video-card')[Math.min(featuredProjects.length - 1, Math.max(0, active + direction))];
    card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  useEffect(() => {
    if (isPinned) return undefined;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'ArrowRight') scrollToCard(1); if (event.key === 'ArrowLeft') scrollToCard(-1); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    if (isPinned) return undefined;
    const track = trackRef.current;
    if (!track) return undefined;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards = Array.from(track.querySelectorAll<HTMLElement>('.video-card'));
        const center = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        let bestDistance = Infinity;
        cards.forEach((card, index) => {
          const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
          if (distance < bestDistance) { bestDistance = distance; best = index; }
        });
        setActive((current) => current === best ? current : best);
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => { track.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [isPinned]);

  const nearest = useMemo(() => featuredProjects[active], [active]);
  return <section className={`work-gallery ${isPinned ? '' : 'work-gallery--swipe'}`} id="work" ref={sectionRef} style={isPinned ? { height: sectionHeight } : undefined}><div className="work-sticky"><div className="work-header"><div className="section-kicker">01 / WORK</div><div className="work-current">{nearest.title}</div></div><div className="work-track" ref={trackRef}>{featuredProjects.map((project) => <GalleryCard key={project.id} project={project} />)}<Link className="view-all-card" to="/project" state={{ backgroundLocation: location }}>VIEW ALL<br />10 FILMS <i>→</i></Link></div><div className="work-footer"><span>{String(active + 1).padStart(2, '0')} / {String(featuredProjects.length).padStart(2, '0')}</span><span className="work-progress"><i style={{ width: `${((active + 1) / featuredProjects.length) * 100}%` }} /></span></div><div className="section-index">01 —— WORK</div><ScrollEdge /></div></section>;
}

export function HomePage() {
  return <main><Hero /><WorkGallery /><ExperienceBlock /><OpeningVideo /></main>;
}
