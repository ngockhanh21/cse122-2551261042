# Bài 05: Trang giới thiệu Công ty Hoa tươi Nhân Ái (`ex05`)

## Giới thiệu bài tập

Trang web giới thiệu Công ty Hoa tươi Nhân Ái với bố cục 2 cột gọn gàng, xây dựng bằng HTML5 ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<footer>`, `<ul>`) và CSS3 hiện đại

- **Bố cục 2 cột CSS Grid:** Sử dụng `grid-template-columns: 220px 1fr` đặt hình ảnh hoa hồng (`images/Rose.gif`, khai báo tường minh `width="220" height="260"`) bên trái và nội dung giới thiệu bên phải.

- **Định dạng danh sách đặc trưng:** Tiêu đề mục nổi bật trên nền hồng phấn (`#FFC0CB`), mục *1. Giới thiệu* sử dụng dấu đầu dòng hình vuông (`list-style-type: square`) và mục *2. Liên hệ* sử dụng dấu đầu dòng hình tròn rỗng (`list-style-type: circle`).

- **Tối ưu giao diện & SEO:** Khai báo thẻ `<meta name="description">`, quản lý bảng màu tập trung qua biến CSS `:root`, hỗ trợ chế độ tối (`prefers-color-scheme: dark`) và tự động chuyển thành 1 cột trên màn hình dưới `600px`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex05` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 05](images/result.png)

> Hình ản được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex05/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── Rose.gif
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
