# Bài 13: Đồng hồ số điện tử thời gian thực — `setInterval` (`ex13`)

## Mô tả bài tập

Trang web hiển thị đồng hồ điện tử thời gian thực định dạng `hh:mm:ss` kết hợp lời chào theo giờ hệ thống, xây dựng bằng HTML5 ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<footer>`), CSS3 và JavaScript thuần

- **Khung đồng hồ nền đen (`#000000`):** Hiển thị 6 ảnh chữ số `00.gif`–`09.gif` tách bằng `Math.floor(n / 10)` và `n % 10`, ngăn cách bởi 2 ảnh dấu hai chấm `haicham.gif` nhấp nháy mỗi giây nhờ `setInterval(..., 1000)`.

- **Lời chào theo thời gian thực:** Tự động lấy giờ máy tính (`new Date().getHours()`) để hiển thị *“Chào buổi sáng”* (trước 12h), *“Chào buổi chiều”* (12h–17h) hoặc *“Chào buổi tối”* (từ 18h trở đi).

- **Tối ưu giao diện:** Quản lý màu sắc bằng biến CSS `:root`, khai báo rõ `width`/`height` cho 8 ảnh GIF chống giật bố cục, hỗ trợ chế độ tối (`prefers-color-scheme: dark`) và Responsive dưới `480px`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex13` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 13](images/result.png)

> Hình ản được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex13/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif ... 09.gif
    ├── haicham.gif
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
