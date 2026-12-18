/**
 * Shared visual design tokens for both CSS UI overlays and Three.js materials.
 * Palette: Navy Blue, Antique Gold, Warm Ivory, Deep Teal.
 */
export const VOYAGE_TOKENS = {
  colors: {
    navyDeep: '#071322',
    navyPrimary: '#0B1D33',
    navyElevated: '#122A46',
    tealDeep: '#0D4349',
    tealPrimary: '#16646B',
    tealBright: '#24828A',
    goldAntique: '#C69A4B',
    goldBright: '#E0BA73',
    goldMuted: '#8D6B2F',
    ivoryWarm: '#F5EDE0',
    ivoryCream: '#FAF5EC',
    ivoryMuted: '#C9BFA9',
    timberDark: '#4D321F',
    timberWarm: '#734C2E',
  },
  lighting: {
    sunKeyColor: '#FFD699',
    sunKeyIntensity: 2.35,
    skyHemisphereColor: '#F3D29B',
    oceanBounceColor: '#0E4850',
    hemisphereIntensity: 0.95,
    rimFillColor: '#7EC4CC',
    rimFillIntensity: 0.65,
    fogColor: '#0E243B',
  },
  typography: {
    display: "'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, serif",
    sans: "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    mono: "ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, monospace",
  },
} as const;
