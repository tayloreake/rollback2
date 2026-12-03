import { servicePages } from './services'
import { locationPages } from './locations'

const LAST_UPDATED = '2 December 2026'

const finish = (p, kind, base) => ({
  ...p,
  kind,
  path: `${base}/${p.slug}`,
  lastUpdated: LAST_UPDATED,
})

export const allServices = servicePages.map((p) => finish(p, 'service', '/services'))
export const allLocations = locationPages.map((p) => finish(p, 'location', '/movers'))
