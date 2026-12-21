# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript — Form Validation (`ex17`)

## Mô tả bài tập

Biểu mẫu **Đăng ký tài khoản** có kiểm tra dữ liệu đầu vào phía trình duyệt (Client-side Validation) bằng JavaScript thuần:

- **Ghi chú quy chuẩn nộp bài:** Theo quy định nộp bài, tệp `bai17.html` trong đề PDF được nộp với tên `ex17/index.html`.

- **4 trường kiểm tra:** Họ và tên (không rỗng, tối thiểu 2 ký tự), Email (biểu thức chính quy kiểm tra `@` và tên miền), Mật khẩu (tối thiểu 6 ký tự) và Xác nhận mật khẩu (khớp chính xác ô Mật khẩu).

- **Phản hồi trực quan & Accessibility:** Ô lỗi chuyển viền đỏ `#dc2626` nền `#fef2f2` kèm thông báo `✗ [Lý do lỗi]`; ô hợp lệ chuyển viền xanh lá `#16a34a` kèm `✓ Hợp lệ`. Sử dụng `aria-required`, `aria-describedby`, `aria-invalid`, `aria-live="polite"`, biến màu `:root`, Dark Mode và `prefers-reduced-motion`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex16` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 16](images/result.png)

> Hình ản được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex17/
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
