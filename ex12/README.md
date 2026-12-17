# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm (`ex12`)

## Mô tả bài tập

Ứng dụng web mô phỏng tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu tương tác, xây dựng bằng HTML5 ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<form>`, `<label>`, `<footer>`), CSS3 và JavaScript thuần

- **Tờ lịch bloc:** Hiển thị 4 dòng căn giữa gồm Năm (`14px`, `#C62828`), Tháng (`18px`, `#1565C0`), Ngày (`52px`, đậm, `#C62828`) và Thứ trong tuần (`18px`, `#1565C0`) tự động tính bằng `new Date(year, month - 1, day)` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.

- **Lời chào theo thời gian thực:** Tự động lấy giờ máy tính (`new Date().getHours()`) để hiển thị *“Chào buổi sáng!”* (trước 12h), *“Chào buổi chiều!”* (12h–17h) hoặc *“Chào buổi tối!”* (từ 18h trở đi).

- **Biểu mẫu tra cứu không tải lại trang:** Viền `2px solid #1565C0`, kiểm tra chặt chẽ ngày hợp lệ (chặn ngày ảo như `30/02`) và ngăn tải lại trang bằng `event.preventDefault()`.

- **Giao diện tối ưu:** Sử dụng ảnh nền lặp `images/Nen.gif`, biến màu `:root`, hỗ trợ chế độ tối (`prefers-color-scheme: dark`) và tự động xuống dòng trên màn hình dưới `480px`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex12` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 12](images/result.png)

> Hình ản được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex12/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── Nen.gif
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
