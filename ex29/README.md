# Bài 29: Bảng dữ liệu sinh viên & Phân trang (`ex29`)

## Mô tả bài tập

Trang **“Bảng kết quả học tập”** chuẩn quản trị kèm phân trang xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN:

- **Ghi chú quy chuẩn nộp bài:** Gồm `ex29/index.html` và `ex29/css/style.css`; JavaScript Bootstrap 6 nạp dạng `type="module"`.

- **Thanh tiêu đề:** `.d-flex.justify-content-between.align-items-center.mb-5` gồm tiêu đề `h4.fw-bold.mb-0` và huy hiệu `span.badge.badge-lg.theme-primary` (*“Học kỳ 2 - 2026”*).

- **Bảng dữ liệu đáp ứng:** `.table-responsive > table.table.table-striped.table-hover.align-middle` với `<thead data-bs-theme="dark">` (6 cột `scope="col"`) và 5 sinh viên gắn huy hiệu `.badge.theme-success` (*“Đạt”*) / `.badge.theme-warning` (*“Thi lại”*).

- **Phân trang tương tác:** `nav[aria-label] > ul.pagination.justify-content-center.mb-0` kèm `<script type="module">` cập nhật `.active`, `aria-current="page"` và trạng thái `disabled` của nút **Trước / Sau**.

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex29` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 29](images/result.png)

> Hình ảnh được hiển thị trong trình duyệt ở độ rộng màn hình desktop (khung nội dung tối đa `960px`) và chế độ sáng. Khi thu nhỏ màn hình xuống di động (`<= 576px`) hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex29/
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
