# Bài 28: Trình chiếu ảnh Carousel & Tabs (`ex28`)

## Mô tả bài tập

Trang **“Khám phá điểm đến”** kết hợp **Carousel** (`scroll-snap`) và **Nav Pills / Tabs** của **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN:

- **Ghi chú quy chuẩn nộp bài:** Gồm `ex28/index.html`, `ex28/css/style.css` và thư mục `ex28/images/`; JavaScript Bootstrap 6 nạp dạng `type="module"`.

- **Carousel `#trinh`:** `.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` với `data-bs-autoplay="true"`, 3 slide (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*), ảnh cao `360px` (`object-fit: cover`), hộp chú thích nền đen mờ 50% và hàng điều khiển `.carousel-overlay-controls` (Trước → 3 chấm chỉ mục → Tiếp).

- **Nav Pills & Tabs:** `ul.nav.nav-pills` căn giữa trong `.d-flex.justify-content-center.mt-9`, dùng chung `data-bs-toggle="tab"` để chuyển 3 nội dung (`#t1` Giới thiệu, `#t2` Lịch trình, `#t3` Chi phí).

- **Accessibility & Responsive:** Đầy đủ `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, `aria-labelledby`, `:focus-visible`, `prefers-reduced-motion: reduce` và tối ưu chiều cao ảnh trên di động.

## Yêu cầu môi trường

- Trình duyệt hiện đại hỗ trợ ES Module và CSS `scroll-snap` (Chrome/Edge 110+, Firefox 113+, Safari 16+).
- Kết nối Internet để tải tài nguyên **Bootstrap `6.0.0-alpha.2`** từ CDN jsDelivr.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex28` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 28](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình desktop (khung nội dung tối đa `900px`) và chế độ sáng. Khi thu nhỏ màn hình xuống di động (`<= 576px`) hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex28/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
