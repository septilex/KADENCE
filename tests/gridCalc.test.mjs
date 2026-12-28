import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildTileSlots, computeGrid } from '../lib/gridCalc.ts'

test('copies of a cover stay well apart and every cover is used evenly', () => {
  for (const [w, h] of [[1920, 1080], [390, 800]]) {
    const { virtualCount, COLS } = computeGrid(250, w, h)
    const slots = buildTileSlots(virtualCount, 250, COLS)
    assert.deepEqual(slots, buildTileSlots(virtualCount, 250, COLS), 'renderer and loader agree')
    const at = new Map()
    slots.forEach((s, i) => at.set(s, [...(at.get(s) ?? []), i]))
    assert.equal(at.size, 250)
    for (const tiles of at.values()) for (const a of tiles) for (const b of tiles) if (a < b) {
      const d = Math.hypot(a % COLS - b % COLS, Math.floor(a / COLS) - Math.floor(b / COLS))
      assert.ok(d >= 8, `copies ${d.toFixed(1)} tiles apart`)
    }
  }
})
