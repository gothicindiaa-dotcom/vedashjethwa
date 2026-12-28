import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { media } from '@/data/media';
import { projects } from '@/data/projects';

export function OpeningVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);
  const introProject = projects[0];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => undefined);
      else video.pause();
    }, { threshold: 0.3 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = sound;
    setSound(!sound);
  };

  return (
    <section className="closing-scene page-section">
      <video className="closing-ambient" src={media.ambientVideo} muted loop playsInline preload="none" />
      <div className="closing-content">
        <div className="section-kicker">03 / INTRODUCTION VIDEO</div>
        <h2 className="display-title closing-title">HELLO.</h2>
        <Link className="closing-player" to={`/project/${introProject.slug}`} state={{ backgroundLocation: { pathname: '/' } }} aria-label="Open introduction video">
          <video ref={videoRef} src={media.introVideo} muted loop playsInline preload="metadata" />
          <span className="player-mark"><i>↗</i></span>
        </Link>
        <div className="closing-audio"><button className="mono-button" onClick={toggleSound}>{sound ? 'SOUND ON' : 'SOUND OFF'}</button></div>
        <div className="credit-grid"><span>EDIT — VEDANSH JETHWA</span><span>SHOOT — VEDANSH JETHWA</span><span>TOOLS — CAPCUT · VN · FILMORA</span><span>BASED IN — NEW DELHI</span></div>
        <div className="closing-links"><Link to="/project">VIEW PROJECTS <i>→</i></Link><Link to="/contact">CONTACT <i>→</i></Link></div>
        <div className="section-index">03 —— INTRODUCTION</div>
      </div>
    </section>
  );
}
