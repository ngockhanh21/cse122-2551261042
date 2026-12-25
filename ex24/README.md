# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (`ex24`)

## Mô tả bài tập

Bảng giá khoá học 3 gói (**Starter**, **Pro**, **Team**) xây dựng thuần **HTML5 + CSS3** (không nạp Bootstrap, không dùng JavaScript):

- **Ghi chú quy chuẩn nộp bài:** Theo quy định nộp bài, tệp `bai24.html` trong đề PDF được nộp với tên `ex24/index.html`.

- **Bố cục lưới & Flexbox:** `grid-template-columns: repeat(3, 1fr)`, `gap: 24px`; mỗi thẻ `.plan` dùng Flexbox dọc với `.plan-features { flex: 1 }` để 3 thẻ cao bằng nhau và 3 nút thẳng hàng ở đáy.

- **Gói nổi bật (`.plan.hot`):** Viền `2px solid #4f46e5`, nâng cao `transform: translateY(-10px)`, đổ bóng `rgba(79, 70, 229, 0.22)`, nút **“Đăng ký ngay”** nền `#4f46e5` chữ trắng.

- **Cập nhật đề 10/12/2026:** Gói **Pro** sử dụng nội dung **Bootstrap 6**.

- **Responsive & Accessibility:** Dưới `768px` chuyển thành 1 cột và bỏ `translateY` của `.plan.hot`; hỗ trợ `aria-labelledby`, `:focus-visible`, `prefers-reduced-motion: reduce` và Dark Mode.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex23` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 23](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex24/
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
