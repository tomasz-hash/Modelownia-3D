import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const options = {
  write: false,
  bundle: true,
  minify: true,
  target: ['chrome105', 'firefox115', 'safari17'],
  external: ['node:module'],
  legalComments: 'eof',
};

const [appBundle, workerBundle] = await Promise.all([
  build({ ...options, entryPoints: ['src/app.js'], format: 'esm' }),
  build({ ...options, entryPoints: ['src/worker.js'], format: 'iife', define: { 'import.meta.url': 'self.location.href' } }),
]);
const app = appBundle.outputFiles[0].text;
const worker = workerBundle.outputFiles[0].text;
const [html, css, svg, wasm] = await Promise.all([
  readFile('web/index.html', 'utf8'),
  readFile('web/app.css', 'utf8'),
  readFile('web/mark.svg'),
  readFile('node_modules/manifold-3d/manifold.wasm'),
]);
const encoded = data => Buffer.from(data).toString('base64');
const mark = 'data:image/svg+xml;base64,' + encoded(svg);
const packages = ['three', 'three-mesh-bvh', 'fflate', 'lucide', 'manifold-3d', 'cdt2d', 'binary-search-bounds',
  'robust-in-sphere', 'robust-orientation', 'robust-scale', 'robust-subtract', 'robust-sum', 'two-product', 'two-sum'];
const licenses = await Promise.all(packages.map(async name =>
  name + '\n' + await readFile('node_modules/' + name + '/LICENSE', 'utf8'),
));
const payload = [
  '<script id="embedded-worker" type="application/octet-stream">' + encoded(worker) + '</script>',
  '<script id="embedded-wasm" type="application/octet-stream">' + encoded(wasm) + '</script>',
  '<script type="module">' + app.replace(/<\/script/gi, '<\\/script') + '</script>',
].join('\n');
const output = html.replaceAll('./mark.svg', mark)
  .replace('<link rel="stylesheet" href="./app.css">', '<style>\n' + css + '\n</style>')
  .replace('<script type="module" src="./app.js"></script>', () => payload)
  .replace('</html>', '</html>\n<!--\n' + licenses.join('\n\n').replaceAll('-->', '-- >') + '\n-->\n');
await mkdir('dist', { recursive: true });
await writeFile('dist/index.html', output);
