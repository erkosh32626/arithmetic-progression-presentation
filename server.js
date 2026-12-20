const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};

const DOCX_FILENAME = 'Арифметическая_прогрессия_Сессия_Речь_и_Конспект.docx';
const OFFLINE_HTML_FILENAME = 'Презентация_Арифметическая_прогрессия.html';

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(parsedUrl.pathname);

  if (pathname === '/download/guide.docx') {
    const docxPath = path.join(__dirname, DOCX_FILENAME);
    if (!fs.existsSync(docxPath)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Файл конспекта ещё формируется.');
      return;
    }
    const stat = fs.statSync(docxPath);
    res.writeHead(200, {
      'Content-Type': MIME_TYPES['.docx'],
      'Content-Length': stat.size,
      'Content-Disposition': `attachment; filename="Arifmeticheskaya_progressiya_Sessiya.docx"; filename*=UTF-8''${encodeURIComponent(DOCX_FILENAME)}`
    });
    fs.createReadStream(docxPath).pipe(res);
    return;
  }

  if (pathname === '/download/presentation.html') {
    const offlinePath = path.join(__dirname, OFFLINE_HTML_FILENAME);
    const targetPath = fs.existsSync(offlinePath) ? offlinePath : path.join(__dirname, 'index.html');
    const stat = fs.statSync(targetPath);
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': stat.size,
      'Content-Disposition': `attachment; filename="Prezentaciya_Arifmeticheskaya_progressiya.html"; filename*=UTF-8''${encodeURIComponent(OFFLINE_HTML_FILENAME)}`
    });
    fs.createReadStream(targetPath).pipe(res);
    return;
  }

  let safeRel = pathname === '/' ? '/index.html' : pathname;
  const resolvedPath = path.normalize(path.join(__dirname, safeRel));
  if (!resolvedPath.startsWith(__dirname)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Доступ запрещён');
    return;
  }

  fs.stat(resolvedPath, (err, stat) => {
    if (err || !stat.isFile()) {
      const indexFallback = path.join(__dirname, 'index.html');
      fs.readFile(indexFallback, (readErr, data) => {
        if (readErr) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Страница не найдена');
          return;
        }
        res.writeHead(200, { 'Content-Type': MIME_TYPES['.html'] });
        res.end(data);
      });
      return;
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(resolvedPath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Presentation server running at http://localhost:${PORT}`);
});
