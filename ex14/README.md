# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” (`ex14`)

## Mô tả bài tập

Trang chuyên đề giới thiệu **6 kỳ quan thiên nhiên Việt Nam** dạng lưới thẻ, kết xuất động từ mảng đối tượng JavaScript, xây dựng bằng HTML5 ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<article>`, `<footer>`), CSS3 và JavaScript thuần

- **Dải tiêu đề & Dẫn nhập:** `<header>` nền xanh lá `#2E7D32`, tiêu đề chữ vàng tươi `#FFEB3B` căn giữa; đoạn dẫn nhập chữ xanh đậm `#1b5e20` in nghiêng kèm đường kẻ phân cách `#e0e6df`.

- **Lưới thẻ 3 cột × 2 hàng:** Sử dụng CSS Grid (`repeat(3, 1fr)`, `gap: 18px`), tự động chuyển thành 2 cột dưới `900px` và 1 cột dưới `600px`.

- **Thẻ kỳ quan kết xuất động:** Dữ liệu 6 danh thắng (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*, *Fansipan*, *Đồng bằng sông Cửu Long*, *Động Phong Nha*) được lưu trong mảng đối tượng `wonders` và tạo DOM an toàn bằng `DocumentFragment`. Mỗi ảnh cao `150px` (`object-fit: cover`) có viền đáy `3px solid #2E7D32`.

- **Tối ưu giao diện:** Khai báo biến màu `:root`, hỗ trợ chế độ tối (`prefers-color-scheme: dark`) và thông báo `<noscript>` dự phòng.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex14` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 14](images/result.png)

> Hình ản được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex14/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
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
