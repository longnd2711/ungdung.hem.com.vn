# Kế hoạch cải tiến giao diện Tài sản & Modal Thông tin người dùng

Tài liệu kỹ thuật này mô tả chi tiết các hạng mục cải tiến giao diện phân hệ Tài sản và Modal Thông tin người dùng, bao gồm việc tái bố cục các nút chức năng, thêm tùy chọn ẩn/hiện sinh trắc học, cải tiến phím tắt đóng modal cùng cơ chế đồng bộ bộ nhớ đệm kết hợp cập nhật PWA.

---

## 1. Hạng mục 1: Tái cấu trúc bố cục màn hình Tài sản (Asset.jsx)

Mục tiêu là tinh gọn Header trên cùng (chỉ giữ Logo, tiêu đề và tóm tắt số lượng) và đưa các nút hành động về đúng các khối nội dung chuyên biệt theo ngữ cảnh thao tác:

- **Khối 1 (Đang giữ)**:
  - Giữ nguyên danh sách thiết bị định danh, CCDC, báo hỏng/mất.
  - Ở **cuối khối Đang giữ**, bổ sung nút hành động rõ nét **`+ Đề xuất cấp phát`** (chiều cao tối thiểu `44px`, bo tròn `rounded-xl`, màu nền cam nổi bật `bg-orange-500 hover:bg-orange-600 text-white font-bold`). Khi bấm sẽ mở hộp thoại tạo đề xuất mới (giữ nguyên tính năng chọn Đề xuất cấp phát hoặc Đề xuất mua mới).
- **Khối 2 (Chờ ký & Biên bản)**:
  - Ngay dưới dòng tiêu đề `Chờ ký & Biên bản`, đặt thanh công cụ phụ ngang gồm 2 nút:
    1. **Nút Thông báo nghiệp vụ tài sản**: Icon Chuông + nhãn `"Thông báo"` kèm huy hiệu số lượng chưa đọc (`tabular-nums`). Khi bấm sẽ mở popover danh sách thông báo thả xuống (`z-50`).
    2. **Nút Làm mới**: Icon xoay khi tải + nhãn `"Làm mới"`, gọi hàm tải lại dữ liệu `loadWorkspace({ silent: true })`.
- **Khối 3 (Quét QR & Tra cứu)**:
  - Ngay dưới form nhập mã / mở camera quét QR, đặt nút **`Kiểm tra PDF`** (icon `FileCheck2` màu ngọc + nhãn `"Kiểm tra PDF"`, chiều cao tối thiểu `40px`) để mở hộp thoại `DocumentIntegrityModal`.
- **Dọn dẹp Header**: Loại bỏ hoàn toàn 4 nút *(Đề xuất TS/CCDC, Thông báo, Kiểm tra PDF, Làm mới)* khỏi thanh Header trên cùng.

---

## 2. Hạng mục 2: Tinh gọn & Nâng cấp Modal Thông tin người dùng (UserInfo.jsx)

### A. Mặc định ẩn phần Thiết bị Sinh trắc học (Passkeys)
- Thêm state cục bộ `showPasskeyDetails` khởi tạo là `false`.
- Ngay phía dưới tiêu đề khối `Thiết bị Sinh trắc học (Passkeys)` và bộ đếm số lượng thiết bị, đặt nút Bật/Tắt chi tiết (ví dụ: `"Hiển thị cài đặt sinh trắc học"` / `"Thu gọn"` kèm icon mũi tên).
- Toàn bộ nội dung bên trong (danh sách thiết bị đã đăng ký, cảnh báo iframe/nút mở tab mới, ô nhập tên thiết bị và nút đăng ký Passkey) chỉ hiển thị khi `showPasskeyDetails === true`.

### B. Điều hướng đóng Modal an toàn (`ESC`, `Backspace`, Browser `Back`)
- **Phím `ESC`**: Đóng hộp thoại xác nhận đăng xuất nếu đang mở, nếu không thì đóng Modal Thông tin người dùng (`showProfile = false`).
- **Phím `Backspace`**: Đóng modal tương tự `ESC`, với các điều kiện bảo vệ:
  - Không kích hoạt nếu tiêu điểm đang nằm trong ô nhập liệu (`INPUT`, `TEXTAREA`, `SELECT`, hoặc phần tử có `contentEditable`).
  - Không kích hoạt khi đang ở chế độ gõ tiếng Việt (IME `isComposing`) hoặc có phím bổ trợ (`Ctrl`, `Cmd`, `Alt`).
- **Nút Back (Backward) trên trình duyệt / điện thoại**:
  - Khi mở Modal (`showProfile = true`), đẩy một bản ghi `window.history.pushState({ emmProfileModal: true }, '', window.location.href)` vào ngăn xếp lịch sử trình duyệt.
  - Lắng nghe sự kiện `popstate`: khi người dùng bấm nút Back, sự kiện chạy, hệ thống đóng Modal (`showProfile = false`) và **bỏ qua việc cuộn trang lên đầu**, giữ nguyên vị trí hiển thị hiện tại của trang.
  - Khi chủ động đóng Modal qua nút `X`, click nền tối, `ESC`, hoặc `Backspace`, nếu `window.history.state?.emmProfileModal` đang ở đỉnh History thì gọi `window.history.back()` để đồng bộ ngăn xếp lịch sử.

### C. Đồng bộ độ rộng Modal khớp với các cột bên dưới (Phương án 1)
- Cố định độ rộng tối đa của khung Modal Thông tin người dùng là `max-w-[400px] w-full`, khớp chính xác với chiều rộng của khung Portal (`400px`) và các cột nội dung trên màn hình Tài sản / Lịch họp (`400px`). Trên màn hình nhỏ, bổ sung lề `p-4` để Modal cân đối, không bị tràn viền.

---

## 3. Hạng mục 3: Nâng cấp nút "Làm mới toàn bộ dữ liệu" (Phương án A)

Tại phần quản lý bộ nhớ đệm trong Modal Hồ sơ cá nhân, khi người dùng bấm nút **"Làm mới toàn bộ dữ liệu"**:
1. Thực hiện xóa và đồng bộ lại các bảng danh mục tham chiếu trong IndexedDB (`clearReferenceCache` & `syncReferenceCacheIfNeeded`).
2. Phát sự kiện làm mới dữ liệu nghiệp vụ (`emm-data-refresh`).
3. **Bổ sung tích hợp PWA Service Worker (Phương án A)**:
   - Gọi kiểm tra cập nhật service worker từ trình duyệt (`if ('serviceWorker' in navigator) { navigator.serviceWorker.getRegistrations().then(regs => regs.forEach(r => r.update())); }`).
   - Nếu phát hiện phiên bản ứng dụng PWA mới trên server hoặc sau khi xóa cache, tự động thông báo và thực hiện tải lại trang (`window.location.reload()`) để áp dụng ngay phiên bản mã nguồn mới nhất; nếu không có bản build mới, hệ thống chỉ thông báo *"Đã làm mới toàn bộ dữ liệu hệ thống!"* như bình thường.
