/* Puts the page of the desktop app together: page/page.js from src, the player, the plugin's panel and all mascots, the
   style, and the icons. What comes out isn't kept in the repository. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { build } from 'esbuild';
import { ids, plugins } from '../tools/mascots.mjs';

const at = p => fileURLToPath(new URL(p, import.meta.url));
await build({
  entryPoints: [at('src/page.js')],
  outfile: at('page/page.js'),
  bundle: true,
  format: 'iife',
  target: 'chrome140',
  charset: 'utf8',
  minify: true,
  loader: { '.css': 'text', '.woff2': 'dataurl' },
  define: { 'process.env.NODE_ENV': '"production"' },
  nodePaths: [at('node_modules')],
  plugins,
  logLevel: 'warning',
});
/* an .ico is a list of pictures, and Windows takes them as PNG */
const svg = readFileSync(at('../plugin/icon.svg')),
  png = n => Buffer.from(new Resvg(svg, { fitTo: { mode: 'width', value: n } }).render().asPng());
/* A Mac wants its icons on a tile with round corners, of this size on a square of 1024. And the one in the menu bar is only a
   shape, which it colours itself, dark or light: two dots for each of the logo's on a screen that isn't fine */
const drawn = (w, box, inside) =>
    Buffer.from(
      new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${inside}</svg>`, {
        fitTo: { mode: 'width', value: w },
      })
        .render()
        .asPng(),
    ),
  logo = String(svg).replace(/^.*?>/s, '').replace('</svg>', ''),
  tile = drawn(
    1024,
    '0 0 1024 1024',
    `<rect x="100" y="100" width="824" height="824" rx="185" fill="#fdf6e3"/><g transform="translate(182 160) scale(55)" shape-rendering="crispEdges">${logo}</g>`,
  ),
  bar = n =>
    drawn(
      22 * n,
      '0.5 1.5 11 9',
      '<path shape-rendering="crispEdges" fill-rule="evenodd" d="M3 2h6v1h1v1h1v5h-1v1H2V9H1V4h1V3h1zM3 4v3h1V5h1V4zM7 4v3h1V5h1V4z"/>',
    );
const ico = sizes => {
  const pics = sizes.map(png),
    head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(sizes.length, 4);
  let from = head.length;
  sizes.forEach((n, i) => {
    const o = 6 + 16 * i;
    head[o] = head[o + 1] = n % 256;
    head.writeUInt16LE(1, o + 4);
    head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(pics[i].length, o + 8);
    head.writeUInt32LE(from, o + 12);
    from += pics[i].length;
  });
  return Buffer.concat([head, ...pics]);
};
mkdirSync(at('icons/linux'), { recursive: true });
writeFileSync(at('icons/app.ico'), ico([16, 24, 32, 48, 64, 256]));
writeFileSync(at('icons/tray.ico'), ico([16, 20, 24, 32, 48]));
for (const n of [16, 32, 48, 64, 128, 256, 512]) writeFileSync(at(`icons/linux/${n}x${n}.png`), png(n));
writeFileSync(at('icons/app.png'), png(256));
writeFileSync(at('icons/tray.png'), png(32));
writeFileSync(at('icons/mac.png'), tile);
writeFileSync(at('icons/trayTemplate.png'), bar(1));
writeFileSync(at('icons/trayTemplate@2x.png'), bar(2));
console.log(`desktop/page/page.js: ${ids.join(', ')}`);
