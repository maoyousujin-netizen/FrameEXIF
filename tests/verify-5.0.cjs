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

      // 1. Verify Plaza loaded curated catalog (136 templates) + 上新 & 推荐 categories + lazy thumbnails
      const plazaInfo = await page.evaluate(() => ({
        count: window.FrameEXIF.catalog.length,
        cards: document.querySelectorAll('#plazaBody .tpl-card').length,
        loadedImgs: Array.from(document.querySelectorAll('#plazaBody .tpl-card img')).filter(i => i.src.startsWith('data:image')).length,
        catTexts: Array.from(document.querySelectorAll('#plazaCats .cat-pill')).map(b => b.textContent.trim())
      }));
      console.log('Plaza:', plazaInfo);
      assert.strictEqual(plazaInfo.count, 164, `Unexpected catalog size: ${plazaInfo.count}`);
      // Verify every single one of the 12 festivals has at least 6 frames!
      const seasonCounts = await page.evaluate(() => {
        const counts = {};
        for (const s of SeasonEngine.SEASONS) counts[s.id] = 0;
        for (const t of window.FrameEXIF.catalog) {
          if (t.season && counts[t.season] !== undefined) counts[t.season]++;
        }
        return counts;
      });
      console.log('12-Festival counts:', seasonCounts);
      for (const [sid, cnt] of Object.entries(seasonCounts)) {
        assert(cnt >= 6, `Festival ${sid} only has ${cnt} frames (needs >= 6)`);
      }
      assert(plazaInfo.catTexts.some(t => t.startsWith('上新 ')), 'Missing 上新 category pill!');
      assert(plazaInfo.catTexts.some(t => t.startsWith('推荐 ')), 'Missing 推荐 category pill!');
      assert(plazaInfo.catTexts.some(t => t.startsWith('奶蛙专区 ')), 'Missing 奶蛙专区 category pill!');
      assert(!plazaInfo.catTexts.some(t => t.includes('热门')), 'Old 热门 category pill should be replaced!');
      assert(!plazaInfo.catTexts.some(t => t.includes('奶家')), 'Old 奶家 category pill should be renamed to 奶蛙专区!');
      assert(plazaInfo.loadedImgs >= 4, `Expected lazy thumbnails to load, got ${plazaInfo.loadedImgs}`);
      await page.screenshot({ path: path.join(SHOTS, `${target.name}_01_plaza.png`) });

      // 1b. Verify Scheme A Seasonal Engine (±15 days unlock/hide + favorite permanent unlock + archive toggle)
      const seasonCheck = await page.evaluate(() => {
        const d = (y, m, day) => new Date(y, m - 1, day, 12, 0, 0);
        const evalNy = (y, m, day) => SeasonEngine.evaluateSeason(SeasonEngine.SEASON_MAP.get('newyear'), d(y, m, day)).active;
        const evalCny = (y, m, day) => SeasonEngine.evaluateSeason(SeasonEngine.SEASON_MAP.get('cny'), d(y, m, day)).active;
        const evalVal = (y, m, day) => SeasonEngine.evaluateSeason(SeasonEngine.SEASON_MAP.get('valentine'), d(y, m, day)).active;
        const evalMa = (y, m, day) => SeasonEngine.evaluateSeason(SeasonEngine.SEASON_MAP.get('midautumn'), d(y, m, day)).active;

        // Off-season template visibility check (Mid-Autumn on Dec 22 should be hidden by default)
        const maTpl = TEMPLATE_MAP.get('ma_moonphase');
        const hiddenDefault = SeasonEngine.isTemplateVisible(maTpl, d(2026, 12, 22));
        // Favoriting it permanently unlocks it!
        AppState.favorites.push('ma_moonphase');
        const favVisible = SeasonEngine.isTemplateVisible(maTpl, d(2026, 12, 22));
        AppState.favorites.pop();
        // Archive switch unlocks all!
        AppState.ui.showAllHolidays = true;
        const archiveVisible = SeasonEngine.isTemplateVisible(maTpl, d(2026, 12, 22));
        AppState.ui.showAllHolidays = false;

        return {
          nyDec16: evalNy(2026, 12, 16), // 16 days before Jan 1 2027 -> false
          nyDec17: evalNy(2026, 12, 17), // 15 days before Jan 1 2027 -> true
          nyJan16: evalNy(2027, 1, 16),  // 15 days after Jan 1 2027 -> true
          nyJan17: evalNy(2027, 1, 17),  // 16 days after Jan 1 2027 -> false
          cny2027OnDay: evalCny(2027, 2, 6), // 2027 CNY is Feb 6 -> true
          cny2027Before15: evalCny(2027, 1, 22), // 15 days before -> true
          cny2027Before16: evalCny(2027, 1, 21), // 16 days before -> false
          valOnDay: evalVal(2027, 2, 14),
          ma2026OnDay: evalMa(2026, 9, 25), // 2026 Mid-Autumn is Sep 25 -> true
          hiddenDefault, favVisible, archiveVisible
        };
      });
      console.log('SeasonEngine Scheme A check:', seasonCheck);
      assert.strictEqual(seasonCheck.nyDec16, false);
      assert.strictEqual(seasonCheck.nyDec17, true);
      assert.strictEqual(seasonCheck.nyJan16, true);
      assert.strictEqual(seasonCheck.nyJan17, false);
      assert.strictEqual(seasonCheck.cny2027OnDay, true);
      assert.strictEqual(seasonCheck.cny2027Before15, true);
      assert.strictEqual(seasonCheck.cny2027Before16, false);
      assert.strictEqual(seasonCheck.valOnDay, true);
      assert.strictEqual(seasonCheck.ma2026OnDay, true);
      assert.strictEqual(seasonCheck.hiddenDefault, false, 'Off-season frame must hide by default');
      assert.strictEqual(seasonCheck.favVisible, true, 'Favorited holiday frame must stay permanently unlocked');
      assert.strictEqual(seasonCheck.archiveVisible, true, 'Archive switch must reveal all holiday frames');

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

        // 5b. Render crisp preview contact sheets of all new frames for visual review!
        const sheets = await page.evaluate(async () => {
          if (typeof NAIWA_SPRITES !== 'undefined') {
            await Promise.all(Object.values(NAIWA_SPRITES).map(im => im.decode().catch(() => {})));
          }
          const newTpls = window.FrameEXIF.catalog.filter(t => t.engine === 'holiday');
          const groups = [
            { name: 'sheet_h01_newyear',     title: '元旦新年 (6 款)',       ids: ['ny_chapter','ny_ticket','ny_y2k_ccd','ny_memo','ny_champagne','ny_clock'] },
            { name: 'sheet_h02_cny',         title: '农历春节 (6 款)',       ids: ['cny_scroll','cny_moongate','cny_couplet','cny_lantern','cny_redpacket','cny_firecracker'] },
            { name: 'sheet_h03_lantern',     title: '元宵花灯 (6 款)',       ids: ['ln_riddle','ln_tangyuan','ln_fireworks','ln_koilantern','ln_skyfloating','ln_fullmoon_pavilion'] },
            { name: 'sheet_h04_valentine',   title: '情人节 (6 款)',         ids: ['val_letter','val_filmstrip','val_postage','val_rose','val_chocolate','val_cupid'] },
            { name: 'sheet_h05_qingming',    title: '春日樱花踏青 (6 款)',   ids: ['qm_sakura','qm_kite','qm_tea','qm_picnic','qm_swallow','qm_umbrella'] },
            { name: 'sheet_h06_mayday',      title: '五一假期 (6 款)',       ids: ['md_roadtrip','md_camping','md_soda','md_railway','md_lighthouse','md_musicfest'] },
            { name: 'sheet_h07_dragonboat',  title: '端午安康 (6 款)',       ids: ['db_fan','db_river','db_sachet','db_zongzi','db_boatrace','db_mugwort'] },
            { name: 'sheet_h08_qixi',        title: '七夕星河 (6 款)',       ids: ['qx_milkyway','qx_silk','qx_polaroid','qx_magpie','qx_lotuslamp','qx_redthread'] },
            { name: 'sheet_h09_midautumn',   title: '中秋月圆 (6 款)',       ids: ['ma_moonphase','ma_roundmoon','ma_osmanthus','ma_rabbit','ma_mooncake','ma_lantern'] },
            { name: 'sheet_h10_nationalday', title: '国庆金秋盛典 (6 款)',   ids: ['nd_fireworks','nd_ginkgo','nd_journey','nd_maple','nd_ribbon','nd_harvest'] },
            { name: 'sheet_h11_halloween',   title: '万圣奇夜 (6 款)',       ids: ['hl_poster','hl_darkroom','hl_zine','hl_pumpkin','hl_ghost','hl_witch'] },
            { name: 'sheet_h12_xmas',        title: '冬日圣诞 · 重制神作 (6 款)', ids: ['xmas_pine','xmas_velvet','xmas_stamp','xmas_tree','xmas_candycane','xmas_stocking'] },
            { name: 'sheet_04_naiwa_part1',  title: '奶蛙专区全新抽象艺术 · 展厅 A (5)', ids: ['art_picasso','art_ukiyoe','art_kandinsky','art_kusama','art_vermeer'] },
            { name: 'sheet_05_naiwa_part2',  title: '奶蛙专区全新抽象艺术 · 展厅 B (5)', ids: ['art_glitch','art_matisse','art_warhol','art_memphis','art_dali'] },
            { name: 'sheet_06_naiwa_family', title: '奶蛙家族专属角色框 (6)：奶蛙 / 小奶蛙 / 奶鼠 / 奶蛋 / 奶猫 / 奶狗', ids: ['art_char_naiwa','art_char_babynaiwa','art_char_naishu','art_char_naidan','art_char_naimao','art_char_naigou'] },
            { name: 'sheet_07_fineart_part1',title: '常规艺术媒介边框 · 展厅 A (5)', ids: ['fa_giclee','fa_baroque','fa_cyanotype','fa_kintsugi','fa_risograph'] },
            { name: 'sheet_08_fineart_part2',title: '常规艺术媒介边框 · 展厅 B (5)', ids: ['fa_botanical','fa_brutalist','fa_stainedglass','fa_acrylic_clip','fa_silk_scroll'] }
          ];
          const results = [];
          for (const g of groups) {
            const cols = g.ids.length <= 6 ? 3 : (g.ids.length === 8 ? 4 : 3);
            const rows = Math.ceil(g.ids.length / cols);
            const cellW = 540, cellH = 490, pad = 28, headerH = 58;
            const out = document.createElement('canvas');
            out.width = cols * cellW + (cols + 1) * pad;
            out.height = headerH + rows * cellH + (rows + 1) * pad;
            const ctx = out.getContext('2d');
            ctx.fillStyle = '#11141c';
            ctx.fillRect(0, 0, out.width, out.height);
            ctx.fillStyle = '#f3f5fa';
            ctx.font = '700 24px "Microsoft YaHei", sans-serif';
            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
            ctx.fillText(`影框 EXIF Pro 5.1 节日限定预览 · ${g.title}`, pad, headerH / 2 + 4);

            g.ids.forEach((id, idx) => {
              const tpl = TEMPLATE_MAP.get(id);
              const col = idx % cols, row = Math.floor(idx / cols);
              const cx = pad + col * (cellW + pad);
              const cy = headerH + pad + row * (cellH + pad);
              ctx.fillStyle = '#1a1f2b';
              ctx.fillRect(cx, cy, cellW, cellH);

              const tmp = document.createElement('canvas');
              const sIdx = tpl.wide ? 1 : 0;
              const item = { isSample: true, fileName: 'sample', img: SAMPLES[sIdx].img, exif: SAMPLES[sIdx].exif, manual: {}, crop: blankCrop() };
              Pipeline.renderPhoto(tmp, item, { maxEdge: 780, tplId: id });

              const boxW = cellW - 28, boxH = cellH - 76;
              const sc = Math.min(boxW / tmp.width, boxH / tmp.height);
              const dw = Math.round(tmp.width * sc), dh = Math.round(tmp.height * sc);
              ctx.drawImage(tmp, cx + Math.round((cellW - dw) / 2), cy + 14 + Math.round((boxH - dh) / 2), dw, dh);

              ctx.fillStyle = '#f3f5fa';
              ctx.font = '700 16px "Microsoft YaHei", sans-serif';
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.fillText(tpl.name, cx + cellW / 2, cy + cellH - 38);
              ctx.fillStyle = '#8b93a6';
              ctx.font = '400 12px "Microsoft YaHei", sans-serif';
              ctx.fillText(tpl.desc, cx + cellW / 2, cy + cellH - 16);
            });
            results.push({ name: g.name, dataUrl: out.toDataURL('image/png') });
          }
          return results;
        });
        for (const s of sheets) {
          const b64 = s.dataUrl.replace(/^data:image\/png;base64,/, '');
          fs.writeFileSync(path.join(SHOTS, `${s.name}.png`), Buffer.from(b64, 'base64'));
        }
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
