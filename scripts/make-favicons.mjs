/**
 * Builds every size of the site icon from one picture.
 *
 *   npm run favicons
 *
 * The picture is the mascot's head, src/assets/mascot/head.png (transparent
 * background, at least 512 pixels). To change the icon, replace that file
 * and run the command again. The results are written to public/ and are
 * committed like any other file, so the site build itself never runs this.
 *
 * What it writes, and who asks for it:
 *   favicon.ico             16, 32 and 48 pixels in one file: browser tabs, bookmarks, search results
 *   icon-192.png            larger places in desktop browsers, Android
 *   icon-512.png            Android splash and install screens
 *   icon-maskable-512.png   Android home screen, which crops icons to its own shape
 *   apple-touch-icon.png    iPhone and iPad home screen
 *
 * In a browser tab the head stands on its own with nothing behind it. Phone
 * home screens need a solid square, so there it sits on the site's paper colour.
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const source = fileURLToPath(new URL('src/assets/mascot/head.png', root));
const output = (name) => fileURLToPath(new URL(`public/${name}`, root));

/** The light page colour: --palette-paper-100 in src/theme/tokens.css. */
const PAPER = '#f3f3ee';
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };

// The head with its empty margins cut away, so it fills whatever square it is put in.
const head = await sharp(source).trim().png().toBuffer();

/** The head fitted inside a square of `size` pixels, with nothing behind it. */
const bare = (size) => sharp(head).resize(size, size, { fit: 'contain', background: CLEAR }).png().toBuffer();

/**
 * The head on a solid paper-coloured square, taking up `share` of its width.
 * No transparency is left: iOS paints transparent corners black.
 */
async function onPaper(size, share) {
  const picture = await bare(Math.round(size * share));
  const composed = await sharp({ create: { width: size, height: size, channels: 3, background: PAPER } })
    .composite([{ input: picture, gravity: 'centre' }])
    .png()
    .toBuffer();
  // A second pass, because sharp applies its steps in its own fixed order:
  // this is what guarantees the saved file has no transparency channel at all.
  return sharp(composed).removeAlpha().png().toBuffer();
}

/**
 * Packs PNG pictures into one .ico file. The format is a short table of
 * contents (size and position of each picture) followed by the pictures.
 */
function packIco(pictures) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2); // 1 = icon
  header.writeUInt16LE(pictures.length, 4);

  let position = header.length + 16 * pictures.length;
  const entries = pictures.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0); // width
    entry.writeUInt8(size, 1); // height
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(position, 12);
    position += data.length;
    return entry;
  });

  return Buffer.concat([header, ...entries, ...pictures.map((picture) => picture.data)]);
}

const tabSizes = [16, 32, 48];
const tabPictures = await Promise.all(tabSizes.map(async (size) => ({ size, data: await bare(size) })));

const files = {
  'favicon.ico': packIco(tabPictures),
  'icon-192.png': await bare(192),
  'icon-512.png': await bare(512),
  // Android may crop to a circle that keeps only the middle 80%, so the head is drawn smaller here.
  'icon-maskable-512.png': await onPaper(512, 0.64),
  'apple-touch-icon.png': await onPaper(180, 0.88),
};

for (const [name, data] of Object.entries(files)) {
  await writeFile(output(name), data);
  console.log(`${name.padEnd(24)} ${(data.length / 1024).toFixed(1)} kB`);
}
