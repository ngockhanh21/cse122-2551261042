# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas (`ex21`)

## Mô tả bài tập

Trang cổng thông tin chia 4 vùng rõ rệt bằng **CSS Grid Areas** (thay thế hoàn toàn `<frameset>` lỗi thời), xây dựng thuần **HTML5 + CSS3**:

- **Ghi chú quy chuẩn nộp bài:** Theo quy định nộp bài, tệp `bai21.html` trong đề PDF được nộp với tên `ex21/index.html`.

- **Bản đồ vùng (`grid-template-areas`):** `"banner banner banner"`, `"menu main qc"`, `"footer footer footer"`.

- **Banner (`grid-area: banner`):** Nền đỏ `#C62828` kết hợp ảnh nền `images/Nen_banner.jpg`, logo `images/LogoTT.gif` và tiêu đề *“Hệ thống bài tập Lập trình Web”*.

- **Menu dọc (`grid-area: menu`, rộng `200px`):** Nền chuyển sắc đỏ `#C62828` → `#8E0000` gồm 4 mục liên kết.

- **Nội dung chính (`grid-area: main`):** Tiêu đề *“Bài tập HTML cơ bản”*, thanh chủ đề màu vàng và hộp bài tập thực hành.

- **Quảng cáo (`grid-area: qc`):** Gồm 2 ảnh `images/Qcao01.gif` và `images/Qcao02.gif`.

- **Responsive & Accessibility:** Gộp về 1 cột dưới `768px`, hỗ trợ `:focus-visible`, `prefers-color-scheme: dark` (giữ nguyên mã màu thương hiệu) và `prefers-reduced-motion: reduce`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex21` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 21](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex21/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    ├── Qcao02.gif
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
