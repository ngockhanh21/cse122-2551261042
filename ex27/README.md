# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion (`ex27`)

## Mô tả bài tập

Trang **“Danh lam thắng cảnh”** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN:

- **Ghi chú quy chuẩn nộp bài:** Gồm `ex27/index.html`, `ex27/css/style.css` và thư mục `ex27/images/`; JavaScript Bootstrap 6 nạp dạng `type="module"`.

- **Lưới 3 thẻ địa danh:** `.row.g-7` kết hợp `.sm:col-6.lg:col-4`; mỗi thẻ `.card.h-100.shadow-sm` có ảnh `.card-img-top` cao `175px` (`object-fit: cover`), mô tả `.fg-3` và nút `button.btn-solid.theme-danger.mt-auto.w-100` *“Chi tiết”*.

- **Accordion gốc `<details>`:** `div.accordion.theme-primary.mt-7.shadow-sm#ac` gồm 2 mục `<details class="accordion-item" name="ac">` kèm `svg.accordion-icon`, tự động đóng mục kia khi mở mục mới mà không cần JavaScript.

- **Hộp thoại `<dialog>`:** `<dialog class="dialog" id="md">` cập nhật động tiêu đề (`#mdTitle`) và nội dung (`#mdBody`) qua sự kiện `show.bs.dialog` từ thuộc tính `data-title` / `data-info` của nút bấm.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex27` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 27](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex27/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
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
