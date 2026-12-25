# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS (`ex22`)

## Mô tả bài tập

Trang minh họa kỹ thuật **Dark / Light Theme** hiện đại bằng CSS Custom Properties (`:root`, `body.toi`), nút gạt hình viên thuốc `.cong-gat` và JavaScript ES6+:

- **Ghi chú quy chuẩn nộp bài:** Theo quy định nộp bài, tệp `bai22.html` trong đề PDF được nộp với tên `ex22/index.html`.

- **Biến màu CSS:** Chế độ Sáng (`:root`) với `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`; chế độ Tối (`body.toi`) với `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.

- **Nút gạt (`.cong-gat`, `64px × 32px`):** Sử dụng `<button role="switch" aria-checked="...">` có chấm tròn trắng trượt mượt khi thêm/bỏ class `.toi` trên `<body>`.

- **UX & Accessibility:** Cập nhật dòng trạng thái qua `aria-live="polite"`, lưu lựa chọn bằng `localStorage`, hỗ trợ `:focus-visible`, `prefers-reduced-motion: reduce` và Responsive dưới `480px`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex22` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 22](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex22/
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
