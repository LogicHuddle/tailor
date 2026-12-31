import { build } from 'esbuild';
await build({ entryPoints: [new URL('page.js', import.meta.url).pathname], outfile: new URL('../assets/scene.js', import.meta.url).pathname, bundle: true, minify: true, format: 'iife', target: 'es2021', loader: { '.bin': 'binary', '.webp': 'dataurl' }, legalComments: 'none', logLevel: 'info' });
