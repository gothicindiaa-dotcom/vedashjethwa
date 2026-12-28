# Project memory

## Product intent & audience

- Vite + React app (JSX, Tailwind, lucide-react) with a video popup/modal experience and a contact section.
- Audience interacts on desktop, tablet, and phone; mobile/tablet viewing is a first-class concern.

## Brand personality & voice

- polished, production-worthy feel; brand identity expressed through real social logos (Instagram, X, Discord, WhatsApp) rather than generic icons.

## Visual design & UX direction

- Video popup: poster/thumbnail shown first with direct tap-to-play; playback only after metadata loads.
- Under 1024px: popup shows video first (centered, fixed size by aspect ratio — 9:16 uses `min(78vw, 34svh)` width; 16:9 uses 92vw width; aspect-ratio set on the box), text below, popup scrolls.
- Contact section: 4 link rows, full column width (max 560px), 68px tall, 16px gap; below 1024px rows are centered with name/subtitle centered; brand icons from `react-icons/fa6` at 26px.
- Existing background, fonts, content, and routes are intentionally frozen — do not alter without request.

## Decisions, constraints & rationale

- React Icons (fa6) is the accepted extra dependency for brand logos.
- Video URLs must be verified in-browser (`loadedmetadata` firing) before shipping; untested links must be reported as unverified rather than assumed working. Note: remote video `loadedmetadata` could not be verified in a live browser session last turn — remote sources remain unverified.
- Visibility/pause logic must iterate actual video elements, not numeric ratio values (prior crash cause).
- Null-guard video refs in playback/progress callbacks (TypeScript strictness).
- Keep `@/` path alias for project imports; avoid adding UI/icon packages beyond what's needed.

## Open questions & assumptions

- Whether the remote video URLs (and any replacements) actually load in real browsers — pending a real browser test of `loadedmetadata` per URL.
- Final choice of video sources (9:16 vs 16:9 mix) per popup.