/**
 * Centralized runtime asset manifest for future 3D models, textures, and audio.
 * Assets under /public remain optional until subsequent phases populate them.
 */
export interface AssetManifest {
  readonly models: Record<string, string>;
  readonly textures: Record<string, string>;
  readonly audio: Record<string, string>;
}

export const ASSET_MANIFEST: AssetManifest = {
  models: {},
  textures: {},
  audio: {},
} as const;
