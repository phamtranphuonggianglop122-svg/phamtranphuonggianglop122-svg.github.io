# Thu Hà — Portfolio 2026 · Cosmos

Portfolio thiết kế thời trang của **Nguyễn Hoàng Thu Hà**: dạng cuộn, chủ đề vũ trụ (WebGL tinh vân, sao siêu tốc, thiên hà tác phẩm, khối trang 3D).

## Cấu trúc

```
index.html          Trang chính
css/style.css       Giao diện & hiệu ứng
css/images.css      Khai báo ảnh (trỏ tới assets/img)
js/main.js          Toàn bộ hiệu ứng cuộn, WebGL, con trỏ sao chổi, dữ liệu dự án
assets/img/         Ảnh (.webp) — avatar.webp là ảnh đại diện
assets/favicon.svg  Icon tab
.nojekyll           Để GitHub Pages phục vụ file nguyên bản
```

## Đăng lên GitHub Pages

1. Tạo repository mới trên GitHub (ví dụ `thuha-portfolio`), chọn **Public**.
2. Bấm **Add file → Upload files**, kéo **toàn bộ nội dung bên trong** thư mục này vào (index.html phải nằm ở gốc repo, không nằm trong thư mục con). Bấm **Commit changes**.
3. Vào **Settings → Pages** → mục *Build and deployment* chọn **Deploy from a branch** → Branch **main**, thư mục **/(root)** → **Save**.
4. Đợi 1–2 phút, trang sẽ có ở `https://<tên-tài-khoản>.github.io/thuha-portfolio/`.

> Lưu ý: file `.nojekyll` bắt đầu bằng dấu chấm nên có thể bị ẩn khi kéo thả. Nếu không thấy, có thể bỏ qua — trang vẫn chạy bình thường.

## Chỉnh nội dung

- **Thông tin cá nhân, email, mạng xã hội:** sửa trực tiếp trong `index.html` (phần `#about` và `#contact`).
- **Tên, mô tả dự án:** trong `js/main.js`, mảng `const P=[...]`.
- **Đổi ảnh:** thay file trong `assets/img/` bằng ảnh mới **cùng tên** (nên dùng .webp, dài nhất ~800px). Ví dụ đổi ảnh đại diện: thay `assets/img/avatar.webp`.

## Xem thử trên máy

Mở `index.html` bằng Chrome là chạy được, không cần cài gì thêm.
