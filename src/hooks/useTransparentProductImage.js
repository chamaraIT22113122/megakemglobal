import { useEffect, useState } from 'react';
import { PRODUCT_CUTOUT_MAP } from '../data/cutoutMap';

const cutoutCache = new Map();

/**
 * Studio-grade client-side background removal for white-background product packshots:
 * 1. Strict outer-border flood-fill (protects white bags/labels from leaking)
 * 2. 1px bright-fringe trimming (removes JPEG white ringing halo around packaging)
 * 3. 3-pass morphological despeckling (eliminates floating 1–3px JPEG artifact dots)
 * 4. 3x3 contour alpha smoothing (clean anti-aliased edge on dark backgrounds)
 */
function stripOuterWhiteBg(img) {
  const maxDim = 800;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  const samplePixel = (x, y) => {
    const i = (y * w + x) * 4;
    return [data[i], data[i + 1], data[i + 2], data[i + 3]];
  };

  const corners = [
    samplePixel(1, 1),
    samplePixel(w - 2, 1),
    samplePixel(1, h - 2),
    samplePixel(w - 2, h - 2),
  ];

  // Already transparent PNG
  if (corners.some((c) => c[3] < 40)) {
    return null;
  }

  const isPureStudioWhite = (r, g, b) => {
    const min = Math.min(r, g, b);
    const max = Math.max(r, g, b);
    return min >= 246 && max - min <= 10;
  };

  const pureWhiteCorners = corners.filter(([r, g, b]) => isPureStudioWhite(r, g, b));
  if (pureWhiteCorners.length < 2) {
    return null;
  }

  const bgR = Math.round(pureWhiteCorners.reduce((s, c) => s + c[0], 0) / pureWhiteCorners.length);
  const bgG = Math.round(pureWhiteCorners.reduce((s, c) => s + c[1], 0) / pureWhiteCorners.length);
  const bgB = Math.round(pureWhiteCorners.reduce((s, c) => s + c[2], 0) / pureWhiteCorners.length);

  // Step 1: Strict outer flood-fill (protects white packaging paper!)
  const matchesBg = (r, g, b) =>
    Math.abs(r - bgR) <= 10 &&
    Math.abs(g - bgG) <= 10 &&
    Math.abs(b - bgB) <= 10 &&
    Math.min(r, g, b) >= 244;

  const total = w * h;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const enqueue = (x, y) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    const p = idx * 4;
    if (!matchesBg(data[p], data[p + 1], data[p + 2])) return;
    visited[idx] = 1;
    removed[idx] = 1;
    queue[tail++] = idx;
  };

  for (let x = 0; x < w; x++) {
    enqueue(x, 0);
    enqueue(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueue(0, y);
    enqueue(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueue(x - 1, y);
    if (x < w - 1) enqueue(x + 1, y);
    if (y > 0) enqueue(x, y - 1);
    if (y < h - 1) enqueue(x, y + 1);
  }

  // Step 2: 2-pass bright-fringe trim (strips 1-2px JPEG white ringing right on the outer edge)
  for (let pass = 0; pass < 2; pass++) {
    const toRemove = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (removed[idx]) continue;
        const touchesRemoved =
          removed[idx - 1] || removed[idx + 1] || removed[idx - w] || removed[idx + w];
        if (!touchesRemoved) continue;
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const min = Math.min(r, g, b);
        const max = Math.max(r, g, b);
        if (min >= 228 && max - min <= 14) {
          toRemove.push(idx);
        }
      }
    }
    for (let i = 0; i < toRemove.length; i++) removed[toRemove[i]] = 1;
  }

  // Step 3: 3-pass morphological despeckling (eliminates floating 1–3px JPEG artifact specks!)
  for (let pass = 0; pass < 3; pass++) {
    const specks = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (removed[idx]) continue;
        let opaqueNeighbors = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            if (!removed[(y + dy) * w + (x + dx)]) opaqueNeighbors++;
          }
        }
        if (opaqueNeighbors <= 2) {
          specks.push(idx);
        }
      }
    }
    if (specks.length === 0) break;
    for (let i = 0; i < specks.length; i++) removed[specks[i]] = 1;
  }

  // Step 4: Build alpha mask + 3x3 contour smoothing (zero stair-stepping on dark backgrounds)
  const alpha = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    alpha[i] = removed[i] ? 0 : data[i * 4 + 3];
  }

  const smoothAlpha = new Uint8Array(alpha);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x;
      if (removed[idx]) continue;
      const isEdge =
        removed[idx - 1] || removed[idx + 1] || removed[idx - w] || removed[idx + w];
      if (!isEdge) continue;

      let sum = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          sum += alpha[(y + dy) * w + (x + dx)];
        }
      }
      smoothAlpha[idx] = Math.round(sum / 9);
    }
  }

  for (let i = 0; i < total; i++) {
    data[i * 4 + 3] = smoothAlpha[i];
  }

  ctx.putImageData(imgData, 0, 0);
  return canvas.toDataURL('image/png');
}

export function useTransparentProductImage(src, enabled = true) {
  const precomputed = src ? PRODUCT_CUTOUT_MAP[src] : null;
  const [processedSrc, setProcessedSrc] = useState(() =>
    precomputed || (src && cutoutCache.has(src) ? cutoutCache.get(src) : src)
  );

  useEffect(() => {
    if (!src || !enabled) {
      setProcessedSrc(src);
      return;
    }
    if (PRODUCT_CUTOUT_MAP[src]) {
      setProcessedSrc(PRODUCT_CUTOUT_MAP[src]);
      return;
    }
    if (src.includes('/products-mockups/') || src.includes('/cutouts/')) {
      setProcessedSrc(src);
      return;
    }
    if (cutoutCache.has(src)) {
      setProcessedSrc(cutoutCache.get(src));
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      try {
        const cutout = stripOuterWhiteBg(img);
        const result = cutout || src;
        cutoutCache.set(src, result);
        setProcessedSrc(result);
      } catch {
        setProcessedSrc(src);
      }
    };
    img.onerror = () => {
      if (!cancelled) setProcessedSrc(src);
    };
    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src, enabled]);

  return processedSrc;
}
