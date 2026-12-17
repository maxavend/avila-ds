import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir, access } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
const root = new URL('../storybook-static/', import.meta.url);
const manager = await readFile(new URL('index.html', root), 'utf8');
assert(manager.includes('<title>Avila DS</title>'), 'Manager HTML must identify Avila DS');
assert(manager.includes('avila-favicon.svg'), 'Manager HTML must link the Avila favicon');
assert(manager.includes('avila-title.js'), 'Manager HTML must preserve the branded title at runtime');
await access(new URL('avila-favicon.svg', root));
await access(new URL('avila-title.js', root));
const headers = await readFile(new URL('_headers', root), 'utf8');
const csp = headers.match(/^  Content-Security-Policy: (.+)$/m)?.[1];
assert(csp, 'Missing CSP');
assert(!/script-src[^;]*'unsafe-(?:eval|inline)'/.test(csp), 'Script CSP must reject eval and unsigned inline scripts');
for (const required of ["object-src 'none'", "base-uri 'self'", "frame-ancestors 'self'"]) assert(csp.includes(required), required);
for (const line of headers.split('\n')) assert(line.length < 2000, 'Cloudflare header line limit');
for (const file of ['index.html', 'iframe.html']) {
  const html = await readFile(new URL(file, root), 'utf8');
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!/\bsrc\s*=/.test(attrs) && body.trim()) assert(csp.includes(`'sha256-${createHash('sha256').update(body).digest('base64')}'`), `Unapproved inline script in ${file}`);
  }
  assert(!html.includes('fonts.googleapis.com'), 'External font stylesheet on critical path');
}
assert(headers.includes('max-age=31536000, immutable'), 'Versioned assets must be immutable');
assert(headers.includes('Strict-Transport-Security: max-age=31536000'), 'Missing HSTS');
const fonts = await readdir(new URL('fonts/', root));
assert(!fonts.some(name=>name.endsWith('.ttf')), 'Uncompressed TTF in deployment');
for (const sheet of ['poppins.css','nunito.css']) {
  const css=await readFile(new URL(`fonts/${sheet}`,root),'utf8');
  for(const [,font] of css.matchAll(/url\('\.\/([^']+)'\)/g)) await access(new URL(`fonts/${font}`,root));
}
const iframe=await readFile(new URL('iframe.html',root),'utf8');
let preloadBytes=0,count=0;
for(const [,file] of iframe.matchAll(/<link rel="modulepreload"[^>]*href="\.\/([^"]+)"/g)) {
  preloadBytes += gzipSync(await readFile(new URL(file,root))).length;count++;
}
// Regression budget for the iframe bootstrap; docs remain available on demand.
assert(preloadBytes < 400*1024, `Iframe startup exceeded 400 KiB gzip: ${preloadBytes}`);
console.log(`Deployment checks OK: CSP bootstrap hashes, local WOFF2, headers, ${count} preloads / ${Math.round(preloadBytes/1024)} KiB gzip.`);
