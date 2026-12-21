# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột (`ex18`)

## Mô tả bài tập

Trang bài viết ẩm thực miền Tây Nam Bộ xây dựng bằng HTML5 ngữ nghĩa (`<header>`, `<main>`, `<article>`, `<figure>`, `<aside>`, `<footer>`) và CSS3 hiện đại:

- **Ghi chú quy chuẩn nộp bài:** Theo quy định nộp bài, tệp `bai18.html` trong đề PDF được nộp với tên `ex18/index.html`.

- **Tiêu đề chính 2 dòng:** Dòng trên *“Bông điên điển”* (`30px`, đậm) và dòng dưới *“Món ngon mùa nước nổi”* (`0.6em`, nét thường `400`), cùng tông cam đậm `#E65100`.

- **Bố cục bài báo 2 cột:** Dùng CSS Grid (`2fr 1fr`, `gap: 24px`); cột trái chứa 2 đoạn văn với chữ cái đầu rơi (`p:first-of-type::first-letter`, `3rem`, màu `#E65100`) chỉ áp dụng cho đoạn văn đầu tiên; cột phải là ảnh `Diendien.jpg` bo góc `8px`, có `loading="lazy"` và `decoding="async"`.

- **Hộp phụ “Hương vị miền Nam”:** Thẻ `<aside>` viền xanh lá `2px solid #2E7D32`, nền `#f4fbf4`, tiêu đề in nghiêng, danh sách 7 đặc sản chia 2 cột bằng `columns: 2`.

- **Tối ưu & Accessibility:** Sử dụng biến màu `:root`, hỗ trợ chế độ tối (`prefers-color-scheme: dark`), tôn trọng `prefers-reduced-motion: reduce`, `:focus-visible` và Responsive dưới `640px`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex18` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 18](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex18/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
