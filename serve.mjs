import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const files = new Map([
  ['/', ['index.html', 'text/html']],
  ['/index.html', ['index.html', 'text/html']],
  ['/style.css', ['style.css', 'text/css']],
  ['/game.js', ['game.js', 'text/javascript']],
  ['/route.mjs', ['route.mjs', 'text/javascript']],
  ['/rules.mjs', ['rules.mjs', 'text/javascript']]
]);
createServer(async (request, response) => {
  const entry = files.get((request.url || '/').split('?')[0]);
  if (!entry) { response.writeHead(404).end(); return; }
  try {
    const [file, type] = entry;
    const body = await readFile(new URL(file, import.meta.url));
    response.writeHead(200, { 'Content-Type': type + '; charset=utf-8' }).end(body);
  } catch {
    response.writeHead(500).end();
  }
}).listen(4187, '127.0.0.1', () => console.log('http://127.0.0.1:4187/'));
