// Search results truncate long titles (~60 chars) and descriptions (~155 chars).
// Clamp so every template page stays inside those limits without hand-editing 25 pages.
export const clampTitle = (t = '') => {
  if (t.length <= 60) return t
  const parts = t.split(' | ').map((x) => x.trim()).filter(Boolean)
  const brand = /^Taylor Movers( Kenya)?$/i
  const core = parts.filter((x) => !brand.test(x))
  for (let n = core.length; n >= 1; n--) {
    const candidate = core.slice(0, n).join(' | ')
    if (candidate.length <= 60) return candidate
  }
  const first = core[0] || t
  return first.slice(0, 60).replace(/\s+\S*$/, '')
}

export const clampDescription = (d = '') => {
  if (d.length <= 158) return d
  const steps = [
    (s) => s.replace(/, moving homes( and offices)? since 2008/, ''),
    (s) => s.replace(/ Call 0721 410 517\./, ''),
    (s) => s.replace(/ Free quote from Taylor Movers Kenya\./, ' Free quote.'),
  ]
  let out = d
  for (const step of steps) {
    out = step(out)
    if (out.length <= 158) return out
  }
  const cut = out.slice(0, 157)
  const sentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf(': '))
  return sentence > 80 ? cut.slice(0, sentence + 1) : cut.replace(/\s+\S*$/, '') + '…'
}
