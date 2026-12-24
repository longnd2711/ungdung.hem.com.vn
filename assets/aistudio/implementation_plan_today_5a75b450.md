# KẾ HOẠCH THỰC HIỆN CẢI TIẾN QUY TRÌNH QUẢN LÝ TÀI SẢN & BIÊN BẢN KÝ KẾT

Tài liệu này được biên soạn nhằm hướng dẫn agent thực hiện đồng bộ các yêu cầu cải tiến:
1. **Bỏ Quyết định điều chuyển (Mẫu 03 - TGĐ)** khi điều chuyển trong cùng đơn vị.
2. **Làm rõ bản chất và phạm vi sử dụng của nhóm nút "Thao tác nhanh BULK"** trên giao diện tab Kho, đồng thời giữ nguyên khóa tải bản scan tại Bước 3 xem xét cấp phát.
3. **Chuẩn hóa phân quyền tải bản scan thay thế** cho Văn thư/Quản lý tài sản/Admin đối với các văn bản Tổng Giám đốc ký, và cho bất kỳ người nào có tên trong danh sách cần ký đối với các văn bản thông thường.

---

## PHẦN 1: BỎ QUYẾT ĐỊNH ĐIỀU CHUYỂN KHI ĐIỀU CHUYỂN CÙNG ĐƠN VỊ

### 1. Mục tiêu
Khi tạo hồ sơ quy trình **Điều chuyển nội bộ (`INTERNAL_TRANSFER`)**, nếu tài sản / CCDC được điều chuyển **trong cùng một đơn vị** (`from_department_id = to_department_id`), hệ thống **không tạo bước Quyết định điều chuyển (Mẫu 03 - TGĐ)** nữa, tự động chuyển trạng thái bước đó sang `SKIPPED` và đưa luồng đi thẳng sang bước tiếp theo (Bàn giao).

### 2. Các file cần sửa
1. **`script/SUPABASE/28_workflow_audit_logs_and_dept_routing_fix.sql` (hoặc tạo Migration mới `31_`):**
   - Trong hàm `public.rpc_create_workflow_case`:
     - Khi `v_type = 'INTERNAL_TRANSFER'`, kiểm tra nếu `v_is_same_dept` là `true` (và không phải TSCĐ khác phòng), xác định `v_need_director := false;`.
     - Cập nhật khi insert các bước quy trình: Bước 3 (`TRANSFER_DECISION`) sẽ được set `status = 'SKIPPED'` khi `NOT v_need_director`, và `v_first_step` sẽ tự nhảy sang Bước 4 (`TRANSFER_HANDOVER`) (hoặc Bước 2 nếu có thẩm định ĐVQL).
   - Trong hàm `public._compute_tx_signing_plan(p_transaction_id UUID)`:
     - Cập nhật logic `v_director_required`: Chỉ yêu cầu TGĐ duyệt khi `v_tx.type = 'INTERNAL_TRANSFER'` VÀ `v_has_fixed_asset` VÀ **`NOT v_is_same_dept`** VÀ `NOT v_is_fast_track`. (Loại bỏ điều kiện `OR v_tx.workflow_case_id IS NOT NULL` nếu điều chuyển cùng đơn vị).
2. **`src/pages/02_asset/services/assetService.js`:**
   - Cập nhật hàm `computeTransactionSigningPlan` để đồng bộ hoàn toàn với SQL (`directorRequired` = false khi cùng đơn vị).
3. **`src/pages/02_asset/components/WorkflowChainsPanel.jsx` & `PurchaseWorkflowFlowchart.jsx`:**
   - Cập nhật điều kiện hiển thị cảnh báo giao diện và hàm `isNeedsOfficialDocNumber` (chỉ đưa vào hàng đợi Văn thư cấp số văn bản nếu hồ sơ điều chuyển TSCĐ khác đơn vị).

---

## PHẦN 2: GIẢI THÍCH VÀ XỬ LÝ NHÓM NÚT "THAO TÁC NHANH BULK"

### 1. Giải thích nhóm nút "Thao tác nhanh BULK" (ở tab Kho / Danh mục)
* **Hiển thị cho ai?**
  - Chỉ hiển thị cho tài khoản có quyền chỉnh sửa (`canEdit` = true), bao gồm **Quản lý tài sản (`asset_manager`)**, **Admin**, và **Thủ kho / Cán bộ kho (`clerk`)**.
* **Được sử dụng trong trường hợp nào?**
  - Dùng khi cần **nhập kho nhanh** số lượng lớn vật tư/CCDC dạng không quản lý từng serial (`BULK`), **cấp phát nhanh** từ kho cho nhân viên, hoặc **kiểm kê/xuất nhanh** trực tiếp từ phân hệ quản lý kho mà không cần phải đi qua bước lập giấy đề xuất nhiều cấp ở tab Luồng hồ sơ.
* **Lưu ý kỹ thuật:**
  - Các nút này thao tác trực tiếp trên bảng `transactions` (tạo phiếu `PENDING_SIGN` hoặc hoàn tất trực tiếp). Do hệ thống có trigger chặn tạo phiếu `transactions` không có `workflow_case_id` (`fn_enforce_workflow_only_transactions`), các thao tác nhanh BULK này sử dụng cờ bypass nội bộ của RPC tương ứng. Bạn **không cần** xóa các nút này mà giữ nguyên để phục vụ nghiệp vụ thủ kho chuyên trách, đồng thời **giữ nguyên khóa tải bản scan tại Bước 3 cấp phát (`ALLOCATION_DEPT_REVIEW`)** theo đúng yêu cầu xác nhận.

---

## PHẦN 3: CHUẨN HÓA PHÂN QUYỀN TẢI BẢN SCAN THAY THẾ

### 1. Quy tắc phân quyền mới
1. **Đối với các văn bản do Tổng Giám đốc ký (6 bước quyết định TGĐ):**
   - Chỉ **Văn thư (`document_clerk`)**, **Quản lý tài sản (`asset_manager`)**, **Admin**, và chính **Tổng Giám đốc** mới có quyền tải bản scan thay thế.
   - Khi tải scan ở bước này, hệ thống cho phép hoàn tất bước mà không yêu cầu nhập `proxy_reason` như ký điện tử thay, đồng thời cho phép Văn thư/QLTS nhập thông tin phân công người/phòng mua hàng (ở bước `DIRECTOR_APPROVAL`).
2. **Đối với tất cả các văn bản/bước khác:**
   - **Bất kỳ người nào** có tên trong danh sách cần ký (`required_signers` / `canUserSignRoles`) đều có quyền tải bản scan thay thế cho biên bản/phiếu của mình.
   - Hỗ trợ tải scan thay thế ngay cả khi văn bản đã có một phần chữ ký điện tử (hệ thống tự động ghi nhận lịch sử thay thế và chuyển phương thức sang scan).

### 2. Các file code cần cập nhật
1. **SQL Functions (trong Migration mới hoặc bổ sung vào `31_`):**
   - **`public._can_act_on_workflow_step` & `public.rpc_confirm_workflow_step_scan`:**
     - Cho phép `document_clerk` (Văn thư) cùng `asset_manager` và `admin` thực hiện tải scan và xác nhận tại các bước TGĐ (`DIRECTOR_APPROVAL`, `TRANSFER_DECISION`, `COUNCIL_DECISION_M05`, `LIQUIDATION_DECISION_M07`, v.v.).
     - Cho phép các user có vai trò trong `required_signers` tải scan ở các bước bàn giao / đề xuất thông thường.
   - **`public.rpc_confirm_scanned_signatures` (cho bảng `transactions`):**
     - Bổ sung quyền cho Văn thư (`document_clerk`) được xác nhận bản scan cho phiếu giao dịch có chữ ký TGĐ.
   - **`public.rpc_confirm_maintenance_scan` (cho `maintenance_tickets`):**
     - Mở rộng kiểm tra người tải scan thuộc danh sách cần ký bảo trì (`REPORTER`, `UNIT_MANAGER`, `ASSET_MANAGER`).
2. **Frontend Utilities & Components:**
   - **`src/pages/02_asset/utils/workflowTimelineFormatter.js` (`canUploadScanAtStep`):**
     - Bổ sung `isDocumentClerk` vào điều kiện kiểm tra để Văn thư thấy nút tải scan tại các bước quyết định TGĐ.
   - **`src/pages/02_asset/components/SignaturePadModal.jsx`:**
     - Cho phép mở tab **Tải bản scan** đối với mọi user nằm trong `canUserSignRoles` / `requiredRoles` của phiếu giao dịch, biên bản bảo trì hoặc bước hồ sơ.

---

## HƯỚNG DẪN THỰC THI CHO AGENT
1. Tạo file migration SQL `script/SUPABASE/31_fix_transfer_same_dept_and_scan_permissions.sql` chứa các đoạn `CREATE OR REPLACE FUNCTION` đã mô tả ở phần 1 và phần 3.
2. Chạy migration trên Supabase SQL Editor.
3. Cập nhật các file JS/JSX tương ứng (`assetService.js`, `SignaturePadModal.jsx`, `workflowTimelineFormatter.js`, `WorkflowChainsPanel.jsx`).
4. Chạy kiểm tra build (`compile_applet`) và chạy unit test (`npx --yes tsx --test ...`) để đảm bảo không phát sinh lỗi biên dịch hay logic.
