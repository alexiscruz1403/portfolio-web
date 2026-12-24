// Serves `out/` like the production Caddy: clean URLs, compression, cache and the 404 page.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { createGzip } from 'node:zlib';

const PORT = Number(process.env.PORT ?? 3103);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};
const isFile = (path) => existsSync(path) && statSync(path).isFile();

createServer((request, response) => {
  const path = normalize(
    decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname),
  );
  const base = join('out', path);
  const file = [base, `${base}.html`, join(base, 'index.html')].find(isFile);
  const target = file ?? join('out', '404.html');
  const type = TYPES[extname(target)] ?? 'application/octet-stream';
  const compress =
    /^text|xml/.test(type) && /gzip/.test(String(request.headers['accept-encoding'] ?? ''));
  response.writeHead(file ? 200 : 404, {
    'content-type': type,
    'cache-control': path.includes('static')
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=0, must-revalidate',
    ...(compress && { 'content-encoding': 'gzip' }),
  });
  const stream = createReadStream(target);
  (compress ? stream.pipe(createGzip()) : stream).pipe(response);
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
