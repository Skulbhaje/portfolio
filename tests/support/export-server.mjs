import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat, realpath } from 'node:fs/promises';
import path from 'node:path';

const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.ttf': 'font/ttf', '.pdf': 'application/pdf', '.wasm': 'application/wasm',
  '.mp4': 'video/mp4', '.txt': 'text/plain; charset=utf-8',
};

/** A loopback-only server for testing the actual exported files, not a production server. */
export async function startExportServer({ directory = 'out', basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/portfolio' } = {}) {
  const root = await realpath(directory);
  if (basePath && !/^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(basePath)) {
    throw new Error('Invalid test base path: ' + basePath);
  }
  const inside = file => {
    const relative = path.relative(root, file);
    return !relative.startsWith('..' + path.sep) && relative !== '..' && !path.isAbsolute(relative);
  };
  const server = createServer(async (request, response) => {
    try {
      if (!['GET', 'HEAD'].includes(request.method ?? '')) {
        response.writeHead(405).end('Method not allowed'); return;
      }
      const url = new URL(request.url ?? '/', 'http://127.0.0.1');
      if (basePath && url.pathname === basePath) {
        response.writeHead(308, { location: basePath + '/' + url.search }).end(); return;
      }
      if (basePath && !url.pathname.startsWith(basePath + '/')) {
        response.writeHead(404).end('Not found'); return;
      }
      const relative = decodeURIComponent(url.pathname.slice(basePath.length)).replace(/^\/+/, '');
      if (relative.includes('\\') || relative.includes('\0') || relative.split('/').includes('..')) {
        response.writeHead(400).end('Bad path'); return;
      }
      let target = path.resolve(root, relative);
      if (!inside(target)) { response.writeHead(404).end('Not found'); return; }
      let info = await stat(target);
      if (info.isDirectory()) {
        if (!url.pathname.endsWith('/')) {
          response.writeHead(308, { location: url.pathname + '/' + url.search }).end(); return;
        }
        target = path.join(target, 'index.html');
        info = await stat(target);
      }
      const resolved = await realpath(target);
      if (!inside(resolved) || !info.isFile()) {
        response.writeHead(404).end('Not found'); return;
      }
      response.writeHead(200, {
        'content-type': mime[path.extname(target).toLowerCase()] ?? 'application/octet-stream',
        'content-length': info.size,
        'cache-control': 'no-store',
      });
      if (request.method === 'HEAD') response.end();
      else createReadStream(resolved).on('error', () => response.destroy()).pipe(response);
    } catch (error) {
      if (!response.headersSent) response.writeHead(error instanceof URIError ? 400 : 404).end('Not found');
      else response.destroy();
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const origin = 'http://127.0.0.1:' + server.address().port;
  return {
    origin, baseUrl: origin + basePath,
    close: () => new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
      server.closeAllConnections();
    }),
  };
}
