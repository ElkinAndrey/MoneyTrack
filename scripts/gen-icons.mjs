import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

// usage: node gen-icons.mjs <outDir>
const outDir = process.argv[2];
mkdirSync(`${outDir}/icons`, { recursive: true });

const BG = [22, 119, 255];
const FG = [255, 255, 255];

function inside(x, y) {
  const r = 110;
  const cx = Math.max(r, Math.min(x, 512 - r));
  const cy = Math.max(r, Math.min(y, 512 - r));
  if ((x - cx) ** 2 + (y - cy) ** 2 > r * r) return false;
  if (x >= 150 && x <= 206 && y >= 130 && y <= 382) return true;
  const dx = x - 256;
  const dy = y - 201;
  const d = dx * dx + dy * dy;
  if (d <= 71 * 71 && d >= 33 * 33 && x >= 185) return true;
  if (x >= 130 && x <= 300 && y >= 272 && y <= 306) return true;
  if (x >= 130 && x <= 300 && y >= 336 && y <= 370) return true;
  return false;
}

function crc32(buf) {
  let c;
  const table = [];
  for (let n = 0; n < 256; n++) {
    c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  c = 0xffffffff;
  for (const b of buf) c = table[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function png(size) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let py = 0; py < size; py++) {
    const row = py * (size * 4 + 1);
    raw[row] = 0;
    for (let px = 0; px < size; px++) {
      let n = 0;
      for (let sy = 0; sy < 4; sy++)
        for (let sx = 0; sx < 4; sx++)
          if (
            inside(
              ((px * 4 + sx + 0.5) / (size * 4)) * 512,
              ((py * 4 + sy + 0.5) / (size * 4)) * 512,
            )
          )
            n++;
      const k = n / 16;
      const o = row + 1 + px * 4;
      for (let i = 0; i < 3; i++) raw[o + i] = Math.round(BG[i] * (1 - k) + FG[i] * k);
      raw[o + 3] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

for (const [name, size] of [
  ['icon-192.png', 192],
  ['icon-512.png', 512],
  ['apple-touch-icon.png', 180],
]) {
  writeFileSync(`${outDir}/icons/${name}`, png(size));
}

writeFileSync(
  `${outDir}/favicon.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="110" fill="#1677ff"/><path fill="#fff" d="M150 130h56v252h-56zM256 130a71 71 0 0 1 0 142h-71v-36h71a35 35 0 0 0 0-70h-71v-36zM130 272h170v34H130zM130 336h170v34H130z"/></svg>`,
);
