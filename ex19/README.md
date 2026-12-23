# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ” (`ex19`)

## Mô tả bài tập
Trang giới thiệu địa danh du lịch **Mũi Né** xây dựng bằng HTML5 ngữ nghĩa (`<header>`, `<main>`, `<article>`, `<figure>`, `<figcaption>`, `<footer>`) và CSS3 hiện đại:

- **Ghi chú quy chuẩn nộp bài:** Theo quy định nộp bài, tệp `bai19.html` trong đề PDF được nộp với tên `ex19/index.html`.

- **Bố cục 2 cột ảnh trái – chữ phải:** Sử dụng CSS Grid (`300px 1fr`, `gap: 28px`), tự động chuyển về 1 cột dưới `720px`.

- **Cột trái:** Ảnh `images/muine.jpg` bo góc `8px`, đổ bóng `box-shadow`, có `loading="lazy"`, `decoding="async"` và chú thích *“Đồi cát Mũi Né”*.

- **Cột phải:** Tiêu đề vàng đồng `#C9A227` cỡ `28px` có bóng đổ kép (`text-shadow`); khung nội dung viền nét đứt cam `2px dashed #E07B00`, bo góc `8px`, gồm 2 đoạn văn có tô nổi bật các từ khóa địa danh (*Phan Thiết*, *đồi cát Mũi Né*, *Bình Thuận*, *Hòn Rơm*).

- **Tối ưu & Accessibility:** Sử dụng biến màu `:root`, hỗ trợ chế độ tối (`prefers-color-scheme: dark`), tôn trọng `prefers-reduced-motion: reduce` và trạng thái `:focus-visible`.