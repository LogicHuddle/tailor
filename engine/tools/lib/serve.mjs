// A small static file server for checking a page over http. Node built-ins only.
//
//   const { url, close } = await serve(dir);   // url: http://127.0.0.1:<port>/
//
// Serves files under dir, with / as index.html. Binds to 127.0.0.1 on a free port.
// Anything missing, of an unknown type, or outside dir is a 404.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';

export const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf',
  '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.mp4': 'video/mp4', '.webm': 'video/webm',
};

export async function serve(dir) {
  const root = resolve(dir);
  const server = createServer(async (req, res) => {
    const miss = () => { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); res.end('not found'); };
    try {
      if (req.method !== 'GET' && req.method !== 'HEAD') return miss();
      let path = req.url.split(/[?#]/)[0];
      try { path = decodeURIComponent(path); } catch { return miss(); }
      if (path.includes('\0') || path.includes('\\') || path.split('/').includes('..')) return miss();
      if (path.endsWith('/')) path += 'index.html';
      const file = resolve(join(root, path));
      if (file !== root && !file.startsWith(root + sep)) return miss();
      const type = TYPES[extname(file).toLowerCase()];
      if (!type || !(await stat(file)).isFile()) return miss();
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': type, 'content-length': body.length, 'cache-control': 'no-store' });
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch { miss(); }
  });
  await new Promise((ok, fail) => { server.once('error', fail); server.listen(0, '127.0.0.1', ok); });
  const { port } = server.address();
  return {
    url: `http://127.0.0.1:${port}/`,
    close: () => new Promise(ok => { server.close(() => ok()); server.closeAllConnections(); }),
  };
}
