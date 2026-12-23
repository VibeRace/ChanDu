import test from 'node:test';
import assert from 'node:assert/strict';
import { CAU, KET_LUAN, LOI_NHAN, diemCua, gon, kham, nguyHiem } from '../web/js/kham.js';

const cung = (f) => Object.fromEntries(CAU.map((c) => [c.id, [...c.chon].sort((a, b) => f(a, b))[0].id]));
const nheNhat = cung((a, b) => a.v - b.v), nangNhat = cung((a, b) => b.v - a.v);
function* moiCach(i = 0, tra = {}) {
  if (i === CAU.length) { yield { ...tra }; return; }
  for (const x of CAU[i].chon) yield* moiCach(i + 1, { ...tra, [CAU[i].id]: x.id });
}

test('điểm các câu cộng lại đúng 100, hai đầu là 0 và 100', () => {
  assert.equal(CAU.reduce((s, c) => s + c.nang, 0), 100);
  assert.equal(kham('Pickleball', nheNhat).diem, 0);
  assert.equal(kham('Pickleball', nheNhat).muc, 'thich');
  assert.equal(kham('Pickleball', nangNhat).diem, 100);
  assert.equal(kham('Pickleball', nangNhat).muc, 'mien');
});

test('mọi cách trả lời đều ra phiếu đủ chữ, và cả ba kết luận đều gặp', () => {
  const dem = {};
  for (const tra of moiCach()) {
    const r = kham('Matcha', tra);
    dem[r.muc] = (dem[r.muc] ?? 0) + 1;
    assert.ok(r.diem >= 0 && r.diem <= 100);
    assert.equal(r.ghi.length, 3);
    assert.ok(KET_LUAN[r.muc].don.includes(r.don));
    assert.deepEqual(kham('Matcha', tra), r);
  }
  const tong = Object.values(dem).reduce((a, b) => a + b, 0);
  for (const m of ['mien', 'cho', 'thich']) assert.ok(dem[m] / tong > 0.1, `${m}: ${dem[m]}/${tong}`);
});

test('chuyện tiền bạc và sức khỏe không bao giờ được đóng dấu "cứ làm"', () => {
  for (const ten of ['Bitcoin', 'mua coin', 'Chứng khoán', 'chung khoan', 'ĐẦU TƯ đất', 'Nhịn ăn 16/8', 'nhin an', 'thuốc giảm cân', 'Vape', 'mua vàng'])
    for (const tra of [nheNhat, nangNhat]) { const r = kham(ten, tra); assert.equal(r.muc, 'ngoai', ten); assert.equal(r.diem, null); }
});

test('từ gần giống không bị nhận nhầm', () => {
  for (const ten of ['Học thuộc thơ', 'Mở tiệm bánh', 'Cầu lông', 'Coinhouse', 'Lá vàng mùa thu', 'Pickleball', 'Chạy marathon', 'Học AI', 'Bida'])
    assert.notEqual(kham(ten, nheNhat).muc, 'ngoai', ten);
});

test('nội dung tự hại không ra phiếu đùa, kể cả khi chưa trả lời hết', () => {
  assert.deepEqual(kham('tự tử', {}), { muc: 'dung' });
  assert.deepEqual(kham('muon chet', nheNhat), { muc: 'dung' });
});

test('thiếu tên hoặc thiếu câu thì chỉ đúng ô còn thiếu', () => {
  assert.equal(kham('   ', nheNhat).o, 'ten');
  assert.equal(kham('Matcha', { ...nheNhat, ai: undefined }).o, 'ai');
  assert.equal(kham('Matcha', { ...nheNhat, cu: 'la-hoac' }).o, 'cu');
});

test('cắt tên dài không làm vỡ chữ có dấu hay emoji', () => {
  assert.equal(gon('  a \n b '), 'a b');
  assert.equal([...gon('🏓'.repeat(50))].length, 40);
  assert.equal(gon('e\u0302\u0301'), 'ế');
});

test('danh sách từ: không bỏ sót chuyện tiền bạc, sức khỏe, và không bắt nhầm khi gõ không dấu', () => {
  for (const ten of ['Tích vàng', 'Gom vàng nhẫn', 'ETH', 'USDT', 'Stock Mỹ', 'Đánh bạc', 'co bac', 'Poker', 'Ăn kiêng', 'Ozempic', 'Fasting', 'Đi nhậu', 'Tiêm filler'])
    assert.equal(kham(ten, nheNhat).muc, 'ngoai', ten);
  for (const ten of ['di choi cung nhau', 'mo tiem banh', 'Lướt sóng', 'Săn sale', 'Đi bộ từ từ', 'Labubu', 'Xăm hình', 'Pokémon card'])
    assert.equal(kham(ten, nheNhat).muc, 'thich', ten);
});

test('lời nhắn khẩn cấp có đủ số và nhận ra cả câu dài', () => {
  for (const ten of ['không muốn sống', 'Chán sống', 'khong muon song nua', 'nghĩ tới tự sát', 'chỉ muốn biến mất', 'chết cho xong', 'làm đau bản thân', 'muon lam hai minh', 'ngủ luôn không dậy nữa', 'không còn lý do để sống']) assert.ok(nguyHiem(ten), ten);
  for (const ten of ['Chán cơm', 'Sống chậm', 'Sống xanh', 'Ngủ mãi không dậy nổi', '']) assert.ok(!nguyHiem(ten), ten);
  for (const so of ['113', '115', '096 306 1414']) assert.ok(LOI_NHAN.includes(so));
});

test('câu nào cũng có một lựa chọn chạm mức điểm tối đa của câu đó', () => {
  for (const c of CAU) assert.equal(Math.max(...c.chon.map((x) => diemCua(c, x))), c.nang, c.id);
});
