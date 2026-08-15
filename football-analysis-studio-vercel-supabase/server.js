/**
 * Servidor local opcional. Usa a mesma API/Supabase da versão publicada.
 * Para desenvolvimento completo, prefira: npx vercel dev
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const apiData = require('./api/data');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8' };

function serveStatic(request, response) {
  let pathname = decodeURIComponent(new URL(request.url, `http://${request.headers.host}`).pathname);
  if (pathname === '/') pathname = '/index.html';
  const filename = path.resolve(ROOT, `.${pathname}`);
  if (!filename.startsWith(ROOT + path.sep)) return response.writeHead(403).end('Acesso negado');
  fs.readFile(filename, (error, file) => {
    if (error) return response.writeHead(404).end('Arquivo não encontrado');
    response.writeHead(200, { 'Content-Type': MIME[path.extname(filename)] || 'application/octet-stream' });
    response.end(file);
  });
}

function parseBody(request) {
  return new Promise((resolve, reject) => {
    let raw = '';
    request.on('data', chunk => raw += chunk);
    request.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch { reject(new Error('JSON inválido')); } });
    request.on('error', reject);
  });
}

http.createServer(async (request, response) => {
  const pathname = new URL(request.url, `http://${request.headers.host}`).pathname;
  if (pathname === '/api/data') {
    try { if (request.method === 'PUT') request.body = await parseBody(request); return apiData(request, response); }
    catch { return response.writeHead(400, { 'Content-Type': 'application/json' }).end(JSON.stringify({ error: 'JSON inválido' })); }
  }
  serveStatic(request, response);
}).listen(PORT, () => console.log(`Football Analysis Studio disponível em http://localhost:${PORT}`));
