import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const raiz = new URL('../loja/', import.meta.url);
const tipos = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const nome = pathname === '/loja/' ? 'index.html' : pathname.replace('/loja/', '');
  if (!/^[a-z]+\.(html|css|js)$/.test(nome)) return res.writeHead(404).end();
  try {
    const corpo = await readFile(new URL(nome, raiz));
    res.writeHead(200, { 'content-type': `${tipos[extname(nome)]}; charset=utf-8` }).end(corpo);
  } catch { res.writeHead(404).end(); }
}).listen(4180, '127.0.0.1', () => console.log('http://localhost:4180/loja/'));
