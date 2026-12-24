import sharp from 'sharp'

const logos = [
  'legendary-mobile-detailing-logo.png',
  'legendary-mobile-detailing-logo-gold.png',
]

for (const filename of logos) {
  const source = `public/${filename}`
  const output = source.replace(/\.png$/i, '.webp')
  await sharp(source)
    .resize(512, 512, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 88, alphaQuality: 90, effort: 5 })
    .toFile(output)
}
