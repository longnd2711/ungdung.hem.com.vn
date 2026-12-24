# Kế hoạch kỹ thuật chi tiết cải tiến hệ thống EMM App (Bản bàn giao triển khai)

*Ngày lập & hoàn thiện: 20/12/2026*  
*Phạm vi tài liệu: Tổng hợp toàn bộ các hạng mục đã được người dùng thống nhất trong phiên tư vấn để chuyển giao cho agent lập trình thực hiện trực tiếp.*

---

## 0. Bối cảnh & Nguyên tắc triển khai dành cho Agent thực hiện

- **Stack công nghệ**: React (Vite SPA) + Tailwind CSS (`src/index.css`) + Supabase (PostgreSQL RPC & RLS tại `script/SUPABASE/`).
- **Quy ước thiết kế**:
  - Giữ nguyên ngôn ngữ giao diện Dark Glassmorphism (`bg-slate-900`, `border-white/10`, màu nhấn cam `orange-500`, chữ phân cấp rõ ràng, `tabular-nums` cho số liệu/mã).
  - Không thay đổi các màn hình quản trị riêng của Admin (`UserMGMT.jsx`, `GroupMGMT.jsx`, `DepMGMT.jsx`, `SystemMGMT.jsx`) ngoài phạm vi được nêu.
  - Nếu có thay đổi logic hàm/RPC trên Supabase PostgreSQL, bắt buộc tạo **file migration SQL mới theo thứ tự** (ví dụ `script/SUPABASE/24_*.sql`) và cập nhật `script/SUPABASE/README_MIGRATION.md`, không sửa ngược lịch sử cũ một cách âm thầm nếu hệ thống đã chạy migration trước đó.
  - Chạy kiểm tra unit test (`node --test src/pages/02_asset/utils/assetWorkflowRules.test.js`), lint (`npm run lint`) và build (`npm run build`) sau khi hoàn tất.

---

## Hạng mục 1: Thêm nút Back mờ quay về Portal trên Header các phân hệ nghiệp vụ

### 1.1. Phạm vi áp dụng & Ngoại lệ
- **Áp dụng cho các giao diện phân hệ nghiệp vụ**:
  1. `src/pages/02_asset/Asset.jsx` (Header phân hệ Tài sản cá nhân)
  2. `src/pages/02_asset/AssetMGMT.jsx` (Header Bàn điều hành Quản trị Tài sản)
  3. `src/pages/01_meeting/Meeting.jsx` (Header phân hệ Lịch họp)
  4. `src/pages/01_meeting/MeetingMGMT.jsx` (Header Quản lý phòng họp & Báo cáo)
  - *Ghi chú*: `src/pages/01_meeting/MeetingReport.jsx` hiện là trang phụ tối giản đã có nút `<ArrowLeft /> Quay lại lịch họp` và không dùng Header chuẩn + `UserInfo`; giữ nguyên hoặc chỉ bổ sung nếu cần, trọng tâm là 4 màn hình chính trên.
- **KHÔNG thay đổi**:
  - Các màn hình quản trị của Admin: `src/pages/00_auth/UserMGMT.jsx`, `src/pages/00_auth/GroupMGMT.jsx`, `src/pages/00_auth/DepMGMT.jsx`, `src/pages/00_auth/SystemMGMT.jsx`.
  - **Giữ nguyên** nút quay về Portal sẵn có bên trong component `<UserInfo ... onBackToPortal={() => setRoute('portal')} />` ở tất cả các màn hình.

### 1.2. Đặc tả UI & Hành vi
- **Vị trí**: Đặt ngay **phía trước icon tượng trưng của phân hệ** (khối vuông cam xoay 12° chứa icon `Box` hoặc `Calendar`/`CalendarIcon`) trong cụm bên trái của `<header>`.
- **Thiết kế nút Back mờ**:
  - Sử dụng icon `ArrowLeft` (từ `lucide-react`).
  - Style gợi ý đồng bộ Dark Glass UI, nổi nhẹ nhưng không lấn át icon thương hiệu phân hệ:
    ```jsx
    <button
      type="button"
      onClick={() => setRoute('portal')}
      title="Quay về Portal"
      aria-label="Quay về Portal"
      className="inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white/70 hover:text-white border border-white/10 transition-all shrink-0 cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4 lg:w-5 lg:h-5" />
    </button>
    ```
- **Lưu ý Responsive (Mobile vs Desktop)**:
  - Trong `Asset.jsx` (~dòng 1168) và `Meeting.jsx` (~dòng 296), cụm bên trái header trên mobile đang dùng `flex-col items-center` nên nếu để nút Back làm con trực tiếp của `flex-col`, nút sẽ bị xếp nằm trên icon cam thay vì nằm ngang phía trước icon.
  - **Giải pháp**: Bọc `[Nút Back] + [Icon cam của phân hệ]` vào một wrapper `flex items-center gap-2.5 shrink-0` (hoặc đặt `flex-row items-center gap-3` cho hàng icon + Back rồi mới xếp dọc với khối tiêu đề `<h1>` trên mobile, còn desktop `lg:flex-row` thẳng hàng cả 3 phần tử: `[Nút Back] [Icon] [Tiêu đề]`).
  - Trong `AssetMGMT.jsx` (~dòng 314) và `MeetingMGMT.jsx` (~dòng 772), header đã là hàng ngang (`flex items-center gap-3`), chỉ cần chèn trực tiếp nút Back ngay trước `<button>` icon cam.

---

## Hạng mục 2: Cải tiến giao diện & nghiệp vụ Đề xuất mua sắm mới / Cấp phát

**Tệp trọng tâm**:
- Frontend: `src/pages/02_asset/Asset.jsx`, `src/common_components/SearchableSelect.jsx` (hoặc component chọn tìm kiếm mới), `src/pages/02_asset/utils/assetConstants.js`, `src/pages/02_asset/utils/assetDocumentTemplates.js`, `src/pages/02_asset/utils/assetWorkflowRules.test.js`.
- Backend / SQL: Tạo migration mới (VD: `script/SUPABASE/24_allow_self_managed_allocation_request.sql`) cập nhật `rpc_create_workflow_case`.

### 2.1. Chi tiết 8 yêu cầu cần triển khai

#### Yêu cầu 2.1 — Không khóa lựa chọn "Đề xuất cấp phát" khi ĐVSD = ĐVQL (hoặc tự quản lý)
- **Hiện trạng đang chặn ở 3 lớp**:
  1. `Asset.jsx` (dòng ~3209): Nút chọn `ALLOCATION_REQUEST` có `disabled={proposalMgmt.isOwnOrSelfManaged}` và `handlePurchaseProposalSubmit` (dòng ~967–974) chặn submit với thông báo lỗi. Ngoài ra `applyDirectProposalRouting` (dòng ~888) tự động ép `workflow_type` về `'PURCHASE'` mỗi khi `routing.isOwnOrSelfManaged === true`.
  2. `src/pages/02_asset/utils/assetConstants.js` (`resolveDirectProposalRouting`, dòng ~287–303): Trả về `allowedWorkflowTypes: isOwnOrSelfManaged ? ['PURCHASE'] : ['ALLOCATION_REQUEST', 'PURCHASE']`.
  3. `script/SUPABASE/23_purchasing_setting_free_items_drop_using_flag.sql` (`rpc_create_workflow_case`, dòng ~1400–1402):
     `IF v_type = 'ALLOCATION_REQUEST' AND v_is_self_managed THEN RAISE EXCEPTION '...'; END IF;`
- **Cách triển khai**:
  - **Frontend (`Asset.jsx`)**:
    - Xóa `disabled={proposalMgmt.isOwnOrSelfManaged}` trên nút `Đề xuất cấp phát` (~dòng 3209).
    - Xóa khối kiểm tra chặn `if (isAlloc && proposalMgmt.isOwnOrSelfManaged)` trong `handlePurchaseProposalSubmit` (~dòng 967–974).
    - Điều chỉnh `applyDirectProposalRouting`: Khi thay đổi `managing_department_id` / `category_id`, **không khóa hoặc tự ý ghi đè mất lựa chọn của người dùng** nếu người dùng đang chọn `ALLOCATION_REQUEST`; chỉ đặt mặc định hợp lý lúc mới mở modal (hoặc chỉ gợi ý khi chưa chủ động chọn tay).
    - Cập nhật mô tả phụ bên dưới 2 nút & banner thông báo (~dòng 3218–3253) để phản ánh đúng: người dùng có thể chọn **Đề xuất cấp phát** (kể cả khi ĐVQL chính là phòng ban mình hoặc tự quản lý) hoặc **Đề xuất mua mới**.
  - **Rules & Test (`assetConstants.js`, `assetWorkflowRules.test.js`)**:
    - Cập nhật `resolveDirectProposalRouting` để `allowedWorkflowTypes` luôn cho phép `['ALLOCATION_REQUEST', 'PURCHASE']` (hoặc giữ cờ `isOwnOrSelfManaged` chỉ mang tính tham khảo/gợi ý mặc định).
    - Cập nhật test case tương ứng trong `src/pages/02_asset/utils/assetWorkflowRules.test.js` (~dòng 608).
    - *Lưu ý đồng bộ*: Kiểm tra nhanh `src/pages/02_asset/components/WorkflowChainsPanel.jsx` (dòng ~514, 574, 630, 4819) nếu có luồng tương tự để đồng bộ quy tắc không bị lệch.
  - **Backend SQL (Migration `24_*.sql`)**:
    - Sửa `public.rpc_create_workflow_case`:
      - Bỏ đoạn `IF v_type = 'ALLOCATION_REQUEST' AND v_is_self_managed THEN RAISE EXCEPTION ...`.
      - Xử lý an toàn các bước của `ALLOCATION_REQUEST` (~dòng 1666–1676 trong `23_*.sql`) khi `v_mgmt_dept_id` là `NULL` (tự quản lý) hoặc bằng `v_req_dept_id`:
        - Xác định `v_alloc_mgmt_dept_id := COALESCE(v_mgmt_dept_id, v_req_dept_id)` và `v_alloc_mgmt_mgr_id := COALESCE(v_mgmt_mgr_id, v_req_dept_mgr_id)`.
        - Ở Bước 3 (`ALLOCATION_DEPT_REVIEW`): Nếu `v_alloc_mgmt_mgr_id` có giá trị, gán cho Trưởng đơn vị quản lý (`MANAGING_MANAGER`); nếu trường hợp đặc biệt cả phòng không có `manager_id` (`v_alloc_mgmt_mgr_id IS NULL`), có thể cho phép role `ASSET_MANAGER` xử lý hoặc cấu hình fallback phù hợp để hồ sơ không bị treo không có người duyệt.
        - Đảm bảo Bước 4 (`ALLOCATION_HANDOVER`) vẫn có đủ `required_signers` hợp lệ (`MANAGING_MANAGER` hoặc `ASSET_MANAGER` bên giao, và `RECEIVER` là `v_intended_recipient_id`).

#### Yêu cầu 2.2 — Đảo thứ tự hiển thị "Chọn nhanh từ danh mục có sẵn (tùy chọn)"
- **Hiện trạng** (`Asset.jsx` ~dòng 3174): `{d.code} · {d.name} ({d.unit || 'Cái'})` (mã trước, tên sau).
- **Cần sửa thành**: Hiển thị **tên chủng loại trước mã**, ví dụ:
  - Nhãn chính: `{d.name}`
  - Phần phụ/mã & ĐVT: `· {d.code} ({d.unit || 'Cái'})` (đảm bảo nhất quán cả trong danh sách dropdown lẫn giá trị đã chọn hiển thị trên ô input/button).

#### Yêu cầu 2.3 — Hỗ trợ gõ tìm kiếm theo tên hoặc mã cho 2 trường chọn Danh mục có sẵn & Phòng ban quản lý
- **Hiện trạng**: Cả *"Chọn nhanh từ danh mục có sẵn (tùy chọn)"* (~dòng 3164) và *"Phòng ban quản lý loại TS / CCDC\*"* (~dòng 3185) đều đang dùng `<select>` HTML thuần, không nhập chữ để lọc được.
- **Giải pháp đề xuất**:
  - Tạo component tái sử dụng `src/common_components/SearchableSelect.jsx` dựa trên kiến trúc sẵn có của `src/common_components/SearchablePersonSelect.jsx` (dùng `createPortal` ra `document.body`, tính toán tọa độ lật lên/xuống thông minh, hỗ trợ `Escape`, `Enter` chọn kết quả đầu, `Tab`, click-outside, và hàm `scoreFuzzyMatch` từ `src/utils/fuzzySearch.js` hỗ trợ tìm không dấu & khớp một phần theo tên hoặc mã).
  - Áp dụng cho:
    1. **Chọn nhanh từ danh mục có sẵn (tùy chọn)**:
       - Cho phép gõ tìm theo `d.name` hoặc `d.code` (có thể kèm `d.unit`).
       - Luôn có tùy chọn trống ở đầu: `-- Nhập tên hàng tự do riêng cho phiếu này --`.
       - Hiển thị rõ **Tên chủng loại** trước, **Mã · ĐVT** theo sau.
    2. **Gửi đến Phòng ban quản lý loại TSCD/CCDC\***:
       - Cho phép gõ tìm theo `d.name` hoặc `d.dep_code`.
       - Luôn có tùy chọn trống ở đầu: `Đơn vị sử dụng tự quản lý (ĐVQL = ĐVSD)`.
       - Hiển thị `d.name` kèm `d.dep_code` rõ ràng.

#### Yêu cầu 2.4 — Tự động điền phòng ban quản lý mặc định theo chủng loại & Cảnh báo khi đổi khác mặc định
- **Hiện trạng**: `handleProposalItemDefChange(defId)` (~dòng 920–944) đã lấy `catObj?.managing_dept_id || ''` và điền vào `managing_department_id`, nhưng chưa lưu dấu vết phòng ban mặc định để phát hiện khi người dùng tự sửa khác đi.
- **Cách triển khai**:
  - Lưu thêm state (hoặc thuộc tính trong `purchaseForm`, VD `default_managing_department_id` hoặc `useMemo` tính từ `purchaseForm.item_definition_id` -> `def.default_category_id` -> `cat.managing_dept_id`).
  - Khi người dùng chọn một chủng loại trong **Chọn nhanh từ danh mục có sẵn**:
    - Tự động gán `managing_department_id` theo phòng ban quản lý mặc định của danh mục gắn với chủng loại đó (nếu danh mục có cấu hình `managing_dept_id`; nếu `managing_dept_id` là null tức mặc định tự quản lý thì điền `''`).
  - **Cảnh báo nếu thay đổi khác mặc định**:
    - Khi đã chọn `item_definition_id` (có `default_category_id`) và `purchaseForm.managing_department_id` hiện tại khác với `defaultManagingDeptId`:
    - Hiển thị một banner cảnh báo nhẹ (màu amber, VD `bg-amber-500/15 border-amber-400/35 text-amber-200`) ngay dưới trường chọn phòng ban quản lý:
      > *"Cảnh báo: Phòng ban nhận đề xuất hiện tại khác với phòng ban quản lý mặc định của chủng loại này ([Tên phòng ban mặc định / Đơn vị tự quản lý]). Vui lòng kiểm tra lại trước khi tạo giấy."*
    - Cảnh báo chỉ mang tính nhắc nhở (không chặn người dùng nếu họ cố ý chọn phòng ban khác).

#### Yêu cầu 2.5 — Tự động điền người dự kiến sử dụng là chính người tạo đề xuất
- **Hiện trạng**: `openProposalModal()` (~dòng 908) đã gán `intended_recipient_id: activeProfile?.id || ''`.
- **Điểm cần rà soát & gia cố**:
  - Ô `<SearchablePersonSelect>` (~dòng 3326) hiện đang lọc `workspace.profiles.filter((p) => ['working', 'probation'].includes(p.status))`. Nếu `activeProfile` có `status` khác hoặc chưa nằm đúng trong danh sách lọc, ô sẽ bị hiển thị trống dù ID đã gán!
  - **Giải pháp**: Đảm bảo điều kiện lọc luôn bao gồm chính `activeProfile?.id` (`['working', 'probation'].includes(p.status) || p.id === activeProfile?.id`) để tên của người tạo đề xuất chắc chắn được điền sẵn và hiển thị đầy đủ ngay khi mở modal.

#### Yêu cầu 2.6 — Đổi nhãn trường phòng ban quản lý
- Tại `Asset.jsx` (~dòng 3183):
  - Đổi text label `"Phòng ban quản lý loại TS / CCDC*"` → **`"Gửi đến Phòng ban quản lý loại TSCD/CCDC*"`**.

#### Yêu cầu 2.7 — Đổi text nút Submit
- Tại `Asset.jsx` (~dòng 3470–3480):
  - Đổi nhãn nút submit (cho cả 2 loại `ALLOCATION_REQUEST` và `PURCHASE`) từ `"Gửi đề xuất cấp phát"` / `"Gửi đề xuất mua sắm"` → **`"Tạo giấy đề xuất"`**.
  - Trạng thái loading giữ rõ ràng: `{submittingPurchase ? 'Đang tạo giấy đề xuất...' : 'Tạo giấy đề xuất'}`.

#### Yêu cầu 2.8 — Bổ sung nút "Xem trước mẫu đề xuất"
- **Mục tiêu**: Người dùng bấm nút **"Xem trước mẫu đề xuất"** ngay trong modal đề xuất để kiểm tra toàn bộ mẫu biểu hành chính (`allocation_request` hoặc `purchase_request`) với dữ liệu vừa nhập trước khi bấm *"Tạo giấy đề xuất"*.
- **Cách triển khai (tái sử dụng hạ tầng `DocumentTemplatePreviewModal` đã có sẵn trong `Asset.jsx` tại dòng ~3592)**:
  1. Ở cuối `<form>` (cùng hàng với nút `"Tạo giấy đề xuất"`, VD `grid grid-cols-1 sm:grid-cols-2 gap-2.5` hoặc nút secondary bên trái / nút primary cam bên phải):
     - Thêm nút `type="button"` có icon `Eye` / `FileText` với nhãn **`"Xem trước mẫu đề xuất"`**.
  2. Viết helper `handlePreviewProposalDraft()` trong `Asset.jsx`:
     - Dựng đối tượng `draftWfCase` mô phỏng đầy đủ dữ liệu từ `purchaseForm`, `purchasePricing`, `activeProfile`:
       - `id: 'draft-preview'`, `case_code: isAlloc ? 'DXCP-NHAP' : 'ĐNMS-NHAP'`
       - `workflow_type: purchaseForm.workflow_type`
       - `title: purchaseForm.title.trim() || '---'`
       - `created_by: activeProfile?.id`, `created_at: new Date().toISOString()`
       - `requesting_department_id: activeProfile?.department_id || null`
       - `managing_department_id: proposalMgmt.effectiveManagingDeptId || null`
       - `intended_recipient_id: purchaseForm.intended_recipient_id || activeProfile?.id || null`
       - `notes: purchaseForm.notes || purchaseForm.specs || ''`
       - `asset_workflow_case_items`: `[{ item_definition_id: purchaseForm.item_definition_id || null, item_name: purchaseForm.title.trim() || '---', unit: purchaseForm.unit || 'Cái', requested_quantity: Number(purchaseForm.quantity || 1), purchase_quantity: Number(purchaseForm.quantity || 1), unit_price: Number(purchaseForm.unit_price || 0), vat_amount: isAlloc ? 0 : purchasePricing.vatTotal, notes: purchaseForm.specs || purchaseForm.notes || '' }]`
     - Kiểm tra nhỏ trong `mapWorkflowCaseToAllocationRequestPayload` và `mapWorkflowCaseToPurchaseRequestPayload` (`src/pages/02_asset/utils/assetDocumentTemplates.js` dòng ~3230 & ~3396): hiện nếu có `item_definition_id`, hàm ưu tiên `buildTechnicalSpecsText(def, null)`; nếu người dùng nhập quy cách riêng trong `purchaseForm.specs`, cân nhắc truyền/hiển thị `specs` hợp lý để bản xem trước khớp thông tin người dùng gõ trên form.
     - Gọi:
       - Nếu `purchaseForm.workflow_type === 'ALLOCATION_REQUEST'`:
         `setPreviewModal({ isOpen: true, initialTemplate: 'allocation_request', livePayload: { sourceLabel: 'Xem trước giấy đề xuất cấp phát', allocationRequestData: mapWorkflowCaseToAllocationRequestPayload(draftWfCase, workspace) } })`
       - Nếu `purchaseForm.workflow_type === 'PURCHASE'`:
         `setPreviewModal({ isOpen: true, initialTemplate: 'purchase_request', livePayload: { sourceLabel: 'Xem trước giấy đề xuất mua sắm', purchaseRequestData: mapWorkflowCaseToPurchaseRequestPayload(draftWfCase, workspace) } })`
  3. **Kiểm tra phân tầng modal (`z-index`)**: Đảm bảo `DocumentTemplatePreviewModal` hiển thị đè lên trên modal Đề xuất mua sắm/cấp phát (tăng `z-[60]` cho `DocumentTemplatePreviewModal` nếu cần) và khi đóng modal Xem trước thì modal Đề xuất bên dưới vẫn giữ nguyên toàn bộ dữ liệu đang nhập.

---

## Hạng mục 3: Chuẩn hóa thuật ngữ & trạng thái trống trong khối Đang giữ (`Asset.jsx`)

- **Tệp chỉnh sửa**: `src/pages/02_asset/Asset.jsx`
- **Các thay đổi cụ thể**:
  1. **Tiêu đề mục 1A** (~dòng 1232):
     - Cũ: `Thiết bị định danh ({workspace.myAssets.length})`
     - Mới: **`Tài sản/Công cụ theo dõi lẻ ({workspace.myAssets.length})`**
     - *(Giữ nguyên biến đếm `{workspace.myAssets.length}` và class style `text-[11px] font-bold uppercase tracking-wider text-white/45`)*.
  2. **Nội dung trạng thái trống mục 1B (*Công cụ & Phụ kiện*)** (~dòng 1315):
     - Cũ: `Không có công cụ / phụ kiện theo số lượng nào đang đứng tên mượn.`
     - Mới: **`Chưa có dữ liệu.`**
     - *(Giữ nguyên khung thẻ `rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-xs text-white/45`)*.

---

## Checklist nghiệm thu & kiểm thử sau khi triển khai

1. **Header & Điều hướng (Hạng mục 1)**:
   - Kiểm tra cả Mobile (`<= 440px`) và Desktop (`>= 1024px`) trên 4 màn hình: `Asset`, `AssetMGMT`, `Meeting`, `MeetingMGMT`.
   - Nút Back mờ nằm ngay trước icon cam của phân hệ, bấm vào quay đúng về `portal`.
   - Nút Portal bên trong `UserInfo` vẫn hoạt động bình thường.
   - Các màn hình `UserMGMT`, `GroupMGMT`, `DepMGMT`, `SystemMGMT` không bị thay đổi bố cục.
2. **Popup Đề xuất TS/CC (Hạng mục 2)**:
   - Chọn phòng ban quản lý trùng phòng ban hiện tại hoặc `Đơn vị sử dụng tự quản lý`: vẫn chọn được **Đề xuất cấp phát** và tạo thành công hồ sơ ở backend Supabase (không bị RPC báo lỗi).
   - Ô **Chọn nhanh từ danh mục có sẵn**: tìm kiếm được bằng tên hoặc mã; hiển thị **Tên chủng loại · Mã (ĐVT)**.
   - Khi chọn chủng loại: tự động điền phòng ban quản lý mặc định vào **Gửi đến Phòng ban quản lý loại TSCD/CCDC\***; nếu đổi sang phòng khác mặc định, banner cảnh báo xuất hiện rõ ràng.
   - Ô **Gửi đến Phòng ban quản lý loại TSCD/CCDC\***: tìm kiếm được bằng tên phòng ban hoặc mã phòng ban (`dep_code`).
   - Ô **Người dự kiến nhận / sử dụng**: tự động điền sẵn đúng nhân viên đang đăng nhập.
   - Nút **Xem trước mẫu đề xuất**: mở đúng mẫu `allocation_request` hoặc `purchase_request` kèm dữ liệu vừa nhập trên form; đóng xem trước vẫn giữ nguyên form đang nhập.
   - Nút **Tạo giấy đề xuất**: gửi tạo hồ sơ thành công cho cả 2 loại đề xuất.
3. **Thuật ngữ khối Đang giữ (Hạng mục 3)**:
   - Khối 1A hiển thị `Tài sản/Công cụ theo dõi lẻ (N)`.
   - Khối 1B khi trống hiển thị `Chưa có dữ liệu.`.
4. **Kiểm tra tự động**:
   - Chạy `node --test src/pages/02_asset/utils/assetWorkflowRules.test.js` pass 100%.
   - Chạy `npm run lint` và `npm run build` không lỗi.
