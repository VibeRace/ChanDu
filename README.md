# Chán Đú

**Bạn thích thật, hay đang chạy theo?** Trả lời năm câu, nhận phiếu khám có đóng dấu. Lỡ đú rồi bỏ thì dựng cho nó một tấm bia.

Dùng ngay tại **https://viberace.github.io/ChanDu/**, không cần cài đặt hay tài khoản. Đây là Tập #02 của [VibeRace](https://viberace.github.io/), sau [Chán Chạy](https://viberace.github.io/ChanChay/).

![Phiếu khám đú cạnh một tấm bia](web/mau.png)

## Có gì

- **Khám đú:** gõ thứ bạn đang định theo, trả lời năm câu, nhận chỉ số đú trên 100 và một con dấu:

  | Chỉ số | Con dấu |
  |---|---|
  | Dưới 35 | Thích thật, cứ làm |
  | 35–64 | Chờ 7 ngày |
  | Từ 65 | Được phép không biết |

- **Nghĩa địa đú:** mỗi trào lưu đã bỏ có một tấm bia ghi hưởng dương, năm mất, chi phí và lý do. Sửa, đào lên, xuất ảnh từng bia hoặc cả nghĩa địa, và ẩn được chi phí.

Bảng điểm đầy đủ có ngay trên trang, mục "Chỉ số đú tính thế nào?". Điểm được đặt cho vui, không dựa trên nghiên cứu nào.

## Riêng tư

- Mọi thứ được tính trong trình duyệt. Trang chặn kết nối gửi dữ liệu ra ngoài bằng Content-Security-Policy (`connect-src 'none'`), không dùng thư viện ngoài hay công cụ đếm lượt xem.
- Bia lưu trong `localStorage` của trình duyệt, nên mất khi xóa dữ liệu duyệt web. Câu trả lời khám đú không được lưu.
- GitHub Pages, nơi đặt trang, vẫn thấy địa chỉ IP của người mở trang.

## Nguyên tắc nội dung

Xin giữ ba điều này khi góp câu chữ:

1. Chỉ hỏi và cười chính người dùng, không chấm điểm người khác.
2. Chuyện tiền bạc và sức khỏe luôn ra dấu *Ngoài chuyên môn*, không bao giờ ra *Cứ làm*.
3. Nội dung tự hại không ra phiếu đùa mà hiện lời nhắn kèm số điện thoại hỗ trợ. Việt Nam dự kiến hợp nhất các đầu số khẩn cấp trong năm 2027, nên cần kiểm tra lại các số trong `LOI_NHAN` (`web/js/kham.js`) theo thời gian.

## Phát triển

JavaScript thuần, không có bước build, không có thư viện ngoài. Cần Node 22 trở lên để chạy kiểm thử và Python 3 để mở trang trên máy.

```bash
npm run dev
```

```bash
npm test
```

| File | Việc |
|---|---|
| `web/js/kham.js` | Câu hỏi, điểm, kết luận, danh sách từ (không có DOM) |
| `web/js/bia.js` | Kiểm tra, đọc lại và tổng kết bia (không có DOM) |
| `web/js/anh.js` | Vẽ phiếu và nghĩa địa bằng Canvas |
| `web/js/app.js` | Giao diện |
| `test/anh-thu.html` | Vẽ các ảnh mẫu, ảnh xem trước và biểu tượng để xem bằng mắt |

Mở http://127.0.0.1:8791 sau khi chạy `npm run dev`. Đẩy lên `main` thì GitHub Actions chạy kiểm thử rồi đăng thư mục `web/` lên GitHub Pages.

## Góp ý

Mở một [issue](https://github.com/VibeRace/ChanDu/issues): câu hỏi hay hơn, từ bị bắt nhầm, hoặc trào lưu xứng đáng có bia mẫu.

Giấy phép [MIT](LICENSE).
