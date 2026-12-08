# Bài 02: Quảng cáo tour du lịch “Hành trình Trung Hoa” (`ex02`)

## Mô tả bài tập

Trang web giới thiệu chương trình tour du lịch khám phá Trung Hoa của Công ty Du lịch Hoàn Mỹ, xây dựng bằng HTML5 ngữ nghĩa (`<article>`, `<header>`, `<section>`, `<footer>`, `<img>`) kết hợp CSS3 hiện đại.

- Nền chuyển sắc tông vàng ấm áp (`linear-gradient(160deg, #C9A227, #A8861B)`) đồng bộ toàn trang, chữ trắng nổi bật, tiêu đề căn giữa có hiệu ứng đổ bóng `text-shadow`.

- Hình ảnh Vạn Lý Trường Thành (`images/greatwall.jpg`) khai báo tường minh `width="260" height="170"`, viền trắng bán trong suốt, căn nổi bên phải (`float: right`) kèm nền dự phòng khi ảnh lỗi.

- Đoạn văn giới thiệu các điểm đến (Vạn Lý Trường Thành, Thập Tam Lăng, Cung Điện Mùa Hè, Thiên An Môn, Thượng Hải, Hàng Châu) căn đều hai lề (`text-align: justify`) và chân trang thông tin liên hệ.

- Quản lý màu tập trung qua biến CSS `:root`, hỗ trợ chế độ tối (`prefers-color-scheme: dark`) và tối ưu hiển thị di động dưới `600px`.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex01` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 01](images/result.png)

> Hình ản được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex02/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── greatwall.jpg
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](khanhngocbui.ai@gmail.com)
