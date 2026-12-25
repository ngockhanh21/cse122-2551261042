# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom (`ex23`)

## Mô tả bài tập

Thư viện ảnh 6 danh thắng Việt Nam xây dựng thuần **HTML5 + CSS3**:

- **Ghi chú quy chuẩn nộp bài:** Theo quy định nộp bài, tệp `bai23.html` trong đề PDF được nộp với tên `ex23/index.html`.

- **Lưới ảnh 3 cột:** `grid-template-columns: repeat(3, 1fr)`, `gap: 18px`, tự động chuyển sang 2 cột (`<= 900px`) và 1 cột (`<= 600px`).

- **Ô ảnh (`.o-anh`) & Hover Zoom:** Bo góc `12px`, đổ bóng mềm, `overflow: hidden`; ảnh cao `180px` (`object-fit: cover`) phóng to mượt `transform: scale(1.12)` khi rê chuột.

- **Lớp phủ (`.lop-phu`):** Dùng `position: absolute` kết hợp `linear-gradient` từ trong suốt sang tối ở đáy ô ảnh để hiển thị tên địa danh.

- **Accessibility & Theme:** Đặt `<header>`/`<footer>` ngoài `<main>`, hỗ trợ `:focus-within`, `loading="lazy"` cho hàng 2, `decoding="async"`, `prefers-reduced-motion: reduce` và Dark Mode.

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
ex23/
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
