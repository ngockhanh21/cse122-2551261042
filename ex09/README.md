# Bài 09: Trang Hồ sơ cá nhân trực tuyến (`ex09`)

## Mô tả bài tập

Trang web giới thiệu Hồ sơ cá nhân trực tuyến (CV Online) bố cục 2 cột hiện đại, xây dựng bằng HTML5 ngữ nghĩa (`<main>`, `<article>`, `<aside>`, `<header>`, `<section>`, `<nav>`, `<footer>`) và CSS3 thuần

- **Khung thẻ CV:** Rộng tối đa `860px`, bo góc `12px`, chia lưới 2 cột bằng CSS Grid (`280px 1fr`), tự động xếp dọc 1 cột trên màn hình dưới `768px`.

- **Chân trang:** Hiển thị copyright và ngày cập nhật cuối cùng.

- **Cột thông tin trái:** Nền xanh chuyển sắc (`linear-gradient(180deg, #1565C0, #0d3f7a)`), ảnh đại diện chữ viết tắt `NA` hình tròn (`110px × 110px`, `border-radius: 50%`) vẽ hoàn toàn bằng Flexbox + CSS, họ tên, chức danh và danh sách liên hệ.

- **Cột nội dung phải:** Nền trắng sạch sẽ, phân chia 4 mục (*Giới thiệu*, *Kỹ năng*, *Học vấn*, *Liên kết*) với tiêu đề `<h2>` gạch chân thanh lịch và 5 thẻ kỹ năng dạng viên thuốc (`HTML5`, `CSS3`, `JavaScript`, `Bootstrap`, `Git`).

- **Tối ưu giao diện & trợ năng:** Quản lý hệ thống màu tập trung qua biến CSS `:root`, hỗ trợ chế độ nền tối (`prefers-color-scheme: dark`) và đầy đủ thuộc tính `role`, `aria-hidden` cho trình đọc màn hình.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex09` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 09](images/result.png)

> Hình ản được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex09/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── result.png
```

## Liên hệ

- Họ và tên: Bùi Ngọc Khánh
- Mã sinh viên: 2551261042
- Lớp: 67TTNT1
- Trường: Đại học Thủy Lợi
- Email: [khanhngocbui.ai@gmail.com](mailto:khanhngocbui.ai@gmail.com)
