# Bài 30: Bảng điều khiển quản trị Admin Dashboard (`ex30`)

## Mô tả bài tập

Trang **“Bảng điều khiển quản trị – CSE.TLU Admin”** toàn màn hình xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN, khép lại chuỗi 30 bài thực hành CSE122:

- **Ghi chú quy chuẩn nộp bài:** Gồm `ex30/index.html` và `ex30/css/style.css`; JavaScript Bootstrap 6 nạp dạng `type="module"`.

- **Khung toàn màn hình & Sidebar:** `.container-fluid.px-0 > .row.g-0.min-vh-100`; `aside.sidebar.bg-inverse.fg-white.p-5` cố định `230px` trên desktop, tự giãn `100%` trên mobile.

- **4 thẻ KPI thống kê:** `.row.g-5.mb-7` với 4 cột `.md:col-3` hiển thị *Sinh viên (128 – 80%)*, *Đã nộp (96 – 75%)*, *Chưa nộp (32 – 25%)*, *Điểm TB (7.8 – 78%)* cùng thanh tiến độ cao `6px` (`--bs-progress-height: 6px`).

- **Tiến độ theo chương:** `.card.shadow-sm.border-0` kết hợp `ul.list-group.list-group-flush` và 4 huy hiệu `.badge.theme-*` (*Hoàn thành 100%*, *Đang học 85%*, *Đang học 70%*, *Mới mở 50%*).

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex30` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 30](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex30/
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
