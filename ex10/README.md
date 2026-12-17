# Bài 10: Trang Biểu mẫu liên hệ khách hàng — HTML5 Form (`ex10`)

## Mô tả bài tập

Trang web xây dựng biểu mẫu **Liên hệ với chúng tôi** chuẩn HTML5 ngữ nghĩa (`<main>`, `<article>`, `<header>`, `<form>`, `<label>`, `<input>`, `<select>`, `<textarea>`, `<footer>`) và CSS3 hiện đại.

- **Khung thẻ Form:** Rộng tối đa `660px`, bo góc `12px`, phần tiêu đề nền xanh cổ vịt đậm (`#0f766e`) chữ trắng nổi bật.

- **Bố cục lưới 2 cột:** Sử dụng CSS Grid (`grid-template-columns: 1fr 1fr; gap: 16px`) cho hai hàng trường ngắn (*Họ và tên* – *Email*, *Số điện thoại* – *Chủ đề*), tự động xếp dọc 1 cột trên màn hình dưới `600px`.

- **Đầy đủ điều khiển HTML5:** Hỗ trợ nhập liệu `text`, `email`, `tel` (có kiểm tra `pattern`), danh sách chọn `<select>`, ô văn bản nhiều dòng `<textarea rows="4">`, hộp kiểm `<input type="checkbox">` liên kết `<label for="...">` và cặp nút `submit` (`#0f766e`) / `reset` (`#e2e8f0`).

- **Tối ưu giao diện:** Quản lý màu tập trung qua biến CSS `:root`, hỗ trợ trạng thái `:focus` rõ ràng và chế độ tối (`prefers-color-scheme: dark`).

## Hướng dẫn thực hiện

1. Clone repository về máy tính:

   ```bash
   git clone https://github.com/ngockhanh21/cse122-2551261042.git
   cd cse122-2551261042
   ```

2. Mở thư mục `ex10` bằng VS Code hoặc các trình soạn thảo tương thích.
3. Mở tệp `index.html` trong trình duyệt để xem kết quả.

## Ảnh chụp kết quả

![Kết quả bài tập 10](images/result.png)

> Hình ản được hiển thị trong trình duyệt ở độ rộng màn hình tối đa `640px` và chế độ sáng. Khi thu nhỏ màn hình hoặc chuyển sang chế độ tối, giao diện sẽ tự động điều chỉnh.

## Cấu trúc thư mục

```text
ex10/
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
