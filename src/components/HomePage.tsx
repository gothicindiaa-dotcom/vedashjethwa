import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { media, releaseVisibleCard, updateVisibleCard, isImageUrl } from '@/data/media';
import { featuredProjects, type Project } from '@/data/projects';
import { ExperienceBlock } from '@/components/ExperienceBlock';
import { OpeningVideo } from '@/components/OpeningVideo';

const css = `
.hm-hero { position: relative; height: 100svh; overflow: hidden; display: flex; align-items: flex-end; justify-content: center; text-align: center; color: #fff; }
.hm-hero video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hm-shade { position: absolute; inset: 0; background: linear-gradient(transparent 40%, rgba(0,0,0,.75)); }
.hm-hero-text { position: relative; padding: 0 20px 64px; }
.hm-hero h1 { font-size: clamp(48px, 11vw, 150px); line-height: 1; margin: 12px 0; }
.hm-btn { display: inline-block; margin: 8px 4px 0; padding: 14px 28px; background: #fff; color: #000; font-size: 13px; }
.hm-duo { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-top: 4px; }
.hm-section { padding: 72px 16px; }
.hm-title { font-size: clamp(28px, 4vw, 48px); margin: 0 0 28px; text-align: center; }
.hm-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px 8px; }
.hm-card { display: block; color: inherit; }
.hm-frame { aspect-ratio: 3 / 4; overflow: hidden; background: #181816; }
.hm-frame video, .hm-frame img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s; }
.hm-card:hover video, .hm-card:hover img { transform: scale(1.04); }
.hm-card p { margin: 10px 0 0; font-size: 13px; }
.hm-about { max-width: 640px; margin: 0 auto; text-align: center; line-height: 1.7; }
.hm-footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; padding: 32px 20px; border-top: 1px solid #333; font-size: 13px; }
.hm-footer a { color: inherit; margin-right: 20px; }
@media (max-width: 639px) {
  .hm-duo { grid-template-columns: 1fr; }
  .hm-grid { grid-template-columns: 1fr 1fr; }
}
`;

function Card({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const location = useLocation();
  const hasPoster = isImageUrl(project.thumbnail);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const observer = new IntersectionObserver(([entry]) => updateVisibleCard(video, entry.intersectionRatio), { threshold: [0, .25, .5, .75, 1] });
    observer.observe(video);
    return () => { observer.disconnect(); releaseVisibleCard(video); };
  }, []);

  return <Link className="hm-card" to={`/project/${project.slug}`} state={{ backgroundLocation: location }}>
    <div className="hm-frame">
      <video ref={videoRef} src={project.video} poster={hasPoster ? project.thumbnail : undefined} muted loop playsInline preload="metadata" onLoadedMetadata={(e) => { if (!hasPoster) e.currentTarget.currentTime = 0.01; }} />
    </div>
    <p><strong>{project.title}</strong><br />{project.category} · {project.year}</p>
  </Link>;
}

export function HomePage() {
  return <main>
    <style>{css}</style>

    <section className="hm-hero">
      <video src={media.heroVideo} muted loop autoPlay playsInline preload="metadata" />
      <div className="hm-shade" />
      <div className="hm-hero-text">
        <div>VIDEO EDITOR · CONTENT CREATOR · NEW DELHI</div>
        <h1>VEDANSH</h1>
        <Link className="hm-btn" to="/project">VIEW WORK</Link>
        <Link className="hm-btn" to="/contact">CONTACT ME</Link>
      </div>
    </section>

    <div className="hm-duo">
      {featuredProjects.slice(0, 2).map((p) => <Card key={p.id} project={p} />)}
    </div>

    <section className="hm-section" id="work">
      <h2 className="hm-title">Selected Work</h2>
      <div className="hm-grid">
        {featuredProjects.slice(2).map((p) => <Card key={p.id} project={p} />)}
      </div>
      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <Link className="hm-btn" to="/project">VIEW ALL</Link>
      </div>
    </section>

    <section className="hm-section hm-about">
      <h2 className="hm-title">About</h2>
      <p>A video editor. It is not just my job, it is my passion. I have been editing videos for 2 years, and I absolutely love shooting them too.</p>
    </section>

    <ExperienceBlock />
    <OpeningVideo />

    <footer className="hm-footer">
      <span>© 2026 Vedansh Jethwa</span>
      <nav>
        <Link to="/project">Work</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </footer>
  </main>;
}
