# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ” (`ex19`)

## Mô tả bài tập

Trang giới thiệu địa danh du lịch **Mũi Né** xây dựng bằng HTML5 ngữ nghĩa (`<header>`, `<main>`, `<article>`, `<figure>`, `<figcaption>`, `<footer>`) và CSS3 hiện đại:

- **Ghi chú quy chuẩn nộp bài:** Theo quy định nộp bài, tệp `bai19.html` trong đề PDF được nộp với tên `ex19/index.html`.

- **Bố cục 2 cột ảnh trái – chữ phải:** Sử dụng CSS Grid (`300px 1fr`, `gap: 28px`), tự động chuyển về 1 cột dưới `720px`.

- **Cột trái:** Ảnh `images/muine.jpg` bo góc `8px`, đổ bóng `box-shadow`, có `loading="lazy"`, `decoding="async"` và chú thích *“Đồi cát Mũi Né”*.

- **Cột phải:** Tiêu đề vàng đồng `#C9A227` cỡ `28px` có bóng đổ kép (`text-shadow`); khung nội dung viền nét đứt cam `2px dashed #E07B00`, bo góc `8px`, gồm 2 đoạn văn có tô nổi bật các từ khóa địa danh (*Phan Thiết*, *đồi cát Mũi Né*, *Bình Thuận*, *Hòn Rơm*).

- **Tối ưu & Accessibility:** Sử dụng biến màu `:root`, hỗ trợ chế độ tối (`prefers-color-scheme: dark`), tôn trọng `prefers-reduced-motion: reduce` và trạng thái `:focus-visible`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex19` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 19](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex19/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── muine.jpg
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
