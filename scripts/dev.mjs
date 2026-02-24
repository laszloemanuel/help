import http from 'node:http';
const port = process.env.PORT || 3000;
http.createServer((_, res) => {
  res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
  res.end('Dev placeholder. Install dependencies and run `npx next dev` for full app.');
}).listen(port, () => console.log(`Placeholder dev server on http://localhost:${port}`));
