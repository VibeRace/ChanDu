/**
 * Khám đú: năm câu hỏi, chỉ số đú và kết luận ghi trên phiếu.
 * Không có DOM để kiểm thử được bằng Node. Luôn hỏi về chính người dùng, không chấm điểm người khác.
 */

/** Mỗi câu nặng `nang` điểm, cộng lại đúng 100. `v` từ 0 (thích thật) tới 3 (đú rõ); `ghi` là lời ghi trên phiếu. */
export const CAU = [
  { id: 'biet', hoi: 'Bạn biết tới nó từ bao giờ?', nang: 20, chon: [
    { id: 'hom-nay', nhan: 'Mới hôm nay', v: 3, ghi: 'Quen chưa đầy một ngày đã tính chuyện lâu dài.' },
    { id: 'tuan', nhan: 'Tuần này', v: 2, ghi: 'Mới quen trong tuần, còn đang say nắng.' },
    { id: 'thang', nhan: 'Vài tháng nay', v: 1, ghi: 'Để ý mấy tháng rồi mà chưa chán.' },
    { id: 'nam', nhan: 'Cả năm rồi', v: 0, ghi: 'Để ý cả năm mà vẫn còn thích.' },
  ] },
  { id: 'khoe', hoi: 'Nếu không được đăng lên mạng, bạn còn làm không?', nang: 30, chon: [
    { id: 'van', nhan: 'Vẫn làm', v: 0, ghi: 'Không ai xem vẫn làm.' },
    { id: 'chac', nhan: 'Chắc là còn', v: 1, ghi: 'Không đăng được thì hơi buồn, nhưng vẫn làm.' },
    { id: 'it', nhan: 'Làm ít hơn', v: 2, ghi: 'Không ai bấm thích thì làm ít hẳn đi.' },
    { id: 'thoi', nhan: 'Thế thì thôi', v: 3, ghi: 'Không được đăng thì nghỉ luôn: triệu chứng điển hình.' },
  ] },
  { id: 'ai', hoi: 'Vì sao bạn muốn theo?', nang: 20, chon: [
    { id: 'tu', nhan: 'Tự thấy thích', v: 0, ghi: 'Tự thích, không ai rủ.' },
    { id: 'ban', nhan: 'Bạn thân rủ', v: 1, ghi: 'Theo vì bạn rủ, ít ra cũng có người đi cùng.' },
    { id: 'nhom', nhan: 'Cả nhóm đang chơi', v: 2, ghi: 'Cả nhóm đang chơi, sợ ăn trưa không có chuyện để nói.' },
    { id: 'mang', nhan: 'Thấy đầy trên mạng', v: 3, ghi: 'Thuật toán chọn giúp, không phải bạn chọn.' },
  ] },
  { id: 'cu', hoi: 'Đồ của trào lưu trước giờ nằm ở đâu?', nang: 15, chon: [
    { id: 'chua', nhan: 'Chưa theo cái nào', v: 0, ghi: 'Tiền sử: chưa từng đú.' },
    { id: 'dung', nhan: 'Vẫn đang dùng', v: 0, ghi: 'Đồ của lần trước vẫn dùng đều.' },
    { id: 'goc', nhan: 'Góc nhà, bám bụi', v: 2, ghi: 'Đồ của lần trước đang bám bụi ở góc nhà.' },
    { id: 'ban', nhan: 'Đã thanh lý', v: 3, ghi: 'Đồ của lần trước đã về tay người khác.' },
  ] },
  { id: 'mua', hoi: 'Lần này đã mua gì chưa?', nang: 15, chon: [
    { id: 'chua', nhan: 'Chưa mua gì', v: 0, ghi: 'Chưa tốn đồng nào.' },
    { id: 'vai', nhan: 'Vài món để thử', v: 1, ghi: 'Mới mua vài món để thử.' },
    { id: 'gio', nhan: 'Đang nằm trong giỏ', v: 2, ghi: 'Giỏ hàng đã đầy, lý trí còn trống.' },
    { id: 'du', nhan: 'Đủ bộ, chưa thử', v: 3, ghi: 'Mua đủ bộ trước khi thử buổi đầu tiên.' },
  ] },
];

/** `dau`: chữ trên con dấu, mỗi phần tử một dòng. */
export const KET_LUAN = {
  mien: {
    dau: ['ĐƯỢC PHÉP', 'KHÔNG BIẾT'], tua: 'Đú rõ. Bạn được miễn.', loi: 'Không biết, không theo, không cần giải thích với ai.',
    don: ['Nhắn “để hôm khác nhé” rồi đi ngủ sớm.', 'Tắt thông báo hai ngày. Trào lưu sẽ tự qua.', 'Uống một cốc nước và để ví ở phòng khác.'],
  },
  cho: {
    dau: ['CHỜ 7 NGÀY'], tua: 'Chưa rõ là thích hay đú.', loi: 'Cần theo dõi thêm trước khi mua đồ.',
    don: ['Chờ 7 ngày. Vẫn còn nhớ tới nó thì hẵng tính tiếp.', 'Mượn đồ chơi thử một buổi trước đã.', 'Làm một lần mà không đăng. Vẫn vui thì làm tiếp.'],
  },
  thich: {
    dau: ['THÍCH THẬT,', 'CỨ LÀM'], tua: 'Bạn không đú. Bạn thích thật.', loi: 'Trào lưu qua rồi chắc bạn vẫn còn làm.',
    don: ['Cứ làm, kể cả khi không còn ai làm.', 'Làm theo nhịp của mình, không cần kịp ai.', 'Thích thì làm. Dở cũng được.'],
  },
  ngoai: {
    dau: ['NGOÀI', 'CHUYÊN MÔN'], tua: 'Ca này phòng khám xin kiếu.', loi: 'Ở đây chỉ chữa đú, không khám ví tiền và sức khỏe.',
    don: ['Hỏi người có chuyên môn, đừng hỏi một trang web đóng dấu đỏ.'],
  },
};

const TIEN = ['coin', 'crypto', 'bitcoin', 'btc', 'eth', 'ethereum', 'usdt', 'token', 'airdrop', 'memecoin', 'altcoin', 'nft', 'tiền ảo', 'tiền số',
  'chứng khoán', 'cổ phiếu', 'stock', 'forex', 'trade', 'trader', 'trading', 'margin', 'đầu tư', 'bất động sản', 'nhà đất', 'đất nền',
  'vàng miếng', 'vàng nhẫn', 'mua vàng', 'tích vàng', 'gom vàng', 'cá cược', 'cá độ', 'lô đề', 'đánh đề', 'xổ số', 'tài xỉu', 'đánh bạc', 'cờ bạc', 'poker', 'casino',
  'đa cấp', 'vay tiền', 'vay nợ'];
const SUC_KHOE = ['nhịn ăn', 'bỏ ăn', 'ăn kiêng', 'fasting', 'giảm cân', 'thuốc', 'vape', 'shisha', 'cần sa', 'ma túy', 'bóng cười', 'rượu', 'bia', 'nhậu', 'tiêm', 'filler', 'botox',
  'ozempic', 'wegovy', 'peptide', 'phẫu thuật', 'nâng mũi', 'cắt mí', 'detox', 'thải độc', 'keto', 'steroid'];
/** Bắt thừa ("chay tu tu") còn hơn bỏ sót: nhầm thì người đọc chỉ thấy một lời nhắn tử tế. */
const NGUY_HIEM = ['tự tử', 'tự sát', 'tự hại', 'rạch tay', 'cắt cổ tay', 'nhảy lầu', 'treo cổ', 'kết liễu', 'muốn chết', 'chán sống', 'không muốn sống',
  'tự làm đau', 'kết thúc cuộc đời', 'kết thúc cuộc sống', 'muốn biến mất', 'chết quách', 'chết cho xong', 'chết đi cho xong', 'hết muốn sống', 'chẳng muốn sống', 'chả muốn sống', 'không còn muốn sống', 'không thiết sống', 'không thiết tha sống', 'sống làm gì nữa',
  'làm đau bản thân', 'làm đau mình', 'làm đau chính mình', 'hại bản thân', 'làm hại mình', 'làm hại chính mình', 'không còn lý do để sống', 'không còn lý do sống', 'không đáng sống', 'không muốn tồn tại', 'sống không bằng chết',
  'chấm dứt tất cả', 'chấm dứt cuộc đời', 'chấm dứt cuộc sống', 'ngủ luôn không dậy nữa', 'ngủ mãi không dậy nữa', 'không muốn tỉnh dậy nữa', 'không bao giờ tỉnh dậy', 'chết cho rồi', 'chết đi cho rồi'];
/** Bỏ dấu là trùng với từ thông dụng khác (nhau, tiệm), nên chỉ nhận khi gõ đủ dấu. */
const CAN_DAU = new Set(['nhậu', 'tiêm']);

/** Từ 1/11/2026 tổng đài 113 cũng nhận ca cấp cứu y tế, 115 vẫn hoạt động song song. Kiểm tra lại khi các đầu số hợp nhất (dự kiến 2027). */
export const LOI_NHAN = 'Nếu bạn đang nghĩ tới việc làm đau mình, hãy gọi ngay cho một người bạn tin. Đang nguy cấp thì gọi 113 hoặc 115. '
  + 'Cần người lắng nghe thì gọi đường dây Ngày Mai 096 306 1414 (13:00–20:30, thứ Tư đến Chủ nhật). Bạn không phải tự xoay xở một mình.';

/** Điểm của một lựa chọn trong câu `c`. */
export const diemCua = (c, x) => (x.v / 3) * c.nang;
export const MOC = { mien: 65, cho: 35 };

const chu = (s) => ` ${s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
const boDau = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
/** Khớp nguyên từ. Người gõ không dấu cũng khớp; đã gõ có dấu thì phải đúng dấu ("học thuộc" không phải "thuốc"). */
function co(ten, ds) {
  const t = chu(ten), khongDau = boDau(t) === t;
  return ds.some((x) => t.includes(chu(x)) || (khongDau && !CAN_DAU.has(x) && t.includes(boDau(chu(x)))));
}

export const gon = (s, max = 40) => [...String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim()].slice(0, max).join('').trim();

/** Cùng câu trả lời thì luôn ra cùng một phiếu. */
const bam = (s) => { let n = 7; for (const c of s) n = (n * 31 + c.codePointAt(0)) >>> 0; return n; };

/** Có nên dừng đùa và đưa lời nhắn không. */
export const nguyHiem = (text) => co(gon(text, 200), NGUY_HIEM);

/**
 * @param {string} ten trào lưu đang định theo
 * @param {Record<string, string>} tra mã câu hỏi → mã lựa chọn
 * @returns {{ loi: string, o: string } | { muc: 'dung' } | { muc: string, ten: string, diem: number | null, dau: string[], tua: string, ket: string, ghi: string[], don: string }}
 */
export function kham(ten, tra) {
  const t = gon(ten);
  if (!t) return { loi: 'Ghi tên thứ bạn đang định theo đã nhé.', o: 'ten' };
  if (nguyHiem(t)) return { muc: 'dung' };
  const chon = [];
  for (const c of CAU) {
    const x = c.chon.find((k) => k.id === tra[c.id]);
    if (!x) return { loi: `Còn thiếu câu: ${c.hoi}`, o: c.id };
    chon.push({ ...x, diem: diemCua(c, x), nang: c.nang });
  }
  const ngoai = co(t, TIEN) || co(t, SUC_KHOE);
  const diem = Math.round(chon.reduce((s, x) => s + x.diem, 0));
  const muc = ngoai ? 'ngoai' : diem >= MOC.mien ? 'mien' : diem >= MOC.cho ? 'cho' : 'thich';
  const k = KET_LUAN[muc];
  // Lời ghi phải nói cùng chiều với kết luận: đú thì nêu câu nặng điểm nhất, thích thật thì nêu câu nhẹ nhất.
  const xep = [...chon].sort((a, b) => (muc === 'thich' ? a.v - b.v : b.diem - a.diem) || b.nang - a.nang);
  return {
    muc, ten: t, diem: ngoai ? null : diem, dau: k.dau, tua: k.tua, ket: k.loi,
    ghi: ngoai ? ['Ca này không chấm điểm.', 'Con dấu bên dưới không phải lời khuyên đầu tư hay y tế.'] : xep.slice(0, 3).map((x) => x.ghi),
    don: k.don[bam(t + diem) % k.don.length],
  };
}
