# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột (`ex18`)

## Mô tả bài tập

Trang bài viết ẩm thực miền Tây Nam Bộ xây dựng bằng HTML5 ngữ nghĩa (`<header>`, `<main>`, `<article>`, `<figure>`, `<aside>`, `<footer>`) và CSS3 hiện đại:

- **Ghi chú quy chuẩn nộp bài:** Theo quy định nộp bài, tệp `bai18.html` trong đề PDF được nộp với tên `ex18/index.html`.

- **Tiêu đề chính 2 dòng:** Dòng trên *“Bông điên điển”* (`30px`, đậm) và dòng dưới *“Món ngon mùa nước nổi”* (`0.6em`, nét thường `400`), cùng tông cam đậm `#E65100`.

- **Bố cục bài báo 2 cột:** Dùng CSS Grid (`2fr 1fr`, `gap: 24px`); cột trái chứa 2 đoạn văn với chữ cái đầu rơi (`p:first-of-type::first-letter`, `3rem`, màu `#E65100`) chỉ áp dụng cho đoạn văn đầu tiên; cột phải là ảnh `Diendien.jpg` bo góc `8px`, có `loading="lazy"` và `decoding="async"`.

- **Hộp phụ “Hương vị miền Nam”:** Thẻ `<aside>` viền xanh lá `2px solid #2E7D32`, nền `#f4fbf4`, tiêu đề in nghiêng, danh sách 7 đặc sản chia 2 cột bằng `columns: 2`.

- **Tối ưu & Accessibility:** Sử dụng biến màu `:root`, hỗ trợ chế độ tối (`prefers-color-scheme: dark`), tôn trọng `prefers-reduced-motion: reduce`, `:focus-visible` và Responsive dưới `640px`.