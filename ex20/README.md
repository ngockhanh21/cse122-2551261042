# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter (`ex20`)

## Mô tả bài tập

Ứng dụng thử nghiệm **13 hiệu ứng ảnh** hoàn toàn thuần **HTML5 + CSS3 + SVG Filter**:

- **Ghi chú quy chuẩn nộp bài:** Theo quy định nộp bài, tệp `bai20.html` trong đề PDF được nộp với tên `ex20/index.html`.

- **Khung trưng bày (`.khung-anh`):** Nền tối `#1c2226`, bo góc `12px`, hiển thị ảnh `images/hoahong.gif` kèm dòng chữ nghệ thuật *“Special For You”* in nghiêng màu vàng ánh kim chuyển sắc (`linear-gradient` + `background-clip: text`).

- **Thanh điều khiển 13 hiệu ứng (`.thanh-nut`):** `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave` (sử dụng `<svg><filter id="song">`), `Mask` và `Alpha`.

- **Tương tác thuần CSS:** Sử dụng `<input type="radio">` kết hợp bộ chọn `:checked ~` để chuyển đổi mượt mà cả 13 hiệu ứng, mặc định nút `Gray` được chọn (`grayscale(1)`) và sáng màu xanh `#0d6efd`. Hỗ trợ `:focus-visible`, `prefers-reduced-motion: reduce` và Responsive dưới `480px`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex20` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 20](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex20/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── hoahong.gif
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
