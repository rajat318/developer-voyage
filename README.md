# The Developer Voyage

Interactive 3D maritime developer portfolio for **Rajat Banerjee**, built with React, TypeScript, Vite, Three.js, React Three Fiber, Drei, GSAP, and Zustand.

## Phase 1 — Foundation

- Responsive full-screen WebGL canvas (`VoyageCanvas`) with golden-hour lighting, fog, and GSAP-driven `CameraRig`.
- Modular architecture separating 3D scenes (`src/scenes`), ship vessel (`src/ship`), port anchor host (`src/ports`), navigation (`src/components/navigation`), UI overlays (`src/components/ui`), portfolio data (`src/data`), audio (`src/audio`), and animations (`src/animations`).
- Shared maritime design tokens (`src/styles/tokens.css` & `src/styles/tokens.ts`) in Navy Blue, Antique Gold, Warm Ivory, and Deep Teal.
- Loading overlay, WebGL fallback & ErrorBoundary, `prefers-reduced-motion` support, mobile quality scaling, and default-muted optional Web Audio ocean soundscape.

## Planned Eight Ports

1. Introduction
2. About Me
3. Technologies
4. Experience
5. Projects
6. Internship & Certifications
7. Contact & Resume
8. End Notes

## Development

```bash
npm install
npm run dev
npm run build
```
