/**
 * Removes white/near-white background from public/logo.png
 * and saves a transparent version back to the same path.
 *
 * Usage: node scripts/remove-bg.mjs
 */

import sharp from 'sharp'
import { readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const INPUT  = join(__dirname, '../public/logo.png')
const OUTPUT = join(__dirname, '../public/logo.png')

// Threshold: pixels with R,G,B all above this value are treated as background.
// 230 catches pure white (#fff) and the very light grey (#f5f5f5) in the logo.
const THRESHOLD = 230

async function removeBg() {
  console.log('Reading logo.png …')

  const { data, info } = await sharp(INPUT)
    .ensureAlpha()          // add alpha channel if missing
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height, channels } = info
  const pixels = new Uint8ClampedArray(data)

  let changed = 0
  for (let i = 0; i < pixels.length; i += channels) {
    const r = pixels[i]
    const g = pixels[i + 1]
    const b = pixels[i + 2]

    // If all three channels are near-white → make fully transparent
    if (r >= THRESHOLD && g >= THRESHOLD && b >= THRESHOLD) {
      pixels[i + 3] = 0   // alpha = 0
      changed++
    }
  }

  console.log(`Removed ${changed.toLocaleString()} background pixels.`)

  await sharp(pixels, {
    raw: { width, height, channels },
  })
    .png({ compressionLevel: 9 })
    .toFile(OUTPUT)

  console.log(`✓ Saved transparent logo → ${OUTPUT}`)
}

removeBg().catch((err) => {
  console.error('Error:', err.message)
  process.exit(1)
})
