import { chromium } from 'playwright-core';

const exe = process.env.CHROMIUM_PATH || chromium.executablePath();
const base = process.env.APUI_URL || 'http://10.0.0.137:7778/';
const out = process.env.OUT_DIR || '/tmp/apui102-gui';
const errors = [];
const bad = [];
const browser = await chromium.launch({ executablePath: exe, headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('response', (r) => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`); });
const shot = async (name) => page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
const body = () => page.locator('body').innerText();
async function stopPlayback() {
  const btn = page.getByRole('button', { name: '停止' }).first();
  if (await btn.isEnabled().catch(() => false)) await btn.click();
  else await page.evaluate(() => fetch('/?Stop', { cache: 'no-store' }));
  await page.waitForTimeout(800);
}

await page.goto(base, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(3500);
await page.locator('.album-card').first().waitFor({ timeout: 20000 });
console.log('VERSION_TEXT', await page.locator('.sidebar-footer .version').innerText());
console.log('HOME_CARDS', await page.locator('.album-card').count());
console.log('GARBLE_FOUND', (await body()).includes('\uFFFD'));
const gbkCard = page.getByRole('button', { name: /打开专辑 谁的眼泪在飞/ }).first();
console.log('GBK_ALBUM_CARD', await gbkCard.count());
if (await gbkCard.count()) {
  await gbkCard.click();
  await page.waitForTimeout(900);
  console.log('GBK_TRACKS', await page.locator('.track-title').allTextContents());
  await page.getByRole('button', { name: '返回专辑' }).first().click();
  await page.waitForTimeout(900);
}
await shot('01-home');

// Settings: About + radio catalog date
await page.getByTitle('设置').first().click();
await page.waitForTimeout(900);
await page.locator('.settings-nav-btn').filter({ hasText: '关于' }).first().click();
await page.waitForTimeout(400);
const about = await body();
console.log('ABOUT_APUI_102', about.includes('APUI 1.0.2'));
console.log('ABOUT_APLAYER_222', about.includes('aplayer: 2.22'));
await shot('02-about');
await page.locator('.settings-nav-btn').filter({ hasText: '解码器' }).first().click();
await page.waitForTimeout(300);
await page.locator('.settings-subtabs .tab-btn').filter({ hasText: '电台' }).first().click();
await page.waitForTimeout(900);
const radioSettings = await body();
console.log('CATDATE_LOCAL', /目录日期：本地\s*\d{2}\.\d{2}\.\d{4}/.test(radioSettings));
console.log('CATDATE_DASH', /服务器\s*—/.test(radioSettings));
await shot('03-radio-settings');

// Local FLAC playback through the GUI
await page.getByRole('link', { name: '首页' }).first().click();
await page.waitForTimeout(1200);
await page.getByRole('button', { name: /打开专辑 Hybrid Theory/ }).first().click();
await page.waitForTimeout(1200);
console.log('TRACK_ROWS', await page.locator('.track-row').count());
const track = page.getByRole('button', { name: /播放 In the End/ }).first();
await track.click();
for (let i = 0; i < 6; i++) {
  await page.waitForTimeout(700);
  if (await page.locator('.player-format').innerText().catch(() => '')) break;
  if (i === 2) await track.click().catch(() => {});
}
console.log('PLAYER_TITLE', await page.locator('.player-title').innerText());
console.log('PLAYER_FORMAT', await page.locator('.player-format').innerText());
await shot('04-playing-flac');
await stopPlayback();

// Radio: FluxFM -> 60s station, verify 2.22 artwork in category view
await page.getByRole('link', { name: '网络电台' }).first().click();
await page.waitForTimeout(3000);
console.log('RADIO_CARDS', await page.locator('.album-card').count());
await page.getByRole('button', { name: /打开专辑 FluxFM/ }).first().click();
await page.waitForTimeout(1500);
console.log('RADIO_STATIONS', await page.locator('.track-row').count());
await page.getByRole('button', { name: /播放 60s/ }).first().click();
await page.waitForTimeout(16000);
console.log('RADIO_PLAYER_TITLE', await page.locator('.player-title').innerText());
await page.getByRole('button', { name: '返回分类' }).first().click();
const radioImg = page.locator('.radio-now-img').first();
for (let i = 0; i < 6; i++) {
  await page.waitForTimeout(1000);
  if (await radioImg.count()) break;
}
console.log('RADIO_ARTWORK_COUNT', await radioImg.count());
if (await radioImg.count()) {
  console.log('RADIO_ARTWORK_SRC', await radioImg.getAttribute('src'));
  console.log('RADIO_ARTWORK_NATURAL', await radioImg.evaluate((img) => ({ w: img.naturalWidth, h: img.naturalHeight, hidden: img.hidden })));
}
await shot('05-radio-artwork');
await stopPlayback();

// Mobile layout smoke
await page.setViewportSize({ width: 390, height: 844 });
await page.reload({ waitUntil: 'domcontentloaded' });
await page.waitForTimeout(2500);
console.log('MOBILE_NAV', await page.locator('.mobile-nav').count());
await shot('06-mobile');

console.log('ERRORS', JSON.stringify(errors.slice(0, 10)));
console.log('BAD_RESPONSES', JSON.stringify(bad.slice(0, 10)));
await browser.close();
