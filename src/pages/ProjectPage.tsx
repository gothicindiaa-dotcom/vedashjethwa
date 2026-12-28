import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { media, claimPlaySlot, releasePlaySlot } from '@/data/media';
import { projects, type Project, type ProjectCategory } from '@/data/projects';
import { ScrollEdge } from '@/components/SiteHeader';

type Filter = 'ALL' | ProjectCategory;
type ProjectRow = { items: Project[]; height: number };

const isImage = (value: string) => /\.(avif|gif|jpe?g|png|webp)(\?.*)?$/i.test(value);
const aspectFor = (project: Project) => project.orientation === 'portrait' ? 9 / 16 : 16 / 9;

// PROJECT heading left mein, aur INTRO / DUCTION / VIDEO teen lines mein
const headingFix = `
  .project-page .project-intro,
  .project-page .overall-video {
    width: 100% !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    box-sizing: border-box;
  }
  .project-page .project-intro {
    padding-left: 0 !important;
    text-align: left !important;
  }
  .project-page .project-intro > * {
    margin-left: 0 !important;
    text-align: left !important;
  }
  .project-page .overall-video-label strong,
  .project-page .overall-video-label strong em {
    white-space: nowrap !important;
  }
`;

function layoutRows(items: Project[], width: number, gap: number, target: number): ProjectRow[] {
  if (!width) return [];
  const rows: ProjectRow[] = [];
  const groupSizes = items.length === 10 ? [3, 3, 4] : [];
  if (groupSizes.length) {
    let offset = 0;
    groupSizes.forEach((size) => {
      const rowItems = items.slice(offset, offset + size);
      const sum = rowItems.reduce((total, project) => total + aspectFor(project), 0);
      rows.push({ items: rowItems, height: (width - gap * (rowItems.length - 1)) / sum });
      offset += size;
    });
    return rows;
  }

  let current: Project[] = [];
  let sum = 0;
  items.forEach((project, index) => {
    current.push(project);
    sum += aspectFor(project);
    const height = (width - gap * (current.length - 1)) / sum;
    const remaining = items.length - index - 1;
    if (current.length > 1 && height <= target && remaining > 0) {
      rows.push({ items: current, height });
      current = [];
      sum = 0;
    }
  });
  if (current.length) {
    rows.push({ items: current, height: Math.min(target, (width - gap * (current.length - 1)) / sum) });
  }
  return rows;
}

function IntroPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLInputElement>(null);
  const currentRef = useRef<HTMLSpanElement>(null);
  const durationRef = useRef<HTMLSpanElement>(null);
  const controlCurrentRef = useRef<HTMLSpanElement>(null);
  const controlDurationRef = useRef<HTMLSpanElement>(null);
  const lastUpdate = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { claimPlaySlot(video); void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); }
      else { releasePlaySlot(video); video.pause(); setPlaying(false); }
    }, { threshold: 0.35 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const updateTime = () => {
    const video = videoRef.current;
    if (!video || performance.now() - lastUpdate.current < 250) return;
    lastUpdate.current = performance.now();
    const current = formatTime(video.currentTime);
    const duration = formatTime(video.duration);
    if (currentRef.current) currentRef.current.textContent = current;
    if (durationRef.current) durationRef.current.textContent = duration;
    if (controlCurrentRef.current) controlCurrentRef.current.textContent = current;
    if (controlDurationRef.current) controlDurationRef.current.textContent = duration;
    if (progressRef.current && video.duration) progressRef.current.value = String((video.currentTime / video.duration) * 100);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().then(() => setPlaying(true));
    else { video.pause(); setPlaying(false); }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const seek = (value: string) => {
    const video = videoRef.current;
    if (video?.duration) video.currentTime = Number(value) / 100 * video.duration;
  };

  return (
    <div className="overall-video">
      <div className="overall-video-label"><span>• OVERALL VIDEO</span><strong>INTRO<br />DUCTION<br /><em>VIDEO</em></strong><div><span ref={currentRef}>00:00</span> — <span ref={durationRef}>00:00</span></div></div>
      <div className="overall-player">
        <video ref={videoRef} src={media.introVideo} muted loop playsInline preload="metadata" onTimeUpdate={updateTime} onLoadedMetadata={() => { if (durationRef.current && videoRef.current) durationRef.current.textContent = formatTime(videoRef.current.duration); if (controlDurationRef.current && videoRef.current) controlDurationRef.current.textContent = formatTime(videoRef.current.duration); }} />
        <div className="overall-controls"><button type="button" onClick={togglePlay} aria-label={playing ? 'Pause introduction video' : 'Play introduction video'}>{playing ? <Pause size={16} /> : <Play size={16} />}</button><button type="button" onClick={toggleMute} aria-label={muted ? 'Unmute introduction video' : 'Mute introduction video'}>{muted ? <VolumeX size={16} /> : <Volume2 size={16} />}</button><input ref={progressRef} type="range" min="0" max="100" defaultValue="0" onChange={(event) => seek(event.target.value)} aria-label="Seek introduction video" /><span><span ref={controlCurrentRef}>00:00</span> / <span ref={controlDurationRef}>00:00</span></span><button type="button" onClick={() => void videoRef.current?.requestFullscreen()} aria-label="Fullscreen introduction video"><Maximize size={16} /></button></div>
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return '00:00';
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const remainder = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainder}`;
}

function ProjectCard({ project, rowHeight, previewing, onEnter, onLeave }: { project: Project; rowHeight: number; previewing: boolean; onEnter: () => void; onLeave: () => void }) {
  const location = useLocation();
  const baseVideoRef = useRef<HTMLVideoElement>(null);
  const width = rowHeight * aspectFor(project);
  return (
    <Link className={`project-card project-card--${project.orientation} ${width < 220 ? 'project-card--narrow' : ''}`} style={{ width }} to={`/project/${project.slug}`} state={{ backgroundLocation: location }} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      {isImage(project.thumbnail) ? <img src={project.thumbnail} alt="" loading="lazy" /> : <video ref={baseVideoRef} src={project.video} muted playsInline preload="none" onLoadedMetadata={() => { if (baseVideoRef.current) baseVideoRef.current.currentTime = 0.1; }} />}
      {previewing && <video className="project-card-preview" src={project.video} muted loop autoPlay playsInline preload="auto" />}
      <div className="project-card-shade" />
      <div className="project-card-label"><span>{project.category} · {project.year}</span><strong>{project.title}</strong></div>
    </Link>
  );
}

export function ProjectPage() {
  const [filter, setFilter] = useState<Filter>('ALL');
  const [width, setWidth] = useState(0);
  const [previewId, setPreviewId] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const filtered = filter === 'ALL' ? projects : projects.filter((project) => project.category === filter);
  const gap = 14;
  const target = Math.min(420, Math.max(220, width * 0.336));
  const rows = layoutRows(filtered, width, gap, target);

  useEffect(() => {
    const element = gridRef.current;
    if (!element) return undefined;
    const update = () => setWidth(element.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="page-shell project-page">
      <style>{headingFix}</style>
      <div className="project-intro"><div className="section-kicker">SELECTED WORK / 2025</div><h1 className="anton-heading">PROJECT</h1></div>
      <IntroPlayer />
      <div className="project-toolbar"><div className="project-filters">{(['ALL', 'REELS', 'VIDEO'] as Filter[]).map((item) => <button className={filter === item ? 'is-active' : ''} type="button" key={item} onClick={() => { setFilter(item); setPreviewId(null); }}>{item}</button>)}</div><span className="mono-label">{filtered.length} WORKS / 2025</span></div>
      <div className="project-rows" ref={gridRef}>{rows.map((row, rowIndex) => <div className="project-media-row" key={`${filter}-${rowIndex}`} style={{ height: row.height }}>{row.items.map((project) => <ProjectCard key={project.id} project={project} rowHeight={row.height} previewing={previewId === project.id} onEnter={() => setPreviewId(project.id)} onLeave={() => setPreviewId(null)} />)}</div>)}</div>
      <div className="page-bottom-line"><span>02 —— PROJECTS</span><span>CLICK ANY FRAME TO ENTER.</span></div>
      <ScrollEdge />
    </main>
  );
}