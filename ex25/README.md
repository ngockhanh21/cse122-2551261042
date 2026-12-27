# Bài 25: Trang du lịch với Navbar & Grid (`ex25`)

## Mô tả bài tập

Trang chủ giới thiệu các điểm đến du lịch **CSE.TLU Travel** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN:

- **Ghi chú quy chuẩn nộp bài:** Tệp chính là `ex25/index.html`, CSS tùy chỉnh tại `ex25/css/style.css`, JS Bootstrap 6 nạp dạng `type="module"`.

- **Navbar Drawer:** `<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">` kết hợp `<dialog class="drawer drawer-end" id="menu">`, tự hiển thị ngang ở `>= 1024px` và thu vào nút hamburger dưới `1024px`.

- **Hero Banner:** `.container.py-7` $\rightarrow$ `.p-7.mb-7.bg-white.rounded-5.shadow-sm`, tiêu đề `h1.fs-3xl.fw-bold` *“Khám phá Việt Nam”*.

- **Lưới 12 cột & Card đồng chiều cao:** `.row.g-7` và `.md:col-4` cho 3 địa danh (*Vịnh Hạ Long*, *Thác Bản Giốc*, *Đỉnh Fansipan*) với `.card.h-100.shadow-sm` và ảnh `.card-img-top` cao `180px` (`object-fit: cover`).

- **Chân trang:** `.bg-black.fg-white.text-center.py-5.mt-7`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex25` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 25](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex25/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
