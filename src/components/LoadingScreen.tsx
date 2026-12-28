import { useEffect, useState } from 'react';
import { media } from '@/data/media';

const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

type LoadingScreenProps = {
  onComplete: () => void;
};

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [revealing, setRevealing] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let mounted = true;
    let wordmarkTimer: number | undefined;

    try {
      if (sessionStorage.getItem('vj_loaded') === '1') {
        document.documentElement.classList.add('is-loaded');
        setVisible(false);
        onComplete();
        return undefined;
      }
      sessionStorage.setItem('vj_loaded', '1');
    } catch {
      document.documentElement.classList.add('is-loaded');
    }

    document.body.classList.add('is-loading');
    const startedAt = performance.now();
    const progressTimer = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      const timeProgress = Math.min(96, (elapsed / 3800) * 96);
      setProgress((current) => Math.max(current, Math.round(timeProgress)));
    }, 40);
    const hero = document.createElement('video');
    hero.muted = true;
    hero.preload = 'auto';
    hero.src = media.heroVideo;

    const videoReady = new Promise<void>((resolve) => {
      const finish = () => resolve();
      hero.addEventListener('canplay', finish, { once: true });
      hero.addEventListener('error', finish, { once: true });
      window.setTimeout(finish, coarse ? 1200 : 3600);
      hero.load();
    });

    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const fontsOrTimeout = Promise.race([fontsReady, new Promise<void>((resolve) => window.setTimeout(resolve, coarse ? 1200 : 3600))]);
    const ready = Promise.all([fontsOrTimeout, videoReady]);

    ready.then(() => {
      if (!mounted) return;
      const wait = Math.max(0, 1600 - (performance.now() - startedAt));
      window.setTimeout(() => {
        if (!mounted) return;
        window.clearInterval(progressTimer);
        setProgress(100);
        setRevealing(true);
        wordmarkTimer = window.setTimeout(() => {
          setVisible(false);
          document.body.classList.remove('is-loading');
          document.documentElement.classList.add('is-loaded');
          onComplete();
        }, 1500);
      }, wait);
    });

    return () => {
      mounted = false;
      window.clearInterval(progressTimer);
      window.clearTimeout(wordmarkTimer);
      document.body.classList.remove('is-loading');
      hero.src = '';
    };
  }, [onComplete]);

  if (!visible) return null;
  return (
    <div className={`loading-screen ${revealing ? 'loading-screen--revealing' : ''}`} aria-label="Loading portfolio">
      <div className="loading-center">
        <div className="loading-line"><span style={{ width: `${progress}%` }} /></div>
        <span className="loading-counter">{String(progress).padStart(3, '0')}</span>
        <div className="loading-wordmark" aria-hidden="true">
          {'VEDANSH'.split('').map((letter, index) => (
            <span key={`${letter}-${index}`} style={{ transitionDelay: `${index * 40}ms` }}>{letter === ' ' ? '\u00a0' : letter}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
