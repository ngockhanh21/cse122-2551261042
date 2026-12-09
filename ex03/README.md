# Bài 03: Trang giới thiệu Di sản Vịnh Hạ Long (`ex03`)

## Mô tả bài tập

- Trang web giới thiệu Di sản Vịnh Hạ Long của Việt Nam, xây dựng bằng HTML5 ngữ nghĩa (`<article>`, `<header>`, `<section>`, `<footer>`, `<img>`) kết hợp CSS3 hiện đại.

- Nền chuyển sắc tông xanh biển (`linear-gradient(160deg, #1E90FF, #00BFFF)`) đồng bộ toàn trang, chữ trắng nổi bật, tiêu đề căn giữa có hiệu ứng đổ bóng `text-shadow`.

- Hộp dẫn nhập sapo nổi bật với nền xanh đậm (`#0b3d5c`), chữ trắng in nghiêng; đoạn thân bài đầu tiên tạo điểm nhấn chữ cái đầu phóng to (Drop Cap `::first-letter`).

- Hình ảnh Vịnh Hạ Long (`images/vinh-ha-long.jpg`) khai báo tường minh `width="280" height="190"`, căn nổi bên phải (`float: right`) trên màn hình lớn và chuyển thành khối toàn chiều rộng dưới `600px`.

- Quản lý màu tập trung bằng biến CSS `:root`, tự động hỗ trợ chế độ tối (`prefers-color-scheme: dark`).

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex03` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 03](images/result.png)

> Hình ản được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## 2. Cấu trúc thư mục

```text
ex03/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── vinh-ha-long.jpg
    └── result.png 
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](khanhngocbui.ai@gmail.com)
