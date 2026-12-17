export interface HeroSpineConfig {
  skelUrl: string;
  atlasUrl: string;
  animation?: string;
}

const SPINE_HERO_IDS = [
  'leon',
  'claire',
  'jill',
  'carlos',
  'ada',
  'mikhail',
  'marvin',
  'becca',
  'tyrone',
  'murphy',
  'alyssa',
  'katherine',
  'mark',
  'barry',
  'tyrell',
  'robert',
  'brad',
  'chris',
  'rebecca',
  'billy',
  'ashley',
  'luis',
  'jack',
  'jake',
  'sherry',
  'piers',
  'cazador',
  'cazadora',
  'bsaa-chris',
  'sheva',
  'excella',
  'albert-wesker',
  'agente-leon',
  'ada-re4',
  'hunk',
] as const;

export const HERO_SPINE_MAP: Record<string, HeroSpineConfig> = Object.fromEntries(
  SPINE_HERO_IDS.map((id) => [
    id,
    {
      skelUrl: `/spine/${id}/${id}.skel`,
      atlasUrl: `/spine/${id}/${id}.atlas`,
      animation: '000_Idle',
    },
  ])
);

export function getHeroSpineConfig(heroId?: string): HeroSpineConfig | null {
  if (!heroId) return null;
  return HERO_SPINE_MAP[heroId] || null;
}
