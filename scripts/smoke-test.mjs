import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";

const root = resolve(process.cwd());
const port = 4173;

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

const serveFile = async (filePath) => {
  const content = await readFile(filePath);
  return content;
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://127.0.0.1:${port}`);
    const pathname = url.pathname === "/" ? "/index.html" : url.pathname;
    const filePath = join(root, pathname);
    const body = await serveFile(filePath);
    const type = mimeTypes[extname(filePath)] ?? "application/octet-stream";

    res.writeHead(200, { "content-type": type });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});

await new Promise((resolveServer) => {
  server.listen(port, "127.0.0.1", resolveServer);
});

try {
  const [htmlRes, cssRes, jsRes] = await Promise.all([
    fetch(`http://127.0.0.1:${port}/`),
    fetch(`http://127.0.0.1:${port}/styles.css`),
    fetch(`http://127.0.0.1:${port}/main.js`),
  ]);

  assert.equal(htmlRes.status, 200, "index.html should return 200");
  assert.equal(cssRes.status, 200, "styles.css should return 200");
  assert.equal(jsRes.status, 200, "main.js should return 200");

  const [html, css, js] = await Promise.all([
    htmlRes.text(),
    cssRes.text(),
    jsRes.text(),
  ]);

  assert.match(html, /Collective Shelf/i, "HTML should contain site title");
  assert.match(html, /id="product-grid"/, "HTML should expose product grid");
  assert.match(css, /\.product-grid\b/, "CSS should define product grid");
  assert.match(js, /const products = \[/, "JS should define product dataset");

  console.log("Smoke test passed.");
} finally {
  server.close();
}
