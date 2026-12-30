import { projects, type Slug } from '@/lib/project-index';

export const LEGACY_SLUG_MAP = new Map<string, Slug>([
  ['cosmic-digest', 'ephemeris-digest'],
  ['feedbrief', 'ephemeris-digest'],
  ['clearledger', 'photon-trail'],
  ['watchlog', 'sidereal-shelf'],
  ['stargazers-cosmic-watchlist', 'sidereal-shelf'],
]);

export function resolveSlug(requested: string) {
  return LEGACY_SLUG_MAP.get(requested) ?? (Object.hasOwn(projects, requested) ? requested as Slug : undefined);
}
