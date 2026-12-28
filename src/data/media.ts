import {
  heroVideo,
  introVideo,
  closingVideo,
  project01Video,
  project01Thumbnail,
  project02Video,
  project02Thumbnail,
  project03Video,
  project03Thumbnail,
  project04Video,
  project04Thumbnail,
  project05Video,
  project05Thumbnail,
  project06Video,
  project06Thumbnail,
  project07Video,
  project07Thumbnail,
  project08Video,
  project08Thumbnail,
  project09Video,
  project09Thumbnail,
  project10Video,
  project10Thumbnail,
} from '@/data/links';

export const placeholderVideo = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

export const isImageUrl = (value: string) => /\.(avif|gif|jpe?g|png|webp)(\?.*)?$/i.test(value);

export const media = {
  heroVideo: heroVideo || placeholderVideo,
  experienceVideo: placeholderVideo,
  ambientVideo: closingVideo || placeholderVideo,
  introVideo: introVideo || placeholderVideo,
  contactVideo: placeholderVideo,
};

const maxPlaying = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches ? 1 : 2;
const playing: HTMLVideoElement[] = [];
const visibleCards = new Map<HTMLVideoElement, number>();
let visibilityFrame = 0;

export function claimPlaySlot(video: HTMLVideoElement) {
  const index = playing.indexOf(video);
  if (index >= 0) return;
  while (playing.length >= maxPlaying) {
    const evicted = playing.shift();
    if (evicted && evicted !== video) evicted.pause();
  }
  playing.push(video);
}

export function releasePlaySlot(video: HTMLVideoElement) {
  const index = playing.indexOf(video);
  if (index >= 0) playing.splice(index, 1);
}

export function updateVisibleCard(video: HTMLVideoElement, ratio: number) {
  if (ratio > 0) visibleCards.set(video, ratio);
  else visibleCards.delete(video);
  if (visibilityFrame) return;
  visibilityFrame = window.requestAnimationFrame(() => {
    visibilityFrame = 0;
    let mostVisible: HTMLVideoElement | undefined;
    let highestRatio = 0;
    visibleCards.forEach((value, item) => {
      if (value > highestRatio) {
        highestRatio = value;
        mostVisible = item;
      }
    });
    visibleCards.forEach((_, item) => {
      if (item !== mostVisible) {
        releasePlaySlot(item);
        item.pause();
      }
    });
    if (mostVisible) {
      claimPlaySlot(mostVisible);
      void mostVisible.play().catch(() => undefined);
    }
  });
}

export function releaseVisibleCard(video: HTMLVideoElement) {
  visibleCards.delete(video);
  releasePlaySlot(video);
  video.pause();
}

export const projectMedia: Record<number, { video: string; thumbnail: string }> = {
  1: { video: project01Video || placeholderVideo, thumbnail: project01Thumbnail || '' },
  2: { video: project02Video || placeholderVideo, thumbnail: project02Thumbnail || '' },
  3: { video: project03Video || placeholderVideo, thumbnail: project03Thumbnail || '' },
  4: { video: project04Video || placeholderVideo, thumbnail: project04Thumbnail || '' },
  5: { video: project05Video || placeholderVideo, thumbnail: project05Thumbnail || '' },
  6: { video: project06Video || placeholderVideo, thumbnail: project06Thumbnail || '' },
  7: { video: project07Video || placeholderVideo, thumbnail: project07Thumbnail || '' },
  8: { video: project08Video || placeholderVideo, thumbnail: project08Thumbnail || '' },
  9: { video: project09Video || placeholderVideo, thumbnail: project09Thumbnail || '' },
  10: { video: project10Video || placeholderVideo, thumbnail: project10Thumbnail || '' },
};
