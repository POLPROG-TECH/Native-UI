import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const LOCALHOST = '127.0.0.1';
const DEFAULT_TYPE = 'application/octet-stream';
const CONTENT_TYPES = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
};

/** `normalize` on an absolute path keeps `..` inside the root. */
function fileFor(root, url) {
  const { pathname } = new URL(url, `http://${LOCALHOST}`);
  const path = normalize(decodeURIComponent(pathname));

  return join(root, path.endsWith('/') ? `${path}index.html` : path);
}

export async function startStaticServer(root) {
  const server = createServer(async (request, response) => {
    const file = fileFor(root, request.url ?? '/');

    try {
      const body = await readFile(file);

      response.writeHead(200, { 'content-type': CONTENT_TYPES[extname(file)] ?? DEFAULT_TYPE });
      response.end(body);
    } catch {
      response.writeHead(404);
      response.end();
    }
  });

  await new Promise((resolve) => {
    server.listen(0, LOCALHOST, resolve);
  });

  return {
    url: `http://${LOCALHOST}:${server.address().port}`,
    close: () =>
      new Promise((resolve) => {
        server.close(resolve);
        server.closeAllConnections();
      }),
  };
}
