import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, Maximize, Pause, Play, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Project } from '@/data/projects';
import { projects } from '@/data/projects';
import { isImageUrl } from '@/data/media';

type VideoLightboxProps = { project: Project };

export function VideoLightbox({ project }: VideoLightboxProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLInputElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);
  const [videoError, setVideoError] = useState<{ code: number; readyState: number } | null>(null);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const index = projects.findIndex((item) => item.slug === project.slug);
  const poster = isImageUrl(project.thumbnail) ? project.thumbnail : undefined;

  const close = useCallback(() => {
    if (location.state?.backgroundLocation) navigate(-1);
    else navigate('/project', { replace: true });
  }, [location.state, navigate]);

  const goTo = useCallback((nextIndex: number) => {
    const next = projects[(nextIndex + projects.length) % projects.length];
    navigate(`/project/${next.slug}`, { replace: true, state: location.state });
  }, [location.state, navigate]);

  const playVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1;
    void video.play().then(() => {
      setBlocked(false);
      setIsPlaying(true);
    }).catch(() => {
      video.muted = true;
      void video.play().then(() => {
        setBlocked(false);
        setIsPlaying(true);
      }).catch(() => {
        setBlocked(true);
        setIsPlaying(false);
      });
    });
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    setFailed(false);
    setBlocked(false);
    setVideoError(null);
    setIsPlaying(false);
    if (progressRef.current) progressRef.current.value = '0';
    video.currentTime = 0;
    video.load();

    const backgroundVideos = Array.from(document.querySelectorAll('video')).filter((item) => item !== video);
    backgroundVideos.forEach((item) => item.pause());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') goTo(index - 1);
      if (event.key === 'ArrowRight') goTo(index + 1);
      if (event.key === ' ' || event.key === 'PageUp' || event.key === 'PageDown') event.stopPropagation();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [close, goTo, index, project.video]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) playVideo();
    else { video.pause(); setIsPlaying(false); }
  };

  const onTimeUpdate = () => {
    const video = videoRef.current;
    const progress = progressRef.current;
    if (!video || !progress || !video.duration) return;
    progress.value = String((video.currentTime / video.duration) * 100);
  };

  const onSeek = (value: string) => {
    const video = videoRef.current;
    if (video?.duration) video.currentTime = (Number(value) / 100) * video.duration;
  };

  const onTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    setTouchStart(null);
    if (Math.abs(dy) > 80 && Math.abs(dy) > Math.abs(dx)) { if (dy > 0) close(); return; }
    if (Math.abs(dx) > 60) goTo(index + (dx < 0 ? 1 : -1));
  };

  const onVideoClick = (event: MouseEvent<HTMLVideoElement>) => {
    event.stopPropagation();
    if (!isPlaying) playVideo();
  };

  return (
    <div className="lightbox lightbox--reference" role="dialog" aria-modal="true" aria-label={`${project.title} video`} onTouchStart={(event) => setTouchStart({ x: event.touches[0].clientX, y: event.touches[0].clientY })} onTouchEnd={onTouchEnd}>
      <button className="lightbox-close" type="button" onClick={close} aria-label="Close video"><X size={21} /></button>
      <div className="lightbox-layout">
        <div className={`lightbox-stage ${project.orientation}`}>
          <video ref={videoRef} src={project.video} poster={poster} loop playsInline preload="metadata" onClick={onVideoClick} onTimeUpdate={onTimeUpdate} onError={(event) => { const current = event.currentTarget; setVideoError({ code: current.error?.code ?? 0, readyState: current.readyState }); setFailed(true); setIsPlaying(false); }} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} />
          {failed && <div className="lightbox-playback-error" role="status"><small>Video could not be loaded · error {videoError?.code ?? 0} · readyState {videoError?.readyState ?? 0}</small></div>}
          {!failed && (!isPlaying || blocked) && <button className="lightbox-big-play" type="button" onClick={playVideo} aria-label="Play video"><Play size={38} /></button>}
          {!failed && <div className="lightbox-controls"><input ref={progressRef} className="lightbox-seek" type="range" min="0" max="100" defaultValue="0" onChange={(event) => onSeek(event.target.value)} aria-label="Seek video" /><div className="lightbox-buttons"><button type="button" onClick={togglePlay} aria-label={isPlaying ? 'Pause video' : 'Play video'}>{isPlaying ? <Pause size={18} /> : <Play size={18} />}</button><button type="button" onClick={() => void videoRef.current?.requestFullscreen()} aria-label="Fullscreen video"><Maximize size={18} /></button></div></div>}
        </div>
        <aside className="lightbox-info">
          <div className="lightbox-nav"><button type="button" onClick={() => goTo(index - 1)} aria-label="Previous project"><ChevronLeft size={22} /></button><span>{project.index} / {projects.length}</span><button type="button" onClick={() => goTo(index + 1)} aria-label="Next project"><ChevronRight size={22} /></button></div>
          <span className="lightbox-chip">{project.category} · {project.year}</span>
          <h2>{project.title}</h2>
          {project.client && <div className="lightbox-client">{project.client}</div>}
          {project.description && <p>{project.description}</p>}
        </aside>
      </div>
    </div>
  );
}
