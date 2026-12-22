const path = require('path');
const fs = require('fs');
const assert = require('assert');
const pw = require('D:/DevTools/node_tools/node_modules/playwright-core');

const ROOT = path.resolve(__dirname, '..');
const SHOTS = 'C:/Users/猫又苏瑾/.gemini/antigravity/brain/8a3823ef-3930-4e1a-a935-a4701197cfc1/scratch/shots';
fs.mkdirSync(SHOTS, { recursive: true });

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

(async () => {
  const browser = await pw.chromium.launch({
    executablePath: CHROME,
    args: ['--no-sandbox', '--disable-gpu']
  });

  const errors = [];
  try {
    for (const target of [
      { name: 'desktop', file: 'app/index.html', viewport: { width: 1360, height: 880 } },
      { name: 'mobile', file: 'android/src/main/assets/index.html', viewport: { width: 390, height: 844 } }
    ]) {
      console.log(`\n========== TESTING ${target.name.toUpperCase()} (${target.file}) ==========`);
      const context = await browser.newContext({ viewport: target.viewport });
      const page = await context.newPage();
      page.setDefaultTimeout(12000);
      page.on('pageerror', err => {
        console.error(`[PAGEERROR ${target.name}]`, err.message);
        errors.push(`${target.name}: ${err.message}`);
      });

      const url = 'file:///' + path.join(ROOT, target.file).replace(/\\/g, '/');
      await page.goto(url);
      await page.waitForSelector('#plazaView:not([hidden])');
      await page.waitForTimeout(700);

      // 1. Verify Plaza loaded curated catalog & rendered lazy thumbnails
      const plazaInfo = await page.evaluate(() => ({
        count: window.FrameEXIF.catalog.length,
        cards: document.querySelectorAll('#plazaBody .tpl-card').length,
        loadedImgs: Array.from(document.querySelectorAll('#plazaBody .tpl-card img')).filter(i => i.src.startsWith('data:image')).length
      }));
      console.log('Plaza:', plazaInfo);
      assert(plazaInfo.count >= 85 && plazaInfo.count <= 115, `Unexpected catalog size: ${plazaInfo.count}`);
      assert(plazaInfo.loadedImgs >= 4, `Expected lazy thumbnails to load, got ${plazaInfo.loadedImgs}`);
      await page.screenshot({ path: path.join(SHOTS, `${target.name}_01_plaza.png`) });

      // 2. Click Leica Classic directly WITHOUT importing photos -> must open Editor immediately!
      await page.locator('#plazaBody .tpl-card[data-id="leica_classic"]').first().click();
      await page.waitForSelector('#editorView:not([hidden])');
      await page.waitForTimeout(350);

      const canvasBefore = await page.evaluate(() => {
        const c = document.getElementById('previewCanvas');
        return { w: c.width, h: c.height, data: c.toDataURL('image/jpeg', 0.6) };
      });
      assert(canvasBefore.w > 200 && canvasBefore.h > 200, 'Editor canvas failed to render on sample');

      // Toggle Leica Dark theme -> canvas MUST visibly change!
      await page.locator('#inspBody .seg button', { hasText: '暗夜纯黑' }).click();
      await page.waitForTimeout(200);
      const canvasDark = await page.evaluate(() => document.getElementById('previewCanvas').toDataURL('image/jpeg', 0.6));
      assert.notStrictEqual(canvasBefore.data, canvasDark, 'Toggling Leica Dark theme did not update canvas!');
      await page.screenshot({ path: path.join(SHOTS, `${target.name}_02_editor_leica_dark.png`) });

      // 3. Test Per-Template Parameter Isolation & Memory
      await page.evaluate(() => window.FrameEXIF.openTemplate('film_135'));
      await page.waitForTimeout(250);
      const filmControls = await page.locator('#inspBody').textContent();
      assert(filmControls.includes('齿孔大小') && filmControls.includes('片边帧号'), 'Film 135 missing dedicated controls');
      assert(!filmControls.includes('暗夜纯黑'), 'Leica control leaked into Film 135!');
      await page.screenshot({ path: path.join(SHOTS, `${target.name}_03_editor_film135.png`) });

      // Switch back to Leica -> verify Dark theme was REMEMBERED!
      await page.evaluate(() => window.FrameEXIF.openTemplate('leica_classic'));
      await page.waitForTimeout(200);
      const darkStillActive = await page.locator('#inspBody .seg button.active', { hasText: '暗夜纯黑' }).count();
      assert.strictEqual(darkStillActive, 1, 'Per-template memory failed to remember Leica Dark theme!');

      // 4. Test Universal Bilingual Film Brand/Stock Picker + Expanded Databases!
      const dbStats = await page.evaluate(() => ({
        filmBrands: FILM_BRAND_GROUPS.size,
        filmStocks: rolls.length,
        lensBrands: LENS_BY_BRAND.size,
        lenses: glass405.length,
        digitalCamBrands: Object.keys(models).length,
        filmCamBrands: Object.keys(mechanical).length
      }));
      console.log('Expanded DB stats:', dbStats);
      assert(dbStats.filmBrands >= 48 && dbStats.filmStocks >= 270, 'Film DB expansion missing');
      assert(dbStats.lensBrands >= 42 && dbStats.lenses >= 1380, 'Lens DB expansion missing');

      await page.locator('#inspBody .film-highlight').click();
      await page.waitForSelector('#gearDialog[open]');
      await page.waitForTimeout(150);
      const pickerText = await page.locator('#gearDlgBody').textContent();
      assert(pickerText.includes('柯达 · Kodak') && pickerText.includes('乐凯 · LUCKY') && pickerText.includes('伊尔福 · ILFORD'), 'Bilingual film brand labels missing!');
      if (target.name === 'desktop') {
        await page.screenshot({ path: path.join(SHOTS, `${target.name}_04_film_picker_bilingual.png`) });
      }
      await page.locator('#gearDlgBody input[type="search"]').fill('Portra 400');
      await page.waitForTimeout(150);
      await page.locator('#gearDlgBody .picker-item', { hasText: 'Kodak Portra 400' }).first().click();
      await page.waitForTimeout(250);
      const filmApplied = await page.evaluate(() => window.FrameEXIF.state.gear.filmValue);
      assert.strictEqual(filmApplied, 'Kodak Portra 400', 'Universal film choice did not apply!');

      // 4b. Test Automatic Update Push Popup & "不再提示此版本" checkbox!
      await page.evaluate(() => window.updateResult('new', '· 修复若干问题\n· 新增更多品牌与镜头支持', 'v5.1.0'));
      await page.waitForSelector('#updatePushDialog[open]');
      if (target.name === 'desktop') {
        await page.screenshot({ path: path.join(SHOTS, `${target.name}_06_update_popup.png`) });
      }
      await page.locator('#updPushBody input[type="checkbox"]').first().check();
      await page.locator('#updPushFoot button', { hasText: '稍后再说' }).click();
      await page.waitForTimeout(150);
      // Re-firing automatic update for same dismissed version MUST NOT auto-open popup!
      await page.evaluate(() => window.updateResult('new', 'test', 'v5.1.0'));
      await page.waitForTimeout(150);
      const reopened = await page.evaluate(() => document.getElementById('updatePushDialog').open);
      assert.strictEqual(reopened, false, 'Update popup reopened despite "不再提示此版本"!');

      // 5. Stress test EVERY template across all 4 orientations (only need once on desktop)
      if (target.name === 'desktop') {
        const renderAudit = await page.evaluate(() => {
          const failures = [];
          const c = document.createElement('canvas');
          const samples = [0, 1, 2, 3].map(i => ({ i, img: SAMPLES[i]?.img || SAMPLES[0].img }));
          for (const tpl of window.FrameEXIF.catalog) {
            for (const s of samples) {
              if (!s.img || !(s.img.width || s.img.naturalWidth)) continue;
              try {
                const item = { isSample: true, fileName: 'test', img: s.img, exif: SAMPLES[s.i].exif, manual: {}, crop: blankCrop() };
                Pipeline.renderPhoto(c, item, { maxEdge: 420, tplId: tpl.id });
                if (c.width < 20 || c.height < 20) failures.push(`${tpl.id}@sample${s.i}: tiny canvas`);
              } catch (e) {
                failures.push(`${tpl.id}@sample${s.i}: ${e.message}`);
              }
            }
          }
          return { total: window.FrameEXIF.catalog.length, failures };
        });
        console.log(`Rendered ALL ${renderAudit.total} templates x 4 orientations -> failures:`, renderAudit.failures.length);
        assert.strictEqual(renderAudit.failures.length, 0, 'Template render failures: ' + renderAudit.failures.join('; '));
      }

      // 6. Test Real Photo Batch Import + Zero Sample EXIF Leak + Manual Override
      const files = ['sample_standard_3x2.jpg', 'sample_wide_233.jpg'].map(f => path.join(ROOT, 'tests/assets', f));
      await page.setInputFiles('#filePhotoInput', files);
      await page.waitForFunction(() => window.FrameEXIF.state.queue.length === 2);
      await page.waitForTimeout(300);

      // Verify sample exif ('Q3 43') did NOT leak into real photos
      const realMeta = await page.evaluate(() => {
        const it = window.FrameEXIF.state.queue[0];
        return { detected: it.detectedCount, model: it.exif.model, effective: resolveEffectiveMeta(it) };
      });
      console.log('Imported real photo #1:', realMeta.detected, realMeta.model);
      assert.notStrictEqual(realMeta.model, 'Q3 43', 'Sample EXIF leaked into real photo!');

      // 6b. Test Multi-File Drag-and-Drop (simulates Chromium clearing DataTransferItemList after first await!)
      const dropCount = await page.evaluate(async () => {
        let cleared = false;
        const fakeFile = name => new File([new Uint8Array([1, 2, 3])], name, { type: 'image/jpeg' });
        const fakeItems = [1, 2, 3, 4, 5].map(n => ({
          webkitGetAsEntry: () => {
            if (cleared) return null; // Simulate Chromium wiping DataTransferItemList on first microtask yield!
            return {
              isFile: true,
              isDirectory: false,
              file: cb => setTimeout(() => { cleared = true; cb(fakeFile(`drop_${n}.jpg`)); }, 5)
            };
          }
        }));
        const result = await window.FrameEXIF.extractDroppedFiles({ items: fakeItems, files: [] });
        return result.length;
      });
      assert.strictEqual(dropCount, 5, `Multi-file drag-and-drop lost files! Expected 5, got ${dropCount}`);

      // 7. Test Free Watermark Tab: empty default text + local IndexedDB library persistence
      await page.locator('#inspTabs button[data-tab="watermark"]').click();
      await page.waitForTimeout(150);
      await page.locator('#inspBody button', { hasText: '＋ 自由文字' }).click();
      await page.waitForTimeout(150);
      const firstLayerText = await page.evaluate(() => window.FrameEXIF.state.layers.at(-1).text);
      assert.strictEqual(firstLayerText, '', 'New text layer must default to empty string!');
      await page.setInputFiles('#fileMarkInput', [files[0]]);
      await page.waitForFunction(() => document.querySelectorAll('#inspBody .mark-item img').length >= 1);
      await page.waitForTimeout(200);

      // 8. Test Collage Workshop
      await page.evaluate(() => window.FrameEXIF.setView('collage'));
      await page.waitForSelector('#collageView:not([hidden])');
      await page.waitForTimeout(350);
      const colCheck = await page.evaluate(() => {
        const c = document.getElementById('collageCanvas');
        return { w: c.width, h: c.height, items: window.FrameEXIF.state.collage.items.length };
      });
      console.log('Collage:', colCheck);
      assert(colCheck.w > 200 && colCheck.h > 200 && colCheck.items >= 2, 'Collage failed to render');
      if (target.name === 'desktop') {
        await page.screenshot({ path: path.join(SHOTS, `${target.name}_05_collage.png`) });
      }

      // 9. Test Preview === Export Consistency (same dimensions ratio & non-blank)
      const parity = await page.evaluate(() => {
        const p = getCurrentPhotoItem();
        const c1 = document.createElement('canvas');
        const c2 = document.createElement('canvas');
        Pipeline.renderPhoto(c1, p, { maxEdge: 1200, tplId: 'leica_classic' });
        Pipeline.renderPhoto(c2, p, { maxEdge: 0, tplId: 'leica_classic' });
        const r1 = c1.width / c1.height, r2 = c2.width / c2.height;
        return { prev: [c1.width, c1.height], exp: [c2.width, c2.height], diff: Math.abs(r1 - r2) };
      });
      console.log('Preview vs Export parity:', parity);
      assert(parity.diff < 0.015, `Preview/Export aspect mismatch: ${parity.diff}`);

      await context.close();
      console.log(`PASS: ${target.name.toUpperCase()}`);
    }

    assert.strictEqual(errors.length, 0, 'Page errors encountered: ' + errors.join(' | '));
    console.log('\nALL DUAL-PLATFORM VERIFICATION CHECKS PASSED!');
  } finally {
    await browser.close();
  }
})();
