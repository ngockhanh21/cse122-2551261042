# Bài 16: Ứng dụng Quản lý danh sách việc cần làm — To-do List (`ex16`)

## Mô tả bài tập

Ứng dụng **Danh sách việc cần làm (To-do List)** tương tác hoàn toàn bằng JavaScript, xây dựng bằng HTML5 ngữ nghĩa (`<main>`, `<article>`, `<header>`, `<form>`, `<ul>`, `<li>`, `<footer>`), CSS3 và JavaScript thuần:

- **Khung thẻ & Tiêu đề:** Rộng tối đa `600px`, bo góc `12px`, nền trắng đổ bóng nhẹ; `<header>` nền tím đậm `#6d28d9`, chữ trắng.

- **Thanh nhập công việc mới:** Dùng `<form>` hỗ trợ tự động cả phím **Enter** và nút **Thêm** (`#6d28d9`), tự động xóa trắng và đưa con trỏ về ô nhập sau khi thêm.

- **Quản lý danh sách công việc:** Lưu trữ bằng mảng trạng thái `todos` trong JavaScript; kết xuất DOM an toàn bằng `DocumentFragment`. Hỗ trợ đánh dấu hoàn thành (`.done`: ô kiểm tô tím `#6d28d9`, chữ gạch ngang màu `#9ca3af`) và nút **Xoá** (`#fde2e2` / `#b91c1c`).

- **Bộ đếm thời gian thực & Hỗ trợ tiếp cận:** Tự động cập nhật *“Còn X việc chưa hoàn thành”* qua `aria-live="polite"`, hỗ trợ điều hướng bàn phím với `:focus-visible`, biến màu `:root`, chế độ tối (`prefers-color-scheme: dark`) và Responsive dưới `480px`.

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
ex16/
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
