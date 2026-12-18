export type PortId =
  | 'introduction'
  | 'about'
  | 'technologies'
  | 'experience'
  | 'projects'
  | 'certifications'
  | 'contact'
  | 'end-notes';

export interface VoyagePort {
  readonly index: number;
  readonly id: PortId;
  readonly numberLabel: string;
  readonly title: string;
  readonly harborName: string;
  readonly summary: string;
  /** World-space anchor coordinates reserved for Phase 2+ harbor staging */
  readonly worldAnchor: readonly [number, number, number];
  /** Camera vantage point used for smooth GSAP port transitions */
  readonly cameraOffset: readonly [number, number, number];
}

export const VOYAGE_PORTS: readonly VoyagePort[] = [
  {
    index: 0,
    id: 'introduction',
    numberLabel: '01',
    title: 'Introduction',
    harborName: 'Port Dawn — Departure Pier',
    summary: 'Opening harbor introducing Rajat Banerjee and the maritime voyage.',
    worldAnchor: [0, 0, 0],
    cameraOffset: [11, 5.5, 13],
  },
  {
    index: 1,
    id: 'about',
    numberLabel: '02',
    title: 'About Me',
    harborName: 'Cartographer’s Quay',
    summary: 'Background, engineering philosophy, and craft narrative.',
    worldAnchor: [0, 0, -28],
    cameraOffset: [10, 5.2, 12],
  },
  {
    index: 2,
    id: 'technologies',
    numberLabel: '03',
    title: 'Technologies',
    harborName: 'Foundry Lighthouse',
    summary: 'Core languages, frameworks, 3D graphics, and cloud tooling.',
    worldAnchor: [16, 0, -56],
    cameraOffset: [12, 6, 12],
  },
  {
    index: 3,
    id: 'experience',
    numberLabel: '04',
    title: 'Experience',
    harborName: 'Trade Guild Wharf',
    summary: 'Engineering roles, shipped systems, and leadership milestones.',
    worldAnchor: [-12, 0, -84],
    cameraOffset: [-11, 5.8, 12],
  },
  {
    index: 4,
    id: 'projects',
    numberLabel: '05',
    title: 'Projects',
    harborName: 'Drydock Exhibition Bay',
    summary: 'Flagship builds, interactive architectures, and live demos.',
    worldAnchor: [14, 0, -112],
    cameraOffset: [12.5, 6.2, 13],
  },
  {
    index: 5,
    id: 'certifications',
    numberLabel: '06',
    title: 'Internship & Certifications',
    harborName: 'Admiralty Archive',
    summary: 'Internships, credentials, and verified technical milestones.',
    worldAnchor: [-10, 0, -140],
    cameraOffset: [-10.5, 5.4, 12],
  },
  {
    index: 6,
    id: 'contact',
    numberLabel: '07',
    title: 'Contact & Resume',
    harborName: 'Signal Tower Pier',
    summary: 'Direct communication channels, GitHub, LinkedIn, and resume.',
    worldAnchor: [6, 0, -168],
    cameraOffset: [10, 5, 11.5],
  },
  {
    index: 7,
    id: 'end-notes',
    numberLabel: '08',
    title: 'End Notes',
    harborName: 'Horizon Anchorage',
    summary: 'Closing credits, colophon, and open-sea return anchor.',
    worldAnchor: [0, 0, -196],
    cameraOffset: [9, 6.4, 14],
  },
] as const;

export const TOTAL_PORTS = VOYAGE_PORTS.length;
