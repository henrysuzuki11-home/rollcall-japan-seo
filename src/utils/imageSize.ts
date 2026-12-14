// Zero-dependency image dimension reader for build-time OGP meta.
// Reads only the file header for PNG / JPEG / WEBP from the local `public/`
// directory. Returns null on anything it cannot parse, so callers can omit
// og:image:width/height rather than emit wrong values.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface ImageSize {
  width: number;
  height: number;
}

function parsePng(buf: Buffer): ImageSize | null {
  // PNG signature + IHDR: width/height are big-endian uint32 at offset 16/20.
  if (buf.length < 24) return null;
  if (buf.readUInt32BE(0) !== 0x89504e47) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function parseJpeg(buf: Buffer): ImageSize | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset++;
      continue;
    }
    const marker = buf[offset + 1];
    // SOF0..SOF15 (excluding DHT/DAC/RSTn) carry frame dimensions.
    if (
      marker >= 0xc0 &&
      marker <= 0xcf &&
      marker !== 0xc4 &&
      marker !== 0xc8 &&
      marker !== 0xcc
    ) {
      const height = buf.readUInt16BE(offset + 5);
      const width = buf.readUInt16BE(offset + 7);
      return { width, height };
    }
    const segLen = buf.readUInt16BE(offset + 2);
    if (segLen < 2) return null;
    offset += 2 + segLen;
  }
  return null;
}

function parseWebp(buf: Buffer): ImageSize | null {
  if (buf.length < 30) return null;
  if (buf.toString('ascii', 0, 4) !== 'RIFF') return null;
  if (buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const format = buf.toString('ascii', 12, 16);
  if (format === 'VP8 ') {
    // Lossy: dimensions after the 3-byte frame tag + 0x9d012a start code.
    const width = buf.readUInt16LE(26) & 0x3fff;
    const height = buf.readUInt16LE(28) & 0x3fff;
    return { width, height };
  }
  if (format === 'VP8L') {
    // Lossless: 14-bit width/height packed after the 0x2f signature byte.
    const b0 = buf[21];
    const b1 = buf[22];
    const b2 = buf[23];
    const b3 = buf[24];
    const width = 1 + (((b1 & 0x3f) << 8) | b0);
    const height = 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6));
    return { width, height };
  }
  if (format === 'VP8X') {
    // Extended: 24-bit (value+1) canvas width/height at offset 24/27.
    const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return { width, height };
  }
  return null;
}

const cache = new Map<string, ImageSize | null>();

/**
 * Read dimensions of an image under `public/` given its root-relative path
 * (e.g. "/images/articles/foo.webp"). Build-time only. Cached per path.
 */
export function getPublicImageSize(rootRelativePath: string): ImageSize | null {
  if (!rootRelativePath || /^https?:\/\//.test(rootRelativePath)) return null;
  if (cache.has(rootRelativePath)) return cache.get(rootRelativePath)!;
  let result: ImageSize | null = null;
  try {
    const clean = rootRelativePath.split('?')[0].split('#')[0];
    const abs = join(process.cwd(), 'public', clean.replace(/^\//, ''));
    const buf = readFileSync(abs);
    result =
      parsePng(buf) ?? parseJpeg(buf) ?? parseWebp(buf) ?? null;
  } catch {
    result = null;
  }
  cache.set(rootRelativePath, result);
  return result;
}
