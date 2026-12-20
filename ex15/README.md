# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản — Calculator (`ex15`)

## Mô tả bài tập

Ứng dụng máy tính bỏ túi (Calculator) hoạt động thực tế, xây dựng bằng HTML5 ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<button>`, `<footer>`), CSS Grid và JavaScript thuần:

- **Vỏ máy tính & Màn hình:** Rộng `320px`, nền `#111827`, bo góc `16px`, đổ bóng sâu; màn hình xanh rêu tối `#022c22`, chữ xanh lá sáng `#4ade80` phông monospace căn phải hiển thị 2 dòng (*biểu thức* và *kết quả `34px`*).

- **Bàn phím lưới `4 × 5`:** Sử dụng `grid-template-columns: repeat(4, 1fr)`, nút `0` kéo dài 2 cột (`grid-column: span 2`), phân màu rõ ràng cho nhóm phím số (`#25313f`), phép tính (`#0d6efd`), `C` (`#dc2626`) và `=` (`#16a34a`).

- **Tính toán an toàn & Hỗ trợ bàn phím:** Kiểm soát chặt ký tự biểu thức, tự động chuyển đổi `×`, `÷`, `−` sang toán tử chuẩn, bắt lỗi chia cho `0`, hỗ trợ cả bấm chuột lẫn gõ phím vật lý (`Enter`, `Backspace`, `Escape`).

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex15` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 15](images/result.png)

> Hình ản được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex15/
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
