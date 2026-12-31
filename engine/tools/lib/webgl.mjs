// WebGL pages: does a page ask for WebGL, and did it draw?
//
// Every normal check run starts Chrome with its GPU off, where WebGL is not available, so a page is measured on its
// fallback. check.mjs then opens a page that uses WebGL once more in a second Chrome with WebGL on (launch(bin,
// { webgl: true })) for a short pass. It may be drawn in software, many times slower than a graphics chip, and headless
// Chrome is no phone either way: nothing here is a speed.
import { readFileSync } from 'node:fs';

// How a script asks for WebGL: the context name as a string, or a library's renderer.
const ASKS = /["'`](?:experimental-)?webgl2?["'`]|\bWebGL[12]?Renderer\b|\bBABYLON\.(?:Web)?Engine\b/;

// True when the page's own HTML, or a script file of the site it loads, asks for WebGL. `localFile` finds a src on disk.
export function usesWebgl(src, localFile = () => null) {
  if (ASKS.test(src.replace(/<!--[\s\S]*?-->/g, ''))) return true;
  for (const m of src.matchAll(/<script\b[^>]*?\ssrc\s*=\s*["']([^"']+)["']/gi)) {
    const f = localFile(m[1]);
    try { if (f && ASKS.test(readFileSync(f, 'utf8'))) return true; } catch {}
  }
  return false;
}

// Runs in the page before its own scripts: records each request for a WebGL context and whether it was given. The
// drawing is kept readable after each frame (preserveDrawingBuffer), so webglState can look at the pixels.
export function webglSpy() {
  const seen = window.__tailorWebgl = { asked: 0, canvases: [], renderer: null };
  for (const C of [window.HTMLCanvasElement, window.OffscreenCanvas]) {
    if (!C) continue;
    const real = C.prototype.getContext;
    C.prototype.getContext = function (kind, attrs, ...rest) {
      if (!/webgl/.test(String(kind))) return real.call(this, kind, attrs, ...rest);
      seen.asked++;
      const gl = real.call(this, kind, { ...attrs, preserveDrawingBuffer: true }, ...rest);
      if (gl && !seen.canvases.includes(this)) {
        seen.canvases.push(this);
        const info = gl.getExtension('WEBGL_debug_renderer_info');
        if (info) seen.renderer = String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
      }
      return gl;
    };
  }
}

// In the page: { asked, given, drew, software }. software: drawn by the processor (SwiftShader, llvmpipe), null if unknown. drew is true when any WebGL canvas holds more than one flat colour, read from a
// small copy of it. A canvas that can't be read (moved to a worker) counts as drawn: it can't be judged.
export function webglState() {
  const seen = window.__tailorWebgl ?? { asked: 0, canvases: [] };
  const drew = seen.canvases.some(cv => {
    if (!cv.width || !cv.height) return false;
    try {
      const c = document.createElement('canvas');
      c.width = c.height = 48;
      const x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(cv, 0, 0, 48, 48);
      const d = x.getImageData(0, 0, 48, 48).data;
      for (let ch = 0; ch < 4; ch++) {
        let lo = 255, hi = 0;
        for (let i = ch; i < d.length; i += 4) { lo = Math.min(lo, d[i]); hi = Math.max(hi, d[i]); }
        if (hi - lo > 6) return true;
      }
      return false;
    } catch { return true; }
  });
  const software = seen.renderer ? /swiftshader|llvmpipe|software/i.test(seen.renderer) : null;
  return { asked: seen.asked, given: seen.canvases.length, drew, software };
}
