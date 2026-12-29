/* Puts the page of the desktop app together: page/page.js, stream.js and frame.js from src, the player, the plugin's panel and all mascots, the
   style, and the icons. What comes out isn't kept in the repository. */
import { copyFileSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { logo } from '../player/logo.js';
import { ids, plugins } from '../tools/mascots.mjs';
import { ico, png } from '../tools/png.mjs';

const at = p => fileURLToPath(new URL(p, import.meta.url));
await build({
  entryPoints: ['page', 'stream', 'frame'].map(n => at(`src/${n}.js`)),
  outdir: at('page'),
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
/* what they hold up over their heads: the emojis everybody can have for a chat (mascots/<id>/emojis) */
rmSync(at('page/emojis'), { recursive: true, force: true });
mkdirSync(at('page/emojis'), { recursive: true });
for (const id of ids)
  for (const f of readdirSync(at(`../mascots/${id}/emojis`)))
    if (f.endsWith('.png')) copyFileSync(at(`../mascots/${id}/emojis/${f}`), at(`page/emojis/${f}`));
/* the logo at every size somebody may ask for, each drawn for itself (player/logo.js). Windows wants 16, 20, 24 or 32 by the clock and
   24 to 64 in the taskbar, whatever the screen is set to, and scales whatever isn't there */
const pictures = l => ico(l.map(logo));
mkdirSync(at('icons/linux'), { recursive: true });
writeFileSync(at('icons/app.ico'), pictures([16, 20, 24, 30, 32, 36, 40, 48, 60, 64, 72, 80, 96, 128, 256]));
writeFileSync(at('icons/tray.ico'), pictures([16, 20, 24, 28, 32, 40, 48, 64]));
for (const n of [16, 22, 24, 32, 48, 64, 128, 256, 512]) writeFileSync(at(`icons/linux/${n}x${n}.png`), png(logo(n)));
writeFileSync(at('icons/app.png'), png(logo(256)));
writeFileSync(at('icons/tray.png'), png(logo(32)));
console.log(`desktop/page/page.js: ${ids.join(', ')}`);
