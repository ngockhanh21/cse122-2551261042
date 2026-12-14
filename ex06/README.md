# Bài 06: Bảng danh sách “Các món ngon Hà Nội” (`ex06`)

## Giới thiệu bài tập

Trang web trình bày bảng danh sách 8 món đặc sản truyền thống của Hà Nội, xây dựng bằng HTML5 ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<table>`, `<thead>`, `<tbody>`, `<th scope="col">`, `<td>`) và CSS3 hiện đại

- **Bố cục 2 cột CSS Grid:** Sử dụng `grid-template-columns: 220px 1fr` đặt hình ảnh minh họa (`images/Bat.gif`, khai báo tường minh `width="220" height="220"`) bên trái và bảng danh sách món ăn bên phải.

- **Định dạng bảng chuẩn ngữ nghĩa:** Tiêu đề bảng nền cam đậm (`#E65100`) chữ trắng nổi bật; các dòng dữ liệu dùng thẻ `<td>` với đường kẻ ngang phân tách (`#E0D6C2`) và hiệu ứng tô màu xen kẽ (`nth-child(odd)` / `nth-child(even)`).

- **Tối ưu giao diện & SEO:** Khai báo `<meta name="description">`, quản lý bảng màu tập trung qua biến CSS `:root`, hỗ trợ chế độ tối (`prefers-color-scheme: dark`) và tự động chuyển thành 1 cột trên màn hình dưới `600px`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex06` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 06](images/result.png)

> Hình ản được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex06/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── Bat.gif
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
