import test from 'node:test'
import assert from 'node:assert/strict'
import { clampTitle, clampDescription } from '../lib/seoPages/clamp.js'

test('long titles drop the brand suffix and fit 60 chars', () => {
  const a = clampTitle('Apartment Movers in Nairobi | Lift, Stairs & Parking Planned | Taylor Movers')
  assert.ok(a.length <= 60); assert.equal(a, 'Apartment Movers in Nairobi | Lift, Stairs & Parking Planned')
  const b = clampTitle('Art & Antique Movers in Nairobi | Fragile Item Moving | Taylor Movers Kenya')
  assert.equal(b, 'Art & Antique Movers in Nairobi | Fragile Item Moving')
  assert.equal(clampTitle('Movers in Karen, Kenya | Taylor Movers Kenya'), 'Movers in Karen, Kenya | Taylor Movers Kenya')
})

test('long descriptions are trimmed to 158 chars, keeping the call to action where possible', () => {
  const karen = 'House moves in Karen: larger homes, long driveways and gated estates, with crews sized for the volume. Free quote from Taylor Movers Kenya, moving homes and offices since 2008. Call 0721 410 517.'
  const out = clampDescription(karen)
  assert.ok(out.length <= 158, `${out.length}`)
  assert.ok(out.startsWith('House moves in Karen'))
  const huge = 'Moving in Lavington: ' + 'quiet streets and gated compounds with access limits. '.repeat(6) + 'Free quote from Taylor Movers Kenya, moving homes and offices since 2008. Call 0721 410 517.'
  assert.ok(clampDescription(huge).length <= 158)
  assert.equal(clampDescription('Short one.'), 'Short one.')
})
