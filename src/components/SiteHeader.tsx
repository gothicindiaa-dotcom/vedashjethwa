import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { logoImage } from '@/data/links';

const navigation = [
  { label: 'WORK', href: '/#work' },
  { label: 'EXPERIENCE', href: '/experience' },
  { label: 'PROJECT', href: '/project' },
  { label: 'CONTACT', href: '/contact' },
];

export function SiteHeader() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [logoBroken, setLogoBroken] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showLogoImage = logoImage !== '' && !logoBroken;

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      {showLogoImage
        ? <Link className="brand-mark brand-mark--image" to="/" aria-label="Vedansh Jethwa home"><img src={logoImage} alt="Vedansh Jethwa" onError={() => setLogoBroken(true)} /></Link>
        : <Link className="brand-mark" to="/" aria-label="Vedansh Jethwa home">VJ<span>.</span></Link>}
      <nav className="site-nav" aria-label="Primary navigation">
        {navigation.map((item) => {
          const active = item.href === '/project' ? location.pathname.startsWith('/project') : item.href === location.pathname;
          return <Link className={active ? 'is-active' : ''} key={item.label} to={item.href}>{item.label}</Link>;
        })}
      </nav>
      <span className="header-status"><i /> VISUAL STORYTELLER</span>
    </header>
  );
}

export function CustomCursor() {
  useEffect(() => {
    const cursor = document.querySelector<HTMLElement>('.custom-cursor');
    if (!cursor || window.matchMedia('(pointer: coarse)').matches) return undefined;
    const ring = cursor.querySelector<HTMLElement>('.cursor-ring');
    const dot = cursor.querySelector<HTMLElement>('.cursor-dot');
    let x = -100;
    let y = -100;
    let raf = 0;

    const render = () => {
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = window.requestAnimationFrame(render);
    };
    const move = (event: MouseEvent) => { x = event.clientX; y = event.clientY; };
    const enterInteractive = () => ring?.classList.add('is-large');
    const leaveInteractive = () => ring?.classList.remove('is-large');
    document.addEventListener('mousemove', move);
    document.querySelectorAll('a, button, .video-card, .experience-row').forEach((element) => {
      element.addEventListener('mouseenter', enterInteractive);
      element.addEventListener('mouseleave', leaveInteractive);
    });
    void dot;
    raf = window.requestAnimationFrame(render);
    return () => {
      document.removeEventListener('mousemove', move);
      window.cancelAnimationFrame(raf);
      document.querySelectorAll('a, button, .video-card, .experience-row').forEach((element) => {
        element.removeEventListener('mouseenter', enterInteractive);
        element.removeEventListener('mouseleave', leaveInteractive);
      });
    };
  });

  return <div className="custom-cursor" aria-hidden="true"><span className="cursor-dot" /><span className="cursor-ring" /></div>;
}

export function ScrollEdge({ label = 'SCROLL TO DESCEND' }: { label?: string }) {
  return <div className="scroll-edge">{label}</div>;
}
