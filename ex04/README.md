# Bài 04: Trang giới thiệu thành phố Đà Nẵng (`ex04`)

## 1. Giới thiệu bài tập

Trang web giới thiệu thành phố Đà Nẵng – thành phố đáng sống bên bờ sông Hàn, xây dựng bằng HTML5 ngữ nghĩa (`<main>`, `<article>`, `<header>`, `<section>`, `<img>`) và CSS3 hiện đại

- **Tiêu đề chính 2 dòng:** Sử dụng `span { display: block; font-size: 0.7em; }` phân cấp rõ ràng tên thành phố **ĐÀ NẴNG** và khẩu hiệu **THÀNH PHỐ ĐÁNG SỐNG**.

- **Ảnh banner toàn cảnh:** Tệp `images/da-nang.jpg` khai báo tường minh `width="764" height="280"`, cắt khung sắc nét bằng `object-fit: cover` kết hợp hiệu ứng chuyển động `transform: scale(1.02)` khi di chuột.

- **Điểm nhấn nội dung:** Chữ cái đầu đoạn văn phóng to (Drop Cap `::first-letter`) màu đỏ nhấn (`#C62828`) và dải băng tiêu đề phụ `<section class="subtitle-bar">` nền xanh `#1565C0` có hiệu ứng `transform: translateX(4px)`.

- **Hệ thống giao diện:** Toàn bộ màu sắc quản lý tập trung qua biến CSS `:root`, tự động thích ứng chế độ tối (`prefers-color-scheme: dark`) và tối ưu hiển thị di động dưới `600px`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex04` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 04](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex04/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── result.png
    └── da-nang.jpg
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](khanhngocbui.ai@gmail.com)