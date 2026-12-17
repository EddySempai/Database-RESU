export interface HeroSpineConfig {
  skelUrl: string;
  atlasUrl: string;
  animation?: string;
}

export const HERO_SPINE_MAP: Record<string, HeroSpineConfig> = {
  ashley: {
    skelUrl: '/spine/ashley_base/ashley_base.skel',
    atlasUrl: '/spine/ashley_base/ashley_base.atlas',
    animation: '000_Idle',
  },
};

export function getHeroSpineConfig(heroId?: string): HeroSpineConfig | null {
  if (!heroId) return null;
  return HERO_SPINE_MAP[heroId] || null;
}
