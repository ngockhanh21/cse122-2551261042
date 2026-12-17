# Bài 11: Thư viện ảnh danh thắng Việt Nam — `figure` / `figcaption` (`ex11`)

## Mô tả bài tập

Trang web trình bày bộ sưu tập **6 danh thắng tiêu biểu của Việt Nam** trên giao diện nền tối hiện đại, xây dựng bằng HTML5 ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<figure>`, `<figcaption>`, `<footer>`) và CSS3 thuần

- **Bố cục lưới 3 cột đều nhau:** Sử dụng CSS Grid (`grid-template-columns: repeat(3, 1fr); gap: 18px`) trong khung rộng tối đa `1000px`, tự động thu gọn thành 2 cột dưới `900px` và 1 cột dưới `600px`.

- **Thẻ ảnh `<figure>` và chú thích `<figcaption>`:** Mỗi danh thắng (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*, *Fansipan*, *Đồng bằng sông Cửu Long*, *Động Phong Nha*) nằm trong khung nền `#1e293b` bo góc `10px`, xóa lề mặc định bằng `margin: 0`.

- **Đồng bộ kích thước hình ảnh:** Cả 6 bức ảnh gốc khác tỷ lệ được hiển thị đồng đều chiều cao `170px` không méo hình nhờ `height: 170px; object-fit: cover; display: block;` kết hợp khai báo tường minh `width` và `height` trong HTML.

- **Tối ưu giao diện:** Nền tối `#0f172a`, chữ sáng `#e2e8f0`, mô tả phụ `#94a3b8`, quản lý bảng màu qua biến CSS `:root` và hiệu ứng tương tác mượt khi di chuột.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex11` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 11](images/result.png)

> Hình ản được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex11/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
