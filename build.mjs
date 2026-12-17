#!/usr/bin/env node
// Build one self-contained Wrapped page from a project folder:
//   brand.json, style.json, slides/*.json  ->  index.html
// Usage: node build.mjs <project-dir> [--out <file>]
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const dir = resolve(args.find(a => !a.startsWith('--')) ?? '.');
const outArg = args.indexOf('--out');
const out = outArg >= 0 ? resolve(args[outArg + 1]) : join(dir, 'index.html');

const fail = msg => { console.error(`wrapped: ${msg}`); process.exit(1); };
const readJson = file => {
  if (!existsSync(file)) fail(`missing ${file}`);
  try { return JSON.parse(readFileSync(file, 'utf8')); } catch (e) { fail(`${file} is not valid JSON: ${e.message}`); }
};

const brand = readJson(join(dir, 'brand.json'));
const style = existsSync(join(dir, 'style.json')) ? readJson(join(dir, 'style.json')) : {};

// Every colour key is required, so no slide falls back to the template's grey defaults.
const COLOR_KEYS = ['bg', 'ink', 'text', 'primary', 'primaryLight', 'primaryLighter', 'primaryDark', 'primaryDarker', 'accent', 'accentLight', 'accentDark'];
const missing = COLOR_KEYS.filter(k => typeof brand.colors?.[k] !== 'string' || !brand.colors[k].trim());
if (missing.length) fail(`brand.json: "colors" is missing ${missing.map(k => `"${k}"`).join(', ')}`);

// Interface text overrides. Keep in step with the defaults in template.html.
const LABEL_KEYS = ['start', 'next', 'back', 'sound', 'share', 'replay', 'close', 'saveHint', 'shareImage', 'personality'];
const unknown = Object.keys(style.labels ?? {}).filter(k => !LABEL_KEYS.includes(k));
if (unknown.length) fail(`style.json: unknown "labels" key ${unknown.map(k => `"${k}"`).join(', ')}. Use: ${LABEL_KEYS.join(', ')}`);
const slidesDir = join(dir, 'slides');
if (!existsSync(slidesDir)) fail(`missing ${slidesDir}`);
const files = readdirSync(slidesDir).filter(f => f.endsWith('.json')).sort();
if (!files.length) fail(`no slide files in ${slidesDir}`);

// Required fields per slide type. Keep in step with TYPES in template.html.
const REQUIRED = {
  cover: ['title'], statement: ['title'], number: ['value'], roll: ['words'], list: ['title', 'items'], stack: ['items'],
  chemistry: ['title'], persona: ['name'], countdown: ['covers'], covers: ['title', 'items'], end: ['title'],
};
const slides = files.map(f => {
  const s = readJson(join(slidesDir, f));
  if (!REQUIRED[s.type]) fail(`slides/${f}: unknown type "${s.type}". Use one of: ${Object.keys(REQUIRED).join(', ')}`);
  for (const k of REQUIRED[s.type]) if (s[k] === undefined || s[k] === '') fail(`slides/${f}: type "${s.type}" needs "${k}"`);
  if (s.type === 'number' && typeof s.value !== 'number') fail(`slides/${f}: "value" must be a number`);
  return { id: f.replace(/\.json$/, ''), ...s };
});
if (slides[0].type !== 'cover') fail(`slides/${files[0]}: the first slide must be type "cover" (it holds the start button)`);

const escAttr = s => String(s).replace(/[&"<>]/g, c => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' }[c]));

// Fonts: { family, file } is embedded as base64; { family, google } loads from Google Fonts.
let faces = '', links = '';
for (const font of Object.values(brand.fonts ?? {})) {
  if (font.file) {
    const p = resolve(dir, font.file);
    if (!existsSync(p)) fail(`font file not found: ${p}`);
    const fmt = { '.woff2': 'woff2', '.woff': 'woff', '.ttf': 'truetype', '.otf': 'opentype' }[extname(p)] ?? 'woff2';
    faces += `@font-face{font-family:"${font.family}";src:url(data:font/${fmt};base64,${readFileSync(p).toString('base64')}) format("${fmt}");font-weight:${font.weight ?? '100 900'};font-display:swap}\n`;
  } else if (font.google) {
    links += `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${escAttr(font.google.replace(/ /g, '+'))}&display=swap">\n`;
  }
}

const strip = ({ source, sources, notes, ...rest }) => rest; // provenance stays in the JSON files, not the page
const data = JSON.stringify({ brand: strip(brand), style: strip(style), slides: slides.map(strip) }).replace(/</g, '\\u003c');
const title = brand.label || slides[0].title.replace(/\n/g, ' ');
const search = `A story-style year-in-review: ${slides.length} full-screen slides to tap through, with animated numbers, ranked lists, light effects, generated music and a share card.`;

const html = readFileSync(join(here, 'template.html'), 'utf8')
  .replace('__TITLE__', () => escAttr(title))
  .replace('__SEARCH__', () => escAttr(search))
  .replace('/*__FONT_FACES__*/', () => faces)
  .replace('<!--__FONT_LINKS__-->', () => links)
  .replace('__DATA__', () => data);
writeFileSync(out, html);
console.log(out);
