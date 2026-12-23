/** Vẽ phiếu khám (1080×1080) và nghĩa địa đú (1080×1350) bằng Canvas, không cần thư viện. */
import { huongDuong, tien, tongKet } from './bia.js';

/** Người nhận ảnh gõ địa chỉ này là tự làm được cho mình. */
export const LINK = 'viberace.github.io/ChanDu';
const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", SERIF = "'Times New Roman', 'Noto Serif', serif";
const DAU = { mien: '#c62f2d', cho: '#b26a00', thich: '#15803d', ngoai: '#4b5563' };

/** Xuống dòng theo bề rộng; từ quá dài thì cắt giữa từ, quá số dòng thì thêm dấu ba chấm. */
export function xuongDong(ctx, text, rong, toiDa = 9) {
  const ds = [];
  let cur = '';
  for (let tu of String(text).split(/\s+/).filter(Boolean)) {
    const thu = cur ? `${cur} ${tu}` : tu;
    if (ctx.measureText(thu).width <= rong) { cur = thu; continue; }
    if (cur) ds.push(cur);
    while (ctx.measureText(tu).width > rong) {
      const kt = [...tu];
      let n = kt.length;
      while (n > 1 && ctx.measureText(kt.slice(0, n).join('')).width > rong) n--;
      ds.push(kt.slice(0, n).join(''));
      tu = kt.slice(n).join('');
      if (!tu) break;
    }
    cur = tu;
  }
  if (cur) ds.push(cur);
  if (ds.length <= toiDa) return ds;
  const giu = ds.slice(0, toiDa);
  let cuoi = [...giu[toiDa - 1]];
  while (cuoi.length > 1 && ctx.measureText(`${cuoi.join('')}…`).width > rong) cuoi = cuoi.slice(0, -1);
  giu[toiDa - 1] = `${cuoi.join('').trimEnd()}…`;
  return giu;
}
function viet(ctx, text, x, y, rong, cao, toiDa) {
  for (const d of xuongDong(ctx, text, rong, toiDa)) { ctx.fillText(d, x, y); y += cao; }
  return y;
}
function khung(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}
function hop(ctx, x, y, w, h, r) {
  const [a, b] = Array.isArray(r) ? r : [r, r]; // [góc trên, góc dưới]
  ctx.beginPath();
  ctx.moveTo(x + a, y);
  ctx.arcTo(x + w, y, x + w, y + h, a);
  ctx.arcTo(x + w, y + h, x, y + h, b);
  ctx.arcTo(x, y + h, x, y, b);
  ctx.arcTo(x, y, x + w, y, a);
  ctx.closePath();
}

/** @param r kết quả của `kham`; `ngay` là chuỗi ngày in trên phiếu. */
export function vePhieu(r, ngay) {
  const S = 1080, L = 104, W = S - 2 * L, [c, ctx] = khung(S, S), mau = DAU[r.muc];
  const font = (w, sz) => { ctx.font = `${w} ${sz}px ${SANS}`; };
  ctx.fillStyle = '#dfe5ec'; ctx.fillRect(0, 0, S, S);
  ctx.save();
  ctx.shadowColor = 'rgba(20,30,50,.18)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#fff'; hop(ctx, 48, 48, S - 96, S - 96, 10); ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#5b6472'; font(600, 27);
  ctx.fillText('PHÒNG KHÁM ĐÚ', L, 128);
  ctx.textAlign = 'right'; ctx.fillText(ngay, S - L, 128); ctx.textAlign = 'left';
  ctx.strokeStyle = '#1b2230'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(L, 154); ctx.lineTo(S - L, 154); ctx.stroke();

  ctx.fillStyle = '#5b6472'; font(500, 28); ctx.fillText('Đang định theo', L, 212);
  ctx.fillStyle = '#1b2230'; font(800, 60);
  let y = viet(ctx, r.ten, L, 278, W, 66, 2) + 4;

  if (r.diem != null) {
    ctx.fillStyle = '#5b6472'; font(500, 28); ctx.fillText('Chỉ số đú', L, y);
    y += 82;
    ctx.fillStyle = mau; font(800, 92); ctx.fillText(String(r.diem), L, y);
    const w = ctx.measureText(String(r.diem)).width;
    ctx.fillStyle = '#5b6472'; font(600, 34); ctx.fillText('/100', L + w + 10, y);
    const bx = L + 300, bw = W - 300;
    ctx.fillStyle = '#e6eaf0'; hop(ctx, bx, y - 44, bw, 26, 13); ctx.fill();
    if (r.diem > 0) { ctx.fillStyle = mau; hop(ctx, bx, y - 44, Math.max(26, (bw * r.diem) / 100), 26, 13); ctx.fill(); }
    y += 66;
  } else y += 30;

  ctx.fillStyle = '#1b2230'; font(700, 40);
  y = viet(ctx, r.tua, L, y, W, 48, 2);
  ctx.fillStyle = '#3c4657'; font(400, 30);
  y = viet(ctx, r.ket, L, y, W, 40, 2) + 14;
  const day = S - 316; // từ đây xuống dành cho đơn thuốc và con dấu
  for (const g of r.ghi) {
    const ds = xuongDong(ctx, g, W - 34);
    if (y + (ds.length - 1) * 40 > day) break;
    ctx.fillText('•', L, y);
    for (const d of ds) { ctx.fillText(d, L + 34, y); y += 40; }
  }

  ctx.fillStyle = '#5b6472'; font(500, 28); ctx.fillText('Đơn thuốc', L, S - 258);
  ctx.fillStyle = '#1b2230'; font(600, 31); viet(ctx, r.don, L, S - 214, 420, 41, 4);

  ctx.save();
  ctx.translate(S - 296, S - 196); ctx.rotate(-0.12); ctx.globalAlpha = 0.92;
  ctx.strokeStyle = ctx.fillStyle = mau; font(800, 36);
  const dong = r.dau, bw = Math.max(...dong.map((d) => ctx.measureText(d).width)) + 64, bh = dong.length * 46 + 48;
  ctx.lineWidth = 7; hop(ctx, -bw / 2, -bh / 2, bw, bh, 14); ctx.stroke();
  ctx.lineWidth = 2; hop(ctx, -bw / 2 + 11, -bh / 2 + 11, bw - 22, bh - 22, 8); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  dong.forEach((d, i) => ctx.fillText(d, 0, (i - (dong.length - 1) / 2) * 46 + 2));
  ctx.restore();

  ctx.fillStyle = '#5b6472'; font(600, 25); ctx.fillText(LINK, L, S - 78);
  return c;
}

export const BIA_MOI_ANH = 4;

export function veBia(ctx, b, x, y, w, h, coGia) {
  const f = w / 440, giua = x + w / 2;
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(giua, y + h, w * 0.58, 16 * f, 0, 0, Math.PI * 2); ctx.fill();
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, '#c3cad6'); g.addColorStop(1, '#8c95a6');
  ctx.fillStyle = g; hop(ctx, x, y, w, h, [w * 0.42, 6]); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3 * f; hop(ctx, x + 12 * f, y + 12 * f, w - 24 * f, h - 24 * f, [w * 0.39, 4]); ctx.stroke();

  // Gom đủ dòng rồi mới viết, để chữ nằm giữa phần thân bia dù ít hay nhiều nội dung.
  const rong = w - 64 * f, dong = [];
  const them = (kieu, sz, cao, text, toiDa = 1) => {
    ctx.font = `${kieu} ${Math.round(sz * f)}px ${SERIF}`;
    for (const t of xuongDong(ctx, text, rong, toiDa)) dong.push({ font: ctx.font, t, cao: cao * f });
  };
  them('italic', 28, 48, 'Nơi yên nghỉ của');
  them('bold', 48, 52, b.ten, 2);
  them('normal', 31, 40, huongDuong(b));
  if (b.nam) them('normal', 31, 38, `Mất năm ${b.nam}`);
  if (coGia && b.gia != null) them('bold', 32, 40, tien(b.gia));
  if (b.vi) them('italic', 29, 35, b.vi, 3);
  const tong = dong.reduce((s, x) => s + x.cao, 0);
  let ty = y + 50 * f + Math.max(0, (h - 72 * f - tong) / 2);
  ctx.textAlign = 'center'; ctx.fillStyle = '#1c2433';
  for (const x of dong) { ty += x.cao; ctx.font = x.font; ctx.fillText(x.t, giua, ty - x.cao * 0.24); }
  ctx.textAlign = 'left';
}

/** `ds` xếp mới nhất trước. Ảnh chứa tối đa bốn bia, phần còn lại chỉ đếm số. */
export function veNghiaDia(ds, { coGia = true } = {}) {
  const W = 1080, H = 1350, [c, ctx] = khung(W, H), hien = ds.slice(0, BIA_MOI_ANH), n = hien.length;
  const font = (w, sz, ho = SANS) => { ctx.font = `${w} ${sz}px ${ho}`; };
  const troi = ctx.createLinearGradient(0, 0, 0, H);
  troi.addColorStop(0, '#0c1424'); troi.addColorStop(1, '#26395a');
  ctx.fillStyle = troi; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0, s = 11; i < 70; i++) { // sao: cố định, không đổi giữa các lần vẽ
    s = (s * 16807) % 2147483647; const x = s % W;
    s = (s * 16807) % 2147483647; const y = s % 620, r = 1 + (s % 3) * 0.6;
    if (y < 215 && x < 560) continue; // chừa chỗ cho tiêu đề
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#f3e7c0'; ctx.beginPath(); ctx.arc(W - 150, 140, 58, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#0f182a'; ctx.beginPath(); ctx.arc(W - 126, 126, 50, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#16301f'; ctx.beginPath(); ctx.ellipse(W / 2, H + 60, W * 0.95, n > 2 ? 760 : n === 2 ? 640 : 520, 0, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#fff'; font(800, 62); ctx.fillText('Nghĩa địa đú', 72, 136);
  ctx.fillStyle = '#c4cfe2'; font(500, 31);
  ctx.fillText(ds.length === 1 ? 'Một trào lưu đã ra đi.' : `${ds.length} trào lưu đã ra đi.`, 72, 186);

  if (n === 1) veBia(ctx, hien[0], 240, 330, 600, 740, coGia);
  else hien.forEach((b, i) => {
    const hang = Math.floor(i / 2), le = n === 3 && i === 2;
    veBia(ctx, b, le ? 320 : 72 + (i % 2) * 496, n === 2 ? 440 : 236 + hang * 482, 440, 446, coGia);
  });

  const tk = tongKet(ds), con = ds.length - n;
  ctx.fillStyle = '#fff'; font(700, 34);
  const cuoi = [con > 0 && `và ${con} nấm mộ khác`, coGia && tk.gia > 0 && `Tổng thiệt hại ${tien(tk.gia)}`].filter(Boolean).join(' · ');
  if (cuoi) ctx.fillText(cuoi, 72, H - 104);
  ctx.fillStyle = '#c4cfe2'; font(600, 26); ctx.fillText(LINK, 72, H - 56);
  return c;
}

export async function taoFile(canvas, ten) {
  const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/png'));
  if (!blob) throw new Error('Không tạo được ảnh, thử lại giúp nhé.');
  return new File([blob], ten, { type: 'image/png' });
}
