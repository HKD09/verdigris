// Packs src/index.html (which loads three.js from a CDN) into one self-contained file that runs offline.
// Writes it twice: Verdigris.html (to double-click) and index.html (what the web link opens).
// Usage: node build.mjs <folder that has node_modules with three@0.170.0 and esbuild>
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), dep = path.resolve(process.argv[2] || '.');
const esbuild = createRequire(path.join(dep, 'x.js'))('esbuild');
const html = fs.readFileSync(path.join(here, 'src', 'index.html'), 'utf8');
const m = html.match(/<script type="module">([\s\S]*?)<\/script>/); if (!m) throw new Error('module script not found');
const entry = path.join(dep, '_entry.js'); fs.writeFileSync(entry, m[1]);
const out = await esbuild.build({ entryPoints: [entry], bundle: true, format: 'esm', minify: true, write: false, legalComments: 'none', target: 'es2022',
  alias: { 'three/addons': path.join(dep, 'node_modules/three/examples/jsm'), three: path.join(dep, 'node_modules/three/build/three.module.js') } });
const js = out.outputFiles[0].text; if (/<\/script/i.test(js)) throw new Error('bundle contains a closing script tag');
const packed = html.replace(/<script type="importmap">[\s\S]*?<\/script>\n?/, '').replace(m[0], () => '<script type="module">\n' + js + '</script>');
for (const f of ['Verdigris.html', 'index.html']) fs.writeFileSync(path.join(here, f), packed); fs.unlinkSync(entry);
console.log('Verdigris.html', (packed.length / 1024).toFixed(0) + ' KB');
