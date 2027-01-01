import{i as e}from"./rolldown-runtime-aKtaBQYM.js";import{M as t}from"./index-DP51jLEI.js";var n=e(t(),1),r={companyNameLine1:`CÔNG TY CỔ PHẦN`,companyNameLine2:`CHẾ TẠO ĐIỆN CƠ HEM`,title:`BÁO CÁO CHÊNH LỆCH KIỂM KÊ`,docCode:`BM03-QT11-LT13`,issuedDate:`1/06/2023`,revision:`01`,signatureSlots:[`PHÊ DUYỆT`,`TRƯỞNG ĐƠN VỊ`,`KẾ TOÁN`,`CBQL TÀI SẢN`,`NGƯỜI LẬP BIỂU`]},i={MATCHED:`Khớp số liệu`,MISSING:`Thiếu / Không tìm thấy`,SURPLUS:`Thừa so với sổ sách`,WRONG_HOLDER:`Sai vị trí / Sai người giữ`,DAMAGED:`Hư hỏng`},a=(e,t)=>{if(t?.surplus_serial)return`S/N: ${t.surplus_serial}`;if(e?.serial_number)return`S/N: ${e.serial_number}`;if(e?.attributes&&typeof e.attributes==`object`){let t=Object.entries(e.attributes).filter(([,e])=>e!=null&&String(e).trim()!==``).slice(0,2).map(([e,t])=>`${e}: ${t}`);if(t.length>0)return t.join(`; `)}return``},o=e=>{let t=Number(e);return Number.isFinite(t)?Number.isInteger(t)?t:Math.round(t*1e4)/1e4:0},s=({stocktake:e={},items:t=[],assetMap:n=new Map,defMap:s=new Map,locMap:c=new Map,varianceOnly:l=!1,locationFilterId:u=null,reportDate:d=null,signerNames:f={}}={})=>{let p=(t||[]).filter(e=>u&&(e.actual_location_id||e.location_id)!==u&&e.location_id!==u?!1:!l||e.is_unlisted_surplus||e.discrepancy_reason&&e.discrepancy_reason!==`MATCHED`?!0:e.counted_quantity===null||e.counted_quantity===void 0?!1:Number(e.counted_quantity)!==Number(e.system_quantity||0)),m=0,h=0,g=0,_=0,v=0,y=0,b=p.map((e,t)=>{let r=e.asset_id?n.get(e.asset_id):null,l=e.item_definition_id?s.get(e.item_definition_id):null,u=e.actual_location_id||e.location_id,d=u?c.get(u):null,f=e.location_id?c.get(e.location_id):null,p=e.is_unlisted_surplus?0:o(e.system_quantity||0),b=e.counted_quantity!==null&&e.counted_quantity!==void 0,x=b?o(e.counted_quantity):``,S=b?o(Number(e.counted_quantity)-p):0,C=b&&S>0?S:0,w=b&&S<0?Math.abs(S):0,T=0,E=0,D=Array.isArray(e.stocktake_adjustments)?e.stocktake_adjustments:[];for(let e of D){let t=Number(e.quantity_delta||0);e.adjustment_type===`INCREASE_STOCK`?T+=Math.abs(t||C||0):(e.adjustment_type===`DECREASE_STOCK`||e.adjustment_type===`MARK_LOST`)&&(E+=Math.abs(t||w||0))}D.length===0&&e.is_unlisted_surplus&&b&&Number(e.counted_quantity)>0&&(T=o(e.counted_quantity)),T=o(T),E=o(E),m+=p,b&&(h+=Number(e.counted_quantity)),g+=C,_+=w,v+=T,y+=E;let O=e.is_unlisted_surplus?e.surplus_item_name||l?.name||`Tài sản phát sinh ngoài sổ`:r?.name||l?.name||`---`,k=[];e.is_unlisted_surplus&&k.push(`[Ngoài sổ]`),e.discrepancy_reason===`WRONG_HOLDER`&&k.push(`[Sai vị trí]`);let A=k.length>0?`${O} ${k.join(` `)}`:O,j=[];return e.explanation_text&&String(e.explanation_text).trim()?j.push(String(e.explanation_text).trim()):e.discrepancy_reason&&i[e.discrepancy_reason]&&j.push(i[e.discrepancy_reason]),e.actual_location_id&&f&&d&&e.actual_location_id!==e.location_id&&j.push(`Sổ: ${f.name} → Thực tế: ${d.name}`),e.found_note&&String(e.found_note).trim()&&j.push(String(e.found_note).trim()),e.notes&&String(e.notes).trim()&&j.push(String(e.notes).trim()),{tt:t+1,code:e.is_unlisted_surplus?e.surplus_item_code||r?.asset_code||l?.code||``:r?.asset_code||l?.code||``,name:A,spec:a(r,e),unit:e.is_unlisted_surplus?e.surplus_unit||l?.unit||``:l?.unit||``,warehouse:d?.name||f?.name||``,unitPrice:``,systemQty:p,countedQty:x,surplusQty:C||``,shortageQty:w||``,varianceTotalQty:b?S:``,surplusValue:``,shortageValue:``,varianceTotalValue:``,explanation:j.join(` · `),adjIncreaseQty:T||``,adjDecreaseQty:E||``,adjIncreaseValue:``,adjDecreaseValue:``,adjTotalValue:``,compensationAmount:``,responsiblePerson:``}});return{meta:r,stocktakeCode:e?.code||``,stocktakeTitle:e?.title||``,reportDate:d||e?.approved_at||e?.snapshot_at||new Date().toISOString(),locationFilterName:u&&c.get(u)?.name||``,varianceOnly:!!l,signerNames:f,rows:b,totals:{systemQty:o(m),countedQty:o(h),surplusQty:o(g),shortageQty:o(_),varianceTotalQty:o(g-_),adjIncreaseQty:o(v),adjDecreaseQty:o(y)}}},c=`Noto Serif`,l={top:{style:`thin`,color:{argb:`FF1E293B`}},left:{style:`thin`,color:{argb:`FF1E293B`}},bottom:{style:`thin`,color:{argb:`FF1E293B`}},right:{style:`thin`,color:{argb:`FF1E293B`}}},u=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),d=e=>{if(!e)return`Ngày........tháng ..... năm .......`;let t=new Date(e);return Number.isNaN(t.getTime())?`Ngày........tháng ..... năm .......`:`Ngày ${String(t.getDate()).padStart(2,`0`)} tháng ${String(t.getMonth()+1).padStart(2,`0`)} năm ${t.getFullYear()}`},f=e=>{let t=Number(e||0);return Number.isFinite(t)?new Intl.NumberFormat(`vi-VN`).format(Math.round(t)):`0`},p=(e={})=>{let t=e.meta||r,n=Array.isArray(e.rows)?e.rows:[],i=e.totals||{},a=e.signerNames||{},o=d(e.reportDate),s=[];e.stocktakeCode&&s.push(`Đợt kiểm kê: ${e.stocktakeCode}`),e.stocktakeTitle&&s.push(e.stocktakeTitle),e.locationFilterName&&s.push(`Phạm vi: ${e.locationFilterName}`),e.varianceOnly&&s.push(`(Chỉ dòng chênh lệch)`);let c=n.length>0?n.map(e=>`
          <tr>
            <td class="c">${u(e.tt)}</td>
            <td class="c mono">${u(e.code)}</td>
            <td class="l">${u(e.name)}</td>
            <td class="l">${u(e.spec)}</td>
            <td class="c">${u(e.unit)}</td>
            <td class="l">${u(e.warehouse)}</td>
            <td class="r"></td><!-- G: Đơn giá (để trống) -->
            <td class="c mono">${u(e.systemQty)}</td>
            <td class="c mono">${u(e.countedQty)}</td>
            <td class="c mono">${u(e.surplusQty)}</td>
            <td class="c mono">${u(e.shortageQty)}</td>
            <td class="c mono">${u(e.varianceTotalQty)}</td>
            <td class="r"></td><!-- M: Thừa (giá trị - để trống) -->
            <td class="r"></td><!-- N: Thiếu (giá trị - để trống) -->
            <td class="r"></td><!-- O: Tổng CL (giá trị - để trống) -->
            <td class="l">${u(e.explanation)}</td>
            <td class="c mono">${u(e.adjIncreaseQty)}</td>
            <td class="c mono">${u(e.adjDecreaseQty)}</td>
            <td class="r"></td><!-- S: Giá trị đ/c tăng (để trống) -->
            <td class="r"></td><!-- T: Giá trị đ/c giảm (để trống) -->
            <td class="r"></td><!-- U: Tổng cộng giá trị đ/c (để trống) -->
            <td class="r"></td><!-- V: Số tiền bồi hoàn (để trống) -->
            <td class="l"></td><!-- W: Người chịu trách nhiệm (để trống) -->
          </tr>`).join(``):`<tr><td colspan="23" class="c italic" style="padding:14px;">Không có dòng dữ liệu kiểm kê phù hợp bộ lọc.</td></tr>`,l=n.length>0?`
      <tr class="total-row">
        <td colspan="7" class="c bold">CỘNG</td>
        <td class="c mono bold">${u(i.systemQty??``)}</td>
        <td class="c mono bold">${u(i.countedQty??``)}</td>
        <td class="c mono bold">${u(i.surplusQty??``)}</td>
        <td class="c mono bold">${u(i.shortageQty??``)}</td>
        <td class="c mono bold">${u(i.varianceTotalQty??``)}</td>
        <td></td><td></td><td></td>
        <td></td>
        <td class="c mono bold">${u(i.adjIncreaseQty??``)}</td>
        <td class="c mono bold">${u(i.adjDecreaseQty??``)}</td>
        <td></td><td></td><td></td>
        <td></td><td></td>
      </tr>`:``,f=(t.signatureSlots||[`PHÊ DUYỆT`,`TRƯỞNG ĐƠN VỊ`,`KẾ TOÁN`,`CBQL TÀI SẢN`,`NGƯỜI LẬP BIỂU`]).map((e,t)=>{let n=t===0?a.director:t===1?a.unitHead:t===2?a.accountant:t===3?a.assetManager:a.creator;return`
        <td style="width:20%;text-align:center;vertical-align:top;padding:4px 4px 0 4px;">
          <div style="font-weight:700;font-size:8.5pt;text-transform:uppercase;">${u(e)}</div>
          <div style="font-size:7.5pt;font-style:italic;color:#475569;">(Ký, ghi rõ họ tên)</div>
          <div style="height:46px;"></div>
          <div style="font-size:8pt;font-weight:600;">${u(n||``)}</div>
        </td>`}).join(``);return`<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<title>${u(t.docCode)} - ${u(e.stocktakeCode||`KK`)}</title>
<style>
  @page { size: A4 landscape; margin: 8mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 0;
    background: #fff;
    color: #0f172a;
    font-family: 'Noto Serif', 'Times New Roman', serif;
    font-size: 7.5pt;
    line-height: 1.25;
  }
  .page {
    width: 100%;
    padding: 2px;
  }
  table { border-collapse: collapse; width: 100%; }
  .hdr-table td {
    border: 1px solid #0f172a;
    padding: 4px 6px;
    vertical-align: middle;
  }
  .data-table { table-layout: fixed; margin-top: 6px; }
  .data-table th, .data-table td {
    border: 0.75pt solid #0f172a;
    padding: 2.5px 2px;
    word-wrap: break-word;
    overflow-wrap: break-word;
    vertical-align: middle;
    font-size: 6.4pt;
    line-height: 1.18;
  }
  .data-table thead th {
    background: #f8fafc;
    font-weight: 700;
    text-align: center;
  }
  .c { text-align: center; }
  .l { text-align: left; }
  .r { text-align: right; }
  .bold { font-weight: 700; }
  .italic { font-style: italic; }
  .mono { font-variant-numeric: tabular-nums; }
  .total-row td { background: #f1f5f9; }
  .sig-table td { border: none; }
</style>
</head>
<body>
<div class="page">
  <table class="hdr-table">
    <tr>
      <td rowspan="3" style="width:20%;text-align:center;font-weight:700;font-size:8.5pt;">
        ${u(t.companyNameLine1)}<br/>${u(t.companyNameLine2)}
      </td>
      <td rowspan="3" style="width:58%;text-align:center;">
        <div style="font-size:13pt;font-weight:700;letter-spacing:0.3px;">${u(t.title)}</div>
        ${s.length>0?`<div style="font-size:7.5pt;color:#334155;margin-top:2px;">${u(s.join(` · `))}</div>`:``}
      </td>
      <td style="width:22%;font-size:7.5pt;font-weight:700;">Mã số: ${u(t.docCode)}</td>
    </tr>
    <tr>
      <td style="font-size:7.5pt;"><strong>Ngày ban hành:</strong> ${u(t.issuedDate)}</td>
    </tr>
    <tr>
      <td style="font-size:7.5pt;"><strong>Lần sửa đổi:</strong> ${u(t.revision)}</td>
    </tr>
  </table>

  <div style="text-align:center;font-style:italic;font-weight:700;font-size:8.2pt;margin:7px 0 4px 0;">
    ${u(o)}
  </div>

  <table class="data-table">
    <colgroup>
      <col style="width:2.2%;"/>  <!-- A: TT -->
      <col style="width:5.5%;"/>  <!-- B: Mã hàng -->
      <col style="width:11.5%;"/> <!-- C: Tên -->
      <col style="width:5%;"/>    <!-- D: Quy cách -->
      <col style="width:3.2%;"/>  <!-- E: ĐVT -->
      <col style="width:5.8%;"/>  <!-- F: Kho -->
      <col style="width:4%;"/>    <!-- G: Đơn giá (trống) -->
      <col style="width:3.8%;"/>  <!-- H: SL sổ sách -->
      <col style="width:3.8%;"/>  <!-- I: SL kiểm kê -->
      <col style="width:3.1%;"/>  <!-- J: SL thừa -->
      <col style="width:3.1%;"/>  <!-- K: SL thiếu -->
      <col style="width:3.4%;"/>  <!-- L: Tổng số CL -->
      <col style="width:3.6%;"/>  <!-- M: Giá trị thừa (trống) -->
      <col style="width:3.6%;"/>  <!-- N: Giá trị thiếu (trống) -->
      <col style="width:3.8%;"/>  <!-- O: Tổng CL giá trị (trống) -->
      <col style="width:8.2%;"/>  <!-- P: Giải trình -->
      <col style="width:3.5%;"/>  <!-- Q: ĐC tăng SL -->
      <col style="width:3.5%;"/>  <!-- R: ĐC giảm SL -->
      <col style="width:3.6%;"/>  <!-- S: GT đ/c tăng (trống) -->
      <col style="width:3.6%;"/>  <!-- T: GT đ/c giảm (trống) -->
      <col style="width:3.6%;"/>  <!-- U: Tổng GT đ/c (trống) -->
      <col style="width:4.3%;"/>  <!-- V: Tiền bồi hoàn (trống) -->
      <col style="width:4.3%;"/>  <!-- W: Người bồi hoàn (trống) -->
    </colgroup>
    <thead>
      <tr>
        <th rowspan="3">TT</th>
        <th rowspan="3">Mã hàng</th>
        <th rowspan="3">Tên vật tư, sản phẩm, hàng hóa, công cụ, tài sản</th>
        <th rowspan="3">Quy cách</th>
        <th rowspan="3">ĐVT</th>
        <th rowspan="3">Kho</th>
        <th rowspan="3">Đơn giá</th>
        <th rowspan="3">Số lượng sổ sách</th>
        <th rowspan="3">Số lượng kiểm kê</th>
        <th colspan="3">Chênh lệch số lượng</th>
        <th colspan="3">Chênh lệch giá trị</th>
        <th rowspan="3">Giải trình lý do chênh lệch</th>
        <th colspan="5">ĐỀ XUẤT ĐIỀU CHỈNH</th>
        <th rowspan="3">Số tiền thiệt hại đề nghị bồi hoàn</th>
        <th rowspan="3">Người chịu trách nhiệm bồi hoàn</th>
      </tr>
      <tr>
        <th rowspan="2">SL thừa</th>
        <th rowspan="2">SL thiếu</th>
        <th rowspan="2">Tổng số CL</th>
        <th rowspan="2">Thừa</th>
        <th rowspan="2">Thiếu</th>
        <th rowspan="2">Tổng số CL</th>
        <th colspan="2">Số lượng</th>
        <th colspan="3">Giá trị</th>
      </tr>
      <tr>
        <th>Điều chỉnh tăng</th>
        <th>Điều chỉnh giảm</th>
        <th>Giá trị đ/c tăng</th>
        <th>Giá trị đ/c giảm</th>
        <th>Tổng cộng</th>
      </tr>
    </thead>
    <tbody>
      ${c}
      ${l}
    </tbody>
  </table>

  <div style="text-align:right;font-style:italic;font-weight:700;font-size:8pt;margin:10px 18px 4px 0;">
    ${u(o)}
  </div>
  <table class="sig-table" style="width:100%;">
    <tr>${f}</tr>
  </table>
</div>
</body>
</html>`},m=async(e={})=>{let t=e.meta||r,i=Array.isArray(e.rows)?e.rows:[],a=e.totals||{},o=e.signerNames||{},s=new n.default.Workbook,u=s.addWorksheet(`BM03-QT11-LT13`,{pageSetup:{paperSize:9,orientation:`landscape`,fitToPage:!0,fitToWidth:1,fitToHeight:0,margins:{left:.25,right:.25,top:.3,bottom:.3,header:.15,footer:.15}}});u.columns=[5,13,28,13,8,14,10,10,10,8,8,9,10,10,10,22,10,10,10,10,10,14,16].map(e=>({width:e})),u.mergeCells(`A1:C3`),u.getCell(`A1`).value=`${t.companyNameLine1}\n${t.companyNameLine2}`,u.getCell(`A1`).font={name:c,size:10,bold:!0},u.getCell(`A1`).alignment={horizontal:`center`,vertical:`middle`,wrapText:!0},u.mergeCells(`D1:U3`),u.getCell(`D1`).value=t.title,u.getCell(`D1`).font={name:c,size:15,bold:!0},u.getCell(`D1`).alignment={horizontal:`center`,vertical:`middle`,wrapText:!0},u.mergeCells(`V1:W1`),u.getCell(`V1`).value=`Mã số: ${t.docCode}`,u.getCell(`V1`).font={name:c,size:9,bold:!0},u.getCell(`V1`).alignment={horizontal:`left`,vertical:`middle`},u.mergeCells(`V2:W2`),u.getCell(`V2`).value=`Ngày ban hành: ${t.issuedDate}`,u.getCell(`V2`).font={name:c,size:9,bold:!0},u.getCell(`V2`).alignment={horizontal:`left`,vertical:`middle`},u.mergeCells(`V3:W3`),u.getCell(`V3`).value=`Lần sửa đổi: ${t.revision}`,u.getCell(`V3`).font={name:c,size:9,bold:!0},u.getCell(`V3`).alignment={horizontal:`left`,vertical:`middle`};for(let e=1;e<=3;e+=1){u.getRow(e).height=20;for(let t=1;t<=23;t+=1)u.getCell(e,t).border=l}u.mergeCells(`A5:W5`),u.getCell(`A5`).value=d(e.reportDate),u.getCell(`A5`).font={name:c,size:10,bold:!0,italic:!0},u.getCell(`A5`).alignment={horizontal:`center`,vertical:`middle`},u.getRow(5).height=18,[`A7:A9`,`B7:B9`,`C7:C9`,`D7:D9`,`E7:E9`,`F7:F9`,`G7:G9`,`H7:H9`,`I7:I9`,`J7:L7`,`J8:J9`,`K8:K9`,`L8:L9`,`M7:O7`,`M8:M9`,`N8:N9`,`O8:O9`,`P7:P9`,`Q7:U7`,`Q8:R8`,`S8:U8`,`V7:V9`,`W7:W9`].forEach(e=>u.mergeCells(e)),Object.entries({A7:`TT`,B7:`Mã hàng`,C7:`Tên vật tư, sản phẩm, hàng hóa, công cụ, tài sản`,D7:`Quy cách`,E7:`ĐVT`,F7:`Kho`,G7:`Đơn giá`,H7:`Số lượng sổ sách`,I7:`Số lượng kiểm kê`,J7:`Chênh lệch số lượng`,J8:`SL thừa`,K8:`SL thiếu`,L8:`Tổng số CL`,M7:`Chênh lệch giá trị`,M8:`Thừa`,N8:`Thiếu`,O8:`Tổng số CL`,P7:`Giải trình lý do chênh lệch`,Q7:`ĐỀ XUẤT ĐIỀU CHỈNH`,Q8:`Số lượng`,Q9:`Điều chỉnh tăng`,R9:`Điều chỉnh giảm`,S8:`Giá trị`,S9:`Giá trị đ/c tăng`,T9:`Giá trị đ/c giảm`,U9:`Tổng cộng`,V7:`Số tiền thiệt hại đề nghị bồi hoàn`,W7:`Người chịu trách nhiệm bồi hoàn`}).forEach(([e,t])=>{let n=u.getCell(e);n.value=t});for(let e=7;e<=9;e+=1){u.getRow(e).height=e===9?28:20;for(let t=1;t<=23;t+=1){let n=u.getCell(e,t);n.font={name:c,size:8.5,bold:!0},n.alignment={horizontal:`center`,vertical:`middle`,wrapText:!0},n.border=l,n.fill={type:`pattern`,pattern:`solid`,fgColor:{argb:`FFF8FAFC`}}}}let f=10;if(i.forEach(e=>{let t=u.getRow(f);t.values=[e.tt,e.code,e.name,e.spec,e.unit,e.warehouse,``,e.systemQty,e.countedQty,e.surplusQty,e.shortageQty,e.varianceTotalQty,``,``,``,e.explanation,e.adjIncreaseQty,e.adjDecreaseQty,``,``,``,``,``],t.height=20;for(let e=1;e<=23;e+=1){let n=t.getCell(e);n.font={name:c,size:8.5},n.border=l,n.alignment={horizontal:[3,4,6,16,23].includes(e)?`left`:`center`,vertical:`middle`,wrapText:!0}}f+=1}),i.length>0){u.mergeCells(f,1,f,7);let e=u.getRow(f);e.getCell(1).value=`CỘNG`,e.getCell(8).value=a.systemQty??``,e.getCell(9).value=a.countedQty??``,e.getCell(10).value=a.surplusQty??``,e.getCell(11).value=a.shortageQty??``,e.getCell(12).value=a.varianceTotalQty??``,e.getCell(17).value=a.adjIncreaseQty??``,e.getCell(18).value=a.adjDecreaseQty??``;for(let t=1;t<=23;t+=1){let n=e.getCell(t);n.font={name:c,size:9,bold:!0},n.border=l,n.fill={type:`pattern`,pattern:`solid`,fgColor:{argb:`FFF1F5F9`}},n.alignment={horizontal:`center`,vertical:`middle`}}e.height=20,f+=1}return f+=1,u.mergeCells(f,16,f,23),u.getCell(f,16).value=d(e.reportDate),u.getCell(f,16).font={name:c,size:9.5,bold:!0,italic:!0},u.getCell(f,16).alignment={horizontal:`center`,vertical:`middle`},f+=2,[{startCol:1,endCol:4,label:`PHÊ DUYỆT`,name:o.director},{startCol:5,endCol:9,label:`TRƯỞNG ĐƠN VỊ`,name:o.unitHead},{startCol:10,endCol:13,label:`KẾ TOÁN`,name:o.accountant},{startCol:14,endCol:17,label:`CBQL TÀI SẢN`,name:o.assetManager},{startCol:18,endCol:23,label:`NGƯỜI LẬP BIỂU`,name:o.creator}].forEach(e=>{u.mergeCells(f,e.startCol,f,e.endCol);let t=u.getCell(f,e.startCol);if(t.value=e.label,t.font={name:c,size:9.5,bold:!0},t.alignment={horizontal:`center`,vertical:`middle`},e.name){u.mergeCells(f+4,e.startCol,f+4,e.endCol);let t=u.getCell(f+4,e.startCol);t.value=e.name,t.font={name:c,size:9,bold:!0},t.alignment={horizontal:`center`,vertical:`middle`}}}),s.xlsx.writeBuffer()},h=async({periodCode:e=``,entries:t=[],assetMap:r=new Map,defMap:i=new Map,deptMap:a=new Map,catMap:o=new Map,assetClassFilter:s=`ALL`,title:u=`BẢNG TÍNH KHẤU HAO TSCĐ & PHÂN BỔ CCDC`}={})=>{let d=new n.default.Workbook,f=d.addWorksheet(`KhauHao_PhanBo`,{pageSetup:{paperSize:9,orientation:`landscape`,fitToPage:!0,fitToWidth:1,fitToHeight:0}}),p=(t||[]).filter(e=>s===`ALL`||e.asset_class===s);f.columns=[{width:5},{width:15},{width:28},{width:12},{width:18},{width:20},{width:10},{width:10},{width:10},{width:14},{width:11},{width:15},{width:14},{width:15},{width:15},{width:24}],f.mergeCells(`A1:P1`),f.getCell(`A1`).value=`${u} — KỲ ${e}`,f.getCell(`A1`).font={name:c,size:13,bold:!0},f.getCell(`A1`).alignment={horizontal:`center`,vertical:`middle`},f.getRow(1).height=24,f.mergeCells(`A2:P2`),f.getCell(`A2`).value=`Phương pháp: Đường thẳng (Thông tư 45/2013/TT-BTC)`,f.getCell(`A2`).font={name:c,size:9.5,italic:!0},f.getCell(`A2`).alignment={horizontal:`center`,vertical:`middle`};let m=[`STT`,`Mã tài sản`,`Tên tài sản / CCDC`,`Phân loại`,`Danh mục`,`Đơn vị sử dụng`,`TK TS`,`TK Có`,`TK Nợ`,`Nguyên giá`,`Số tháng`,`Lũy kế đầu kỳ`,`Trích trong kỳ`,`Lũy kế cuối kỳ`,`GTCL cuối kỳ`,`Ghi chú`],h=f.getRow(4);h.values=m,h.height=26;for(let e=1;e<=16;e+=1){let t=h.getCell(e);t.font={name:c,size:9,bold:!0},t.border=l,t.fill={type:`pattern`,pattern:`solid`,fgColor:{argb:`FFF1F5F9`}},t.alignment={horizontal:`center`,vertical:`middle`,wrapText:!0}}let g=5,_=0,v=0,y=0,b=0,x=0;if(p.forEach((e,t)=>{let n=r.get(e.asset_id),s=i.get(e.item_definition_id),u=e.using_department_id?a.get(e.using_department_id):null,d=e.category_id?o.get(e.category_id):null;_+=Number(e.original_cost||0),v+=Number(e.opening_accumulated||0),y+=Number(e.period_amount||0),b+=Number(e.closing_accumulated||0),x+=Number(e.closing_nbv||0);let p=f.getRow(g);p.values=[t+1,n?.asset_code||``,n?.name||s?.name||``,e.asset_class===`FIXED_ASSET`?`TSCĐ`:`CCDC`,d?.name||``,u?.name||``,e.asset_account_code||``,e.accumulated_account_code||``,e.expense_account_code||``,Number(e.original_cost||0),Number(e.useful_life_months||0),Number(e.opening_accumulated||0),Number(e.period_amount||0),Number(e.closing_accumulated||0),Number(e.closing_nbv||0),e.entry_note||``],p.height=19;for(let e=1;e<=16;e+=1){let t=p.getCell(e);t.font={name:c,size:8.5},t.border=l,[10,12,13,14,15].includes(e)?(t.numFmt=`#,##0`,t.alignment={horizontal:`right`,vertical:`middle`}):[3,5,6,16].includes(e)?t.alignment={horizontal:`left`,vertical:`middle`,wrapText:!0}:t.alignment={horizontal:`center`,vertical:`middle`}}g+=1}),p.length>0){f.mergeCells(g,1,g,9);let e=f.getRow(g);e.getCell(1).value=`TỔNG CỘNG`,e.getCell(10).value=_,e.getCell(12).value=v,e.getCell(13).value=y,e.getCell(14).value=b,e.getCell(15).value=x;for(let t=1;t<=16;t+=1){let n=e.getCell(t);n.font={name:c,size:9,bold:!0},n.border=l,n.fill={type:`pattern`,pattern:`solid`,fgColor:{argb:`FFE2E8F0`}},[10,12,13,14,15].includes(t)?(n.numFmt=`#,##0`,n.alignment={horizontal:`right`,vertical:`middle`}):n.alignment={horizontal:`center`,vertical:`middle`}}}return d.xlsx.writeBuffer()},g=async({periodCode:e=``,journalLines:t=[]}={})=>{let r=new n.default.Workbook,i=r.addWorksheet(`ButToan_HachToan`);i.columns=[{width:6},{width:22},{width:12},{width:12},{width:12},{width:26},{width:12},{width:18}],i.mergeCells(`A1:H1`),i.getCell(`A1`).value=`BẢNG TỔNG HỢP BÚT TOÁN KHẤU HAO & PHÂN BỔ CCDC — KỲ ${e}`,i.getCell(`A1`).font={name:c,size:12,bold:!0},i.getCell(`A1`).alignment={horizontal:`center`,vertical:`middle`};let a=[`STT`,`Diễn giải`,`Loại`,`TK Nợ`,`TK Có`,`Đơn vị sử dụng`,`Số lượng TS`,`Số tiền (VNĐ)`],o=i.getRow(3);o.values=a,o.height=24;for(let e=1;e<=8;e+=1){let t=o.getCell(e);t.font={name:c,size:9,bold:!0},t.border=l,t.fill={type:`pattern`,pattern:`solid`,fgColor:{argb:`FFF1F5F9`}},t.alignment={horizontal:`center`,vertical:`middle`}}let s=4,u=0;t.forEach((t,n)=>{u+=Number(t.amount||0);let r=i.getRow(s);r.values=[n+1,t.asset_class===`FIXED_ASSET`?`Trích khấu hao TSCĐ kỳ ${e}`:`Phân bổ chi phí CCDC (TK 242) kỳ ${e}`,t.asset_class===`FIXED_ASSET`?`TSCĐ`:`CCDC`,t.debit_account,t.credit_account,t.department_name,t.asset_count,Number(t.amount||0)];for(let e=1;e<=8;e+=1){let t=r.getCell(e);t.font={name:c,size:9},t.border=l,e===8?(t.numFmt=`#,##0`,t.alignment={horizontal:`right`,vertical:`middle`}):[2,6].includes(e)?t.alignment={horizontal:`left`,vertical:`middle`}:t.alignment={horizontal:`center`,vertical:`middle`}}s+=1}),i.mergeCells(s,1,s,7);let d=i.getRow(s);d.getCell(1).value=`TỔNG CỘNG`,d.getCell(8).value=u;for(let e=1;e<=8;e+=1){let t=d.getCell(e);t.font={name:c,size:9.5,bold:!0},t.border=l,t.fill={type:`pattern`,pattern:`solid`,fgColor:{argb:`FFE2E8F0`}},t.alignment={horizontal:e===8?`right`:`center`,vertical:`middle`},e===8&&(t.numFmt=`#,##0`)}return r.xlsx.writeBuffer()},_=({periodCode:e=``,title:t=`BẢNG TÍNH KHẤU HAO TSCĐ & PHÂN BỔ CCDC`,entries:n=[],assetMap:r=new Map,defMap:i=new Map,deptMap:a=new Map}={})=>{let o=n.reduce((e,t)=>e+Number(t.original_cost||0),0),s=n.reduce((e,t)=>e+Number(t.period_amount||0),0),c=n.reduce((e,t)=>e+Number(t.closing_accumulated||0),0),l=n.reduce((e,t)=>e+Number(t.closing_nbv||0),0),d=n.map((e,t)=>{let n=r.get(e.asset_id),o=i.get(e.item_definition_id),s=e.using_department_id?a.get(e.using_department_id):null;return`<tr>
        <td class="c">${t+1}</td>
        <td class="c">${u(n?.asset_code||``)}</td>
        <td>${u(n?.name||o?.name||``)}</td>
        <td class="c">${e.asset_class===`FIXED_ASSET`?`TSCĐ`:`CCDC`}</td>
        <td>${u(s?.name||``)}</td>
        <td class="c">${u(`${e.expense_account_code||``}/${e.accumulated_account_code||``}`)}</td>
        <td class="r">${f(e.original_cost)}</td>
        <td class="c">${u(e.useful_life_months)}</td>
        <td class="r">${f(e.period_amount)}</td>
        <td class="r">${f(e.closing_accumulated)}</td>
        <td class="r">${f(e.closing_nbv)}</td>
      </tr>`}).join(``);return`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8" />
  <style>
    @page { size: A4 landscape; margin: 10mm; }
    body { font-family: 'Noto Serif', 'Times New Roman', serif; font-size: 8pt; color: #0f172a; margin: 0; }
    h2 { text-align: center; margin: 0 0 2px 0; font-size: 13pt; }
    .sub { text-align: center; font-style: italic; margin-bottom: 10px; font-size: 8.5pt; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 0.75pt solid #0f172a; padding: 3px 4px; font-size: 7.2pt; }
    th { background: #f1f5f9; text-align: center; font-weight: 700; }
    .c { text-align: center; } .r { text-align: right; font-variant-numeric: tabular-nums; }
  </style></head><body>
  <h2>${u(t)} — KỲ ${u(e)}</h2>
  <div class="sub">Phương pháp: Đường thẳng (Thông tư 45/2013/TT-BTC)</div>
  <table>
    <thead><tr>
      <th>STT</th><th>Mã TS</th><th>Tên tài sản / CCDC</th><th>Loại</th><th>Đơn vị SD</th>
      <th>Nợ/Có</th><th>Nguyên giá</th><th>Tháng</th><th>Trích kỳ này</th><th>Lũy kế cuối kỳ</th><th>GTCL cuối kỳ</th>
    </tr></thead>
    <tbody>${d}
      <tr style="font-weight:700;background:#e2e8f0;">
        <td colspan="6" class="c">TỔNG CỘNG</td>
        <td class="r">${f(o)}</td><td></td>
        <td class="r">${f(s)}</td>
        <td class="r">${f(c)}</td>
        <td class="r">${f(l)}</td>
      </tr>
    </tbody>
  </table></body></html>`};export{_ as a,p as i,h as n,s as o,g as r,m as t};