# Kế hoạch cải tiến xuất bản in PDF (Đã cập nhật theo yêu cầu điều chỉnh)

## 1. Tổng quan mục tiêu
Thực hiện tối ưu hóa quy trình xuất và in ấn tài liệu PDF trên hệ thống quản lý tài sản HEM EMM, giải quyết triệt để các vấn đề:
- Cắt dòng giữa văn bản / bảng dữ liệu giữa các trang (tránh cắt ngang dòng).
- Tràn lề / mất lề trên trang 2+ và lề dưới sát mép.
- Tem QR tra cứu toàn vẹn bị ghi đè lên tiêu đề chứng từ.
- Đánh số trang động thông minh `Trang 01/10` cho các biểu mẫu hệ thống (loại trừ hồ sơ ghép file scan / hóa đơn).

---

## 2. Các điểm điều chỉnh theo yêu cầu mới
1. **Không can thiệp hoặc cải tiến bản xuất Excel**: Giữ nguyên cơ chế hiện tại, tập trung 100% vào chất lượng file PDF.
2. **Vị trí & không gian tem QR**:
   - Giữ nguyên vị trí tem QR ở **góc trên bên phải trang đầu tiên (`TOP_RIGHT`)**.
   - Tăng chiều cao lề trên/header của trang đầu tiên (`22.5 mm`) để chứa trọn vẹn tem QR, đồng thời đẩy lùi toàn bộ nội dung tiêu đề và bảng biểu bên dưới xuống, **tuyệt đối không để tem QR ghi đè lên nội dung**.
   - Các trang từ trang 2 trở đi áp dụng lề trên tiêu chuẩn (`14 mm` đối với khổ dọc, `11 mm` đối với khổ ngang).
3. **Quy tắc đánh số trang**:
   - Các biểu mẫu biên bản, quyết định, kiểm kê do hệ thống sinh trực tiếp: **Bật đánh số trang dạng `Trang 01/10`** (sử dụng font Noto Serif, zero-padded 2 chữ số) ở góc dưới bên phải trên tất cả các trang.
   - **Hồ sơ ghép file, scan hóa đơn, chứng từ giấy**: Không in số trang để giữ nguyên bản tài liệu đính kèm của người dùng.

---

## 3. Chi tiết kỹ thuật các module đã triển khai

### A. Mô đun phân trang thông minh & đo đạc hình học (`src/pages/02_asset/utils/pdfPagination.js`)
- `computePdfPageMetrics`: Tính toán khoảng cách lề trên cho trang 1 (`22.5mm`) và các trang sau (`14mm`), lề dưới an toàn (`20mm` hoặc `25mm`).
- `computeSmartPageSlices`: Quét tọa độ DOM của các khối không tách rời (`atomicBlocks` gồm tiêu đề, bảng chữ ký, khối thông tin) và các dòng dữ liệu trong bảng (`dataTables`).
  - Tự động lùi điểm cắt trang lên ngay trước hàng `<tr>` bị chạm mép dưới, không cắt ngang chữ.
  - Tự động lặp lại khối tiêu đề bảng (`thead` + hàng số `1..9`) ở đầu trang 2 trở đi đối với các bảng dữ liệu nhiều trang.
- `formatPdfPageNumber`: Định dạng số trang dạng `Trang 01/10` (hỗ trợ tự động zero-padding và số trang > 100).

### B. Mô đun đóng dấu tem QR & số trang (`src/pages/02_asset/utils/pdfGenerator.js`)
- `renderDomElementToPdfBytes`: Hàm chuẩn hóa kết xuất DOM sang PDF qua `html2canvas` kết hợp phân trang thông minh.
- `stampQrAndDocCodeOnPdfBytes`: 
  - Đóng tem QR tại `TOP_RIGHT` trên trang đầu với vùng đệm an toàn.
  - Xử lý điều kiện `stampPageNumbers`: Nếu bật (`true`), chèn ảnh số trang Noto Serif (`Trang 01/10`) ở góc dưới bên phải trên mọi trang.
  - Khi xử lý hồ sơ ghép file scan / hóa đơn (`buildSignedScanCoverAndMergePdf`, `buildSignedInvoiceCoverAndMergePdf`), truyền tham số `stampPageNumbers: false` để đáp ứng đúng yêu cầu không in số trang.

---

## 4. Kiểm thử & Đảm bảo chất lượng (Verification)
- Đã bổ sung bộ kiểm thử tự động tại `src/pages/02_asset/utils/pdfPagination.test.js` kiểm tra:
  1. Định dạng số trang `Trang 01/10`.
  2. Khoảng cách lề trên trang 1 cho tem QR `TOP_RIGHT`.
  3. Thuật toán cắt trang không cắt ngang dòng và lặp tiêu đề bảng.
  4. Không lặp vô hạn với dòng đơn quá dài.
- Chạy kiểm thử thành công qua `npx --yes tsx --test src/pages/02_asset/utils/pdfPagination.test.js` (5/5 test suites passed).
- Biên dịch thành công qua `compile_applet` và kiểm tra tĩnh qua `lint_applet` (0 lỗi biên dịch).
