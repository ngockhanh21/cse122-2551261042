# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap (`ex26`)

## Mô tả bài tập

Biểu mẫu **“Đăng ký Câu lạc bộ Lập trình Web”** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN và JavaScript ES6+:

- **Ghi chú quy chuẩn nộp bài:** Gồm `ex26/index.html`, `ex26/css/style.css`, `ex26/js/script.js`; JS Bootstrap 6 nạp dạng `type="module"`.

- **Giao diện thẻ & lưới biểu mẫu:** Thẻ `.card.club-card.shadow-sm.mx-auto` (`max-width: 720px`) có header màu xanh lá `.bg-success.fg-contrast-success`, form lưới `form.row.g-5` với `md:col-6`, `.form-field`, `<select class="form-control">`, `input.radio`, `input.check` và nút `.btn-solid`.

- **Xác thực & thông báo:** Sử dụng `data-bs-validate`, `checkValidity()` trong `js/script.js`; khi hợp lệ hiển thị hộp `.alert.theme-success` (`#ketQua`), khi bấm **Nhập lại** tự động ẩn hộp thông báo.

- **Accessibility:** Mọi điều khiển đều liên kết `<label for="...">`, nhóm radio đặt trong `<fieldset>`/`<legend>`, có `:focus-visible` và `prefers-reduced-motion: reduce`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex26` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 26](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình desktop (khung biểu mẫu tối đa `720px`). Khi thu nhỏ màn hình xuống di động (`<= 576px`), các cột và nút bấm sẽ tự động xếp chồng gọn gàng.

## Cấu trúc thư mục

```text
ex26/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
