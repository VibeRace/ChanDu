import { CAU, LOI_NHAN, MOC, diemCua, kham, nguyHiem } from './kham.js';
import { DON_VI, NGUYEN_NHAN, TOI_DA, docBia, docTien, dungBia, huongDuong, tien, tongKet } from './bia.js';
import { BIA_MOI_ANH, taoFile, veNghiaDia, vePhieu } from './anh.js';

const $ = (id) => document.getElementById(id);
function h(the, thuoc = {}, ...con) {
  const e = document.createElement(the);
  for (const [k, v] of Object.entries(thuoc)) {
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v != null && v !== false) e.setAttribute(k, v);
  }
  e.append(...con.filter((x) => x != null));
  return e;
}
const namNay = new Date().getFullYear(), TUA = document.title;
const homNay = () => { const t = new Date(); return [t.getDate(), t.getMonth() + 1, t.getFullYear()].map((x) => String(x).padStart(2, '0')).join('/'); };

// ---------- Hai trang ----------

/** Mỗi trang một hash, để nút Back của điện thoại quay về câu hỏi thay vì rời trang. */
let coPhieu = false;
function doiTrang({ dau = false } = {}) {
  const nghia = location.hash === '#nghia-dia', phieu = !nghia && coPhieu && location.hash === '#phieu';
  $('trang-kham').hidden = nghia; $('trang-nghia').hidden = !nghia;
  $('don').hidden = phieu; $('kq').hidden = !phieu;
  for (const id of ['tab-kham', 'tab-nghia']) $(id).removeAttribute('aria-current');
  $(nghia ? 'tab-nghia' : 'tab-kham').setAttribute('aria-current', 'page');
  if ($('hop').open) $('hop').close(); // bấm Back khi đang xem ảnh
  document.title = nghia ? 'Nghĩa địa đú · Chán Đú' : phieu ? 'Phiếu khám · Chán Đú' : TUA;
  if (dau) return;
  scrollTo(0, 0);
  if (phieu) $('kq-tieu-de').focus({ preventScroll: true });
}
addEventListener('hashchange', () => doiTrang());
/** Đang ở đúng hash đó (tải lại trang, hoặc bấm Back về) thì không có hashchange, nên phải tự đổi trang. */
const toi = (hash) => { if (location.hash === hash) doiTrang(); else location.hash = hash; };

// ---------- Ảnh: gửi hoặc lưu ----------

const chiaSeDuoc = (f) => !!navigator.canShare?.({ files: [f] });
function taiVe(f) {
  const url = URL.createObjectURL(f), a = h('a', { href: url, download: f.name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
/** Ảnh kèm nút. File tạo sẵn vì Safari chỉ cho mở bảng chia sẻ ngay trong lúc bấm nút. */
async function oAnh(canvas, tenFile, moTa) {
  const f = await taoFile(canvas, tenFile), bao = h('p', { class: 'mo nho', role: 'status' });
  const luu = () => { taiVe(f); bao.textContent = 'Đã tải ảnh về máy. Không thấy ảnh thì nhấn giữ vào ảnh để lưu.'; };
  const gui = async () => { try { await navigator.share({ files: [f] }); } catch (e) { if (e?.name !== 'AbortError') luu(); } };
  const link = async () => {
    const url = location.href.split(/[?#]/)[0];
    try { await navigator.clipboard.writeText(url); bao.textContent = 'Đã sao chép link. Dán vào nhóm để rủ mọi người cùng khám.'; }
    catch { bao.textContent = url; }
  };
  const co = chiaSeDuoc(f);
  return h('div', { class: 'o-anh' },
    // Dùng data URL để nhấn giữ lưu được cả trong trình duyệt của Facebook, Zalo.
    h('img', { src: canvas.toDataURL('image/png'), alt: moTa, width: canvas.width, height: canvas.height }),
    h('div', { class: 'nut-hang' },
      co ? h('button', { class: 'nut chinh', type: 'button', onclick: gui }, 'Gửi cho bạn bè') : null,
      h('button', { class: co ? 'nut' : 'nut chinh', type: 'button', onclick: luu }, 'Lưu ảnh'),
      h('button', { class: 'nut', type: 'button', onclick: link }, 'Chép link')), bao);
}

// ---------- Khám đú ----------

const don = $('don');
$('cau').replaceChildren(...CAU.map((c) => h('fieldset', { id: `cau-${c.id}` }, h('legend', {}, c.hoi),
  h('div', { class: 'chon' }, ...c.chon.map((x) => h('label', {}, h('input', { type: 'radio', name: c.id, value: x.id }), h('span', {}, x.nhan)))))));
$('goi-y').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { $('ten').value = b.textContent; $('loi').textContent = ''; } });
don.addEventListener('input', () => { $('loi').textContent = ''; });

don.addEventListener('submit', async (e) => {
  e.preventDefault();
  const r = kham($('ten').value, Object.fromEntries(new FormData(don)));
  if (r.loi) {
    $('loi').textContent = r.loi;
    const o = r.o === 'ten' ? $('ten') : $(`cau-${r.o}`).querySelector('input');
    o.focus({ preventScroll: true }); o.closest('fieldset, .o').scrollIntoView({ block: 'center' });
    return;
  }
  const kq = $('kq-than'), tieuDe = $('kq-tieu-de');
  if (r.muc === 'dung') {
    tieuDe.textContent = 'Chuyện này không đùa được.';
    kq.replaceChildren(h('p', { class: 'the' }, LOI_NHAN));
  } else {
    tieuDe.textContent = r.tua;
    const moTa = [`Phiếu khám đú: ${r.ten}.`, r.diem != null && `Chỉ số đú ${r.diem} trên 100.`, r.tua, r.ket, ...r.ghi, `Đơn thuốc: ${r.don}`, `Con dấu: ${r.dau.join(' ')}`].filter(Boolean).join(' ');
    try { kq.replaceChildren(await oAnh(vePhieu(r, homNay()), 'phieu-kham-du.png', moTa)); }
    catch (err) { $('loi').textContent = err.message; return; }
    kq.append(h('div', { class: 'the' }, h('h2', {}, 'Lỡ đú rồi bỏ?'), h('p', { class: 'mo' }, 'Dựng cho nó một tấm bia cho tử tế.'),
      h('button', { class: 'nut', type: 'button', onclick: () => { $('b-ten').value = r.ten; location.hash = '#nghia-dia'; } }, 'Đưa vào nghĩa địa đú')));
  }
  coPhieu = true;
  toi('#phieu');
});
$('kham-lai').addEventListener('click', () => { don.reset(); coPhieu = false; location.hash = '#kham'; });

// ---------- Nghĩa địa đú ----------

const KHOA = 'chan_du_bia', KHOA_GIA = 'chan_du_an_gia';
const doc = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
let ds = docBia(doc(KHOA), namNay), dangSua = null;
function luuBia() {
  try { localStorage.setItem(KHOA, JSON.stringify(ds)); return true; }
  catch { bao('Trình duyệt không cho lưu. Tắt trang là mất, nhớ lưu ảnh.'); return false; }
}
const coGia = () => $('hien-gia').checked;

let hen;
function bao(chu, hoanTac) {
  const t = $('bao');
  t.replaceChildren(chu, ...(hoanTac ? [h('button', { type: 'button', onclick: () => { t.hidden = true; hoanTac(); } }, 'Hoàn tác')] : []));
  t.hidden = false;
  clearTimeout(hen); hen = setTimeout(() => { t.hidden = true; }, hoanTac ? 8000 : 4000);
}

const taBia = (b) => [`Nơi yên nghỉ của ${b.ten}.`, `${huongDuong(b)}.`, b.nam && `Mất năm ${b.nam}.`, coGia() && b.gia != null && `Chi phí ${tien(b.gia)}.`, b.vi].filter(Boolean).join(' ');
async function moAnh(nhom, tenFile) {
  try { $('hop-than').replaceChildren(await oAnh(veNghiaDia(nhom, { coGia: coGia() }), tenFile, nhom.slice(0, BIA_MOI_ANH).map(taBia).join(' '))); }
  catch (err) { bao(err.message); return; }
  $('hop').showModal();
}
$('hop-dong').addEventListener('click', () => $('hop').close());
$('hop').addEventListener('click', (e) => { if (e.target === $('hop')) $('hop').close(); });

function veDs() {
  const mau = { ten: 'Đàn ukulele', song: 19, donVi: 'ngay', nam: 2021, gia: 1_200_000, vi: 'Mất vì đau đầu ngón tay.' };
  const bia = (b, i) => h('li', { class: i == null ? 'bia mau' : 'bia' },
    h('div', { class: 'da' }, h('span', { class: 'nghieng' }, i == null ? 'Bia mẫu' : 'Nơi yên nghỉ của'), h('strong', {}, b.ten), h('span', {}, huongDuong(b)),
      b.nam ? h('span', {}, `Mất năm ${b.nam}`) : null, b.gia != null && coGia() ? h('b', {}, tien(b.gia)) : null, b.vi ? h('span', { class: 'nghieng' }, b.vi) : null),
    i == null ? null : h('div', { class: 'bia-nut' },
      h('button', { type: 'button', 'aria-label': `Xuất ảnh bia ${b.ten}`, onclick: () => moAnh([b], 'bia-du.png') }, 'Ảnh'),
      h('button', { type: 'button', 'aria-label': `Sửa bia ${b.ten}`, onclick: () => suaBia(b) }, 'Sửa'),
      h('button', { type: 'button', 'aria-label': `Đào ${b.ten} lên, xóa bia`, onclick: () => {
        ds = ds.filter((x) => x !== b); if (dangSua === b) thoiSua(); luuBia(); veDs();
        bao(`Đã đào ${b.ten} lên.`, () => { ds = [...ds.slice(0, i), b, ...ds.slice(i)].slice(0, TOI_DA); luuBia(); veDs(); });
      } }, 'Đào lên')));
  $('ds').replaceChildren(...(ds.length ? ds.map(bia) : [bia(mau)]));
  const t = tongKet(ds);
  $('tong').textContent = !t.so ? 'Chưa có ai nằm đây. Bạn là người đầu tiên thành thật.'
    : [`${t.so} trào lưu đã ra đi.`, coGia() && t.gia > 0 && `Tổng thiệt hại ${tien(t.gia)}.`, t.nhanh && `Ra đi nhanh nhất: ${t.nhanh.ten}.`].filter(Boolean).join(' ');
  $('chup').hidden = ds.length < 2;
  $('chup-ghi').hidden = ds.length <= BIA_MOI_ANH;
  $('gia-hang').hidden = !ds.some((b) => b.gia != null);
}

$('b-donvi').replaceChildren(...Object.entries(DON_VI).map(([k, [n]]) => h('option', { value: k }, n)));
$('b-nn').replaceChildren(...NGUYEN_NHAN.map((x) => h('button', { type: 'button', onclick: () => { $('b-vi').value = x; } }, x)));
$('b-nam').max = namNay; $('b-nam').placeholder = String(namNay);
$('b-gia').addEventListener('input', (e) => {
  const o = e.target, sau = o.value.length - o.selectionEnd, v = docTien(o.value.slice(0, 20));
  o.value = v == null ? '' : tien(v).slice(0, -1);
  const vt = Math.max(0, o.value.length - sau); o.setSelectionRange(vt, vt);
});
$('hien-gia').checked = doc(KHOA_GIA) !== '1';
$('hien-gia').addEventListener('change', () => { try { localStorage.setItem(KHOA_GIA, coGia() ? '0' : '1'); } catch { /* chỉ mất lựa chọn này */ } veDs(); });
$('chup').addEventListener('click', () => moAnh(ds, 'nghia-dia-du.png'));

function thoiSua() {
  dangSua = null; $('chon-cat').reset(); $('b-loi').textContent = '';
  $('b-tua').textContent = 'Dựng bia mới'; $('b-luu').textContent = 'Chôn cất'; $('b-thoi').hidden = true;
}
function suaBia(b) {
  dangSua = b;
  $('b-ten').value = b.ten; $('b-song').value = b.song; $('b-donvi').value = b.donVi; $('b-nam').value = b.nam ?? '';
  $('b-gia').value = b.gia == null ? '' : tien(b.gia).slice(0, -1); $('b-vi').value = b.vi; $('b-loi').textContent = '';
  $('b-tua').textContent = `Sửa bia ${b.ten}`; $('b-luu').textContent = 'Lưu bia'; $('b-thoi').hidden = false;
  $('chon-cat').scrollIntoView({ block: 'start' }); $('b-ten').focus({ preventScroll: true });
}
$('b-thoi').addEventListener('click', thoiSua);
// Mở hai tab thì tab này theo tab kia, để lần lưu sau không ghi đè mất bia mới.
addEventListener('storage', (e) => { if (e.key === KHOA || e.key === null) { ds = docBia(doc(KHOA), namNay); if (dangSua) thoiSua(); veDs(); } });

const soO = (id) => ($(id).value.trim() === '' ? null : Number($(id).value));
$('chon-cat').addEventListener('input', () => { $('b-loi').textContent = ''; });
$('chon-cat').addEventListener('submit', (e) => {
  e.preventDefault();
  if (nguyHiem(`${$('b-ten').value} . ${$('b-vi').value}`)) { $('b-loi').textContent = `Chuyện này không đùa được. ${LOI_NHAN}`; return; }
  const r = !dangSua && ds.length >= TOI_DA ? { loi: `Nghĩa địa đã đầy (${TOI_DA} bia). Đào bớt lên đã nhé.`, o: 'b-ten' }
    : dungBia({ ten: $('b-ten').value, song: soO('b-song'), donVi: $('b-donvi').value, nam: soO('b-nam'), gia: docTien($('b-gia').value), vi: $('b-vi').value }, namNay);
  if (r.loi) { $('b-loi').textContent = r.loi; $(r.o).focus(); return; }
  const sua = dangSua;
  ds = sua ? ds.map((x) => (x === sua ? r.bia : x)) : [r.bia, ...ds];
  if (luuBia()) bao(sua ? `Đã khắc lại bia ${r.bia.ten}.` : `${r.bia.ten} đã yên nghỉ.`);
  thoiSua(); veDs();
  $('ds').scrollIntoView({ block: 'start' });
});

// ---------- Cách chấm: lấy thẳng từ luật nên luôn khớp ----------

$('cham').replaceChildren(...CAU.map((c) => h('div', {}, h('h3', {}, c.hoi),
  h('ul', {}, ...c.chon.map((x) => h('li', {}, h('span', {}, x.nhan), h('b', {}, `${Math.round(diemCua(c, x))}`)))))));
$('moc').textContent = `Dưới ${MOC.cho} điểm là thích thật, từ ${MOC.cho} tới ${MOC.mien - 1} thì chờ 7 ngày, từ ${MOC.mien} trở lên là được miễn.`;

veDs();
doiTrang({ dau: true });
