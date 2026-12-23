/** Nghĩa địa đú: dựng bia, đọc lại từ bộ nhớ trình duyệt và tổng kết. Không có DOM. */
import { gon } from './kham.js';

export const DON_VI = { ngay: ['ngày', 1], tuan: ['tuần', 7], thang: ['tháng', 30], nam: ['năm', 365] };
export const NGUYEN_NHAN = [
  'Mua đủ đồ xong là hết hứng.',
  'Tập một buổi, đau một tuần.',
  'Trời mưa một hôm rồi thôi luôn.',
  'Người rủ bỏ trước.',
  'Mạng chuyển sang món khác.',
];
export const TOI_DA = 60;
const TIEN_MAX = 99_999_999_999;

export const tien = (v) => `${String(v).replace(/\B(?=(\d{3})+$)/g, '.')}đ`;
/** "1.200.000", "1200000đ" → 1200000; để trống → null. */
export const docTien = (s) => { const n = String(s ?? '').replace(/\D/g, ''); return n ? Number(n) : null; };

const soNguyen = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;

/** Kiểm tra ô nhập và trả về bia, hoặc lỗi kèm tên ô cần sửa. */
export function dungBia({ ten, song, donVi, nam, gia, vi }, namNay) {
  const t = gon(ten);
  if (!t) return { loi: 'Bia thì phải có tên.', o: 'b-ten' };
  if (!soNguyen(song, 1, 999) || !Object.hasOwn(DON_VI, donVi)) return { loi: 'Ghi nó sống được bao lâu, từ 1 tới 999.', o: 'b-song' };
  if (nam != null && !soNguyen(nam, 1950, namNay)) return { loi: `Năm mất nằm trong khoảng 1950–${namNay}.`, o: 'b-nam' };
  if (gia != null && !soNguyen(gia, 0, TIEN_MAX)) return { loi: 'Chi phí lớn quá, kiểm tra lại giúp nhé.', o: 'b-gia' };
  return { bia: { ten: t, song, donVi, nam: nam ?? null, gia: gia ?? null, vi: gon(vi, 60) } };
}

/** Đọc danh sách đã lưu; mục hỏng thì bỏ qua thay vì làm hỏng cả trang. */
export function docBia(text, namNay) {
  let ds;
  try { ds = JSON.parse(text ?? '[]'); } catch { return []; }
  if (!Array.isArray(ds)) return [];
  return ds.map((x) => (x && typeof x === 'object' ? dungBia(x, namNay).bia : null)).filter(Boolean).slice(0, TOI_DA);
}

export const huongDuong = (b) => `Hưởng dương ${b.song} ${DON_VI[b.donVi][0]}`;
const ngay = (b) => b.song * DON_VI[b.donVi][1];

/** Số bia, tổng chi phí và trào lưu ra đi nhanh nhất (khi có từ hai bia). */
export function tongKet(ds) {
  const nhanh = ds.length > 1 ? ds.reduce((a, b) => (ngay(b) < ngay(a) ? b : a)) : null;
  return { so: ds.length, gia: ds.reduce((s, b) => s + (b.gia ?? 0), 0), nhanh };
}
