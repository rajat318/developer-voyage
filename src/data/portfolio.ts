export interface PortfolioMeta {
  readonly ownerName: string;
  readonly experienceTitle: string;
  readonly roleHeadline: string;
  readonly phaseLabel: string;
}

export const PORTFOLIO_META: PortfolioMeta = {
  ownerName: 'Rajat Banerjee',
  experienceTitle: 'The Developer Voyage',
  roleHeadline: 'Creative Full-Stack & 3D Web Developer',
  phaseLabel: 'Phase 1 — WebGL & Architecture Foundation',
} as const;
