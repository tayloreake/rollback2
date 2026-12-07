import { servicePages } from './services'
import { locationPages } from './locations'
import { clampTitle, clampDescription } from './clamp'

const LAST_UPDATED = '2 December 2026'

const finish = (p, kind, base) => ({
  ...p,
  metaTitle: clampTitle(p.metaTitle),
  metaDescription: clampDescription(p.metaDescription),
  kind,
  path: `${base}/${p.slug}`,
  lastUpdated: LAST_UPDATED,
})

export const allServices = servicePages.map((p) => finish(p, 'service', '/services'))
export const allLocations = locationPages.map((p) => finish(p, 'location', '/movers'))
