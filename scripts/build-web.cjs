#!/usr/bin/env node
/**
 * FrameEXIF Pro 5.0 Dual-Platform Web Bundler
 * Compiles modular src/ into:
 *   1. app/index.html + app/editor.js (Windows Electron, strict script-src 'self' CSP)
 *   2. android/src/main/assets/index.html (Android WebView self-contained single file)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const JS_ORDER = [
  'src/data/equipment.js',
  'src/data/equipment_extra.js',
  'src/data/naiwa_sprites.js',
  'src/core/exif.js',
  'src/core/badges.js',
  'src/core/seasons.js',
  'src/core/catalog.js',
  'src/core/state.js',
  'src/render/core22.js',
  'src/render/naiwa16.js',
  'src/render/xmas16.js',
  'src/render/holidays.js',
  'src/render/holidays_extra.js',
  'src/render/fineart.js',
  'src/render/legacy_raw.js',
  'src/render/pipeline.js',
  'src/ui/gear_picker.js',
  'src/ui/watermark_ui.js',
  'src/ui/collage_ui.js',
  'src/ui/export_ui.js',
  'src/ui/app.js'
];

const shell = fs.readFileSync(path.join(ROOT, 'src/ui/shell.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'src/ui/styles.css'), 'utf8');
const bundleJs = JS_ORDER.map(rel => {
  const full = path.join(ROOT, rel);
  return `\n/* ==================== ${rel} ==================== */\n` + fs.readFileSync(full, 'utf8');
}).join('\n');

// 1. Windows Electron output (app/index.html + app/editor.js)
const winCsp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' data: blob:; style-src 'unsafe-inline'; script-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'">`;
const winHtml = shell
  .replace('<!--CSP_PLACEHOLDER-->', winCsp)
  .replace('<!--STYLE_PLACEHOLDER-->', `<style>\n${css}\n</style>`)
  .replace('<!--SCRIPT_PLACEHOLDER-->', `<script src="editor.js"></script>`);

fs.writeFileSync(path.join(ROOT, 'app/index.html'), winHtml, 'utf8');
fs.writeFileSync(path.join(ROOT, 'app/editor.js'), bundleJs, 'utf8');

// 2. Android WebView single-file output (android/src/main/assets/index.html)
const safeInlineJs = bundleJs.replace(/<\/script>/gi, '<\\/script>');
const androidHtml = shell
  .replace('<!--CSP_PLACEHOLDER-->', '')
  .replace('<title>影框 EXIF Pro 5.1</title>', '<title>影框 EXIF Pro 5.1 · Android</title>')
  .replace('<!--STYLE_PLACEHOLDER-->', `<style>\n${css}\n</style>`)
  .replace('<!--SCRIPT_PLACEHOLDER-->', `<script>\n${safeInlineJs}\n</script>`);

fs.writeFileSync(path.join(ROOT, 'android/src/main/assets/index.html'), androidHtml, 'utf8');

console.log('Bundled FrameEXIF Pro 5.1 successfully:');
console.log('  app/index.html :', fs.statSync(path.join(ROOT, 'app/index.html')).size, 'bytes');
console.log('  app/editor.js  :', fs.statSync(path.join(ROOT, 'app/editor.js')).size, 'bytes');
console.log('  android index  :', fs.statSync(path.join(ROOT, 'android/src/main/assets/index.html')).size, 'bytes');
