import test from 'node:test';
import assert from 'node:assert/strict';
import { docBia, docTien, dungBia, huongDuong, tien, tongKet, TOI_DA } from '../web/js/bia.js';

const DAN = { ten: 'Đàn ukulele', song: 19, donVi: 'ngay', nam: 2021, gia: 1_200_000, vi: 'Đau đầu ngón tay.' };

test('dựng bia, và ô không bắt buộc có thể để trống', () => {
  assert.deepEqual(dungBia(DAN, 2026).bia, DAN);
  assert.equal(huongDuong(DAN), 'Hưởng dương 19 ngày');
  assert.deepEqual(dungBia({ ten: 'Yoga', song: 2, donVi: 'tuan', nam: null, gia: null, vi: '' }, 2026).bia, { ten: 'Yoga', song: 2, donVi: 'tuan', nam: null, gia: null, vi: '' });
});

test('ô sai thì báo đúng ô', () => {
  for (const [doi, o] of [[{ ten: ' ' }, 'b-ten'], [{ song: 0 }, 'b-song'], [{ song: 1.5 }, 'b-song'], [{ song: NaN }, 'b-song'], [{ donVi: 'constructor' }, 'b-song'], [{ nam: 2027 }, 'b-nam'], [{ gia: 1e12 }, 'b-gia']])
    assert.equal(dungBia({ ...DAN, ...doi }, 2026).o, o);
});

test('tiền đọc và viết theo kiểu Việt Nam', () => {
  assert.equal(tien(1_200_000), '1.200.000đ');
  assert.equal(tien(0), '0đ');
  assert.equal(tien(999), '999đ');
  assert.equal(docTien('1.200.000đ'), 1_200_000);
  assert.equal(docTien(''), null);
});

test('dữ liệu lưu bị hỏng không làm hỏng trang', () => {
  assert.deepEqual(docBia(null, 2026), []);
  assert.deepEqual(docBia('{hỏng', 2026), []);
  assert.deepEqual(docBia('{"a":1}', 2026), []);
  assert.deepEqual(docBia(JSON.stringify([null, 5, { ten: 'x' }, DAN]), 2026), [DAN]);
  assert.equal(docBia(JSON.stringify(Array(99).fill(DAN)), 2026).length, TOI_DA);
});

test('tổng kết: chi phí và trào lưu ra đi nhanh nhất, so cả khi khác đơn vị', () => {
  const yoga = { ...DAN, ten: 'Yoga', song: 2, donVi: 'tuan', gia: null };
  assert.deepEqual(tongKet([DAN, yoga]), { so: 2, gia: 1_200_000, nhanh: yoga });
  assert.equal(tongKet([DAN]).nhanh, null);
  assert.deepEqual(tongKet([]), { so: 0, gia: 0, nhanh: null });
});
