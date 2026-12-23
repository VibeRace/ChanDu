import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { xuongDong } from '../web/js/anh.js';

const doc = (f) => readFileSync(new URL(`../web/${f}`, import.meta.url), 'utf8');
const html = doc('index.html'), app = doc('js/app.js');

test('mọi phần tử app.js cần đều có trong trang, không trùng id', () => {
  const id = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(id).size, id.length);
  for (const [, x] of app.matchAll(/\$\('([^']+)'\)/g)) assert.ok(id.includes(x), x);
});

test('file trang dùng tới đều có, và trang không tải gì từ nơi khác', () => {
  for (const [, x] of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) assert.ok(existsSync(new URL(`../web/${x}`, import.meta.url)), x);
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(html, /<(?:script|img|iframe)[^>]+src="https?:/);
  assert.doesNotMatch(app, /innerHTML|insertAdjacentHTML|fetch\(/);
});

test('ảnh xem trước đúng cỡ đã khai trong thẻ og', () => {
  const b = readFileSync(new URL('../web/mau.png', import.meta.url));
  const khai = (k) => Number(html.match(new RegExp(`og:image:${k}" content="(\\d+)"`))[1]);
  assert.deepEqual([b.readUInt32BE(16), b.readUInt32BE(20)], [khai('width'), khai('height')]);
});

test('xuống dòng không tràn bề rộng, không mất chữ, quá dài thì có dấu ba chấm', () => {
  const ctx = { measureText: (s) => ({ width: [...s].length * 10 }) };
  for (const s of ['một hai ba bốn năm sáu', 'W'.repeat(40), `ngắn ${'🏓'.repeat(25)} hết`, '']) {
    const ds = xuongDong(ctx, s, 100);
    assert.ok(ds.every((d) => [...d].length <= 10), s);
    assert.equal(ds.join('').replaceAll(' ', ''), s.replaceAll(' ', ''));
  }
  const cat = xuongDong(ctx, 'W'.repeat(40), 100, 2);
  assert.equal(cat.length, 2);
  assert.ok(cat[1].endsWith('…') && [...cat[1]].length <= 10);
});

test('gửi lại khi đang ở sẵn màn hình kết quả (tải lại trang, bấm Back) vẫn ra kết quả', () => {
  assert.ok(app.includes("toi('#phieu')")); assert.ok(!app.includes("location.hash = '#phieu'"));
});
