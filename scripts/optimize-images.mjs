import sharp from 'sharp'
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'

const inputDir = 'public/images-original'
const outputDir = 'public/images'

// await mkdir(outputDir, { recursive: true })

for (const name of await readdir(inputDir)) {
  if (!/\.(jpe?g|png)$/i.test(name)) continue

  const outputName = `${path.parse(name).name}.webp`
  const info = await sharp(path.join(inputDir, name))
    // .rotate()
    .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(outputDir, outputName))

  console.log(`${name} → ${outputName} (${info.width}×${info.height})`)
}