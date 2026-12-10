# RefHandbook — Sổ tay hệ thống lạnh (PWA)

Sổ tay kiến thức **dùng chung cho mọi hãng thiết bị** trong hệ lạnh công nghiệp, chạy **offline**
sau lần mở đầu tiên, song ngữ Việt/Anh. Nội dung tóm tắt từ tài liệu kỹ thuật của các hãng
(BAC, Evapco, Güntner/ECOSS, thermowave…) và từ dữ liệu của các app chọn thiết bị.

- Địa chỉ: https://decoolboy-source.github.io/RefHandbook/
- Mở thẳng một thẻ: `https://decoolboy-source.github.io/RefHandbook/#<id thẻ>` (vd. `#sys-water`).

## Nội dung

| Nhóm | Thẻ (id) |
|---|---|
| Dàn ngưng – giải nhiệt | `sys-thr` Nhiệt thải và cỡ dàn ngưng (máy tính) · `sys-highpc` Áp suất ngưng cao · `sys-water` Nước dàn ngưng, xả đáy (máy tính) · `sys-commission` Checklist chạy thử dàn ngưng |
| Hệ thống NH3 | `sys-lowcharge` NH3 lượng nạp thấp (ước tính lượng nạp) |
| Trao đổi nhiệt | `sys-phe` Trao đổi nhiệt tấm quanh máy nén |

Máy tính nhiệt thải đọc được giỏ chọn của MYCOMselect, BITZERselect, GEAselect, COPELANDselect,
PANASONICselect (cùng origin, khóa `<APP>:cart` trong localStorage) — chỉ đọc, không ghi.

## Phân chia nội dung với các app hãng

- Nội dung **riêng một hãng / một thiết bị** (bảo trì, phụ tùng, giới hạn vận hành, checklist của hãng…)
  đặt ở tab **Sổ tay** của app hãng đó (`<HÃNG>select`).
- Nội dung **đúng cho mọi hãng** đặt ở đây. App hãng có thẻ liên kết sang các thẻ ở đây.
- Engine `handbook.js` **giống hệt** giữa các app; sửa ở một app thì chép sang các app còn lại.

## Cấu trúc thư mục

```
index.html        Giao diện
nasa-ui.css       Giao diện CHUNG các app (giống hệt các app chọn thiết bị)
icons.js          Bộ icon CHUNG (Lucide, chạy offline)
style.css         Phần riêng: màu nhấn, phần hiển thị sổ tay
handbook.js       Engine sổ tay (dùng chung)
handbook-data.js  Nội dung: HB_GROUPS, HB_CARDS, HB_THR, HB_COC, HB_CHARGE
app.js            Khung app: song ngữ, cài đặt PWA, liên kết #id, nguồn giỏ chọn
manifest.json     Khai báo PWA
sw.js             Service Worker — cache offline
icon-*.png        Icon app
```

## Chạy thử trên máy

Chạy web server ở **thư mục cha** chứa các repo để link chéo (`../MYCOMselect/`) và giỏ chọn hoạt động
như trên GitHub Pages:

```
python -m http.server 8080 -d D:/Code/decoolboy-source
```

rồi vào http://localhost:8080/RefHandbook/.

## Triển khai

Repo GitHub `decoolboy-source/RefHandbook`, GitHub Pages từ nhánh `main` (thư mục gốc).

- Service worker đăng ký tương đối, cache tên `RefHandbook-v<số>`; chỉ xóa cache có tiền tố này.
- Khóa localStorage có tiền tố `RefHandbook:` (`lang`, `hbThr`, `hbCoc`, `hbChecks`).
- Cập nhật bản mới: tăng `CACHE_NAME` trong `sw.js` và `BUILD_VERSION` trong `app.js`, push lên `main`.

## Lịch sử phiên bản

### 1.0.0 — phát hành chính thức lần đầu (10/12/2026)

Đánh số lại phiên bản. Các bản trước ghi theo ngày (`YYYY-MM-DD.n`); từ bản này dùng `1.x.y`:
sửa lỗi tăng số cuối (1.0.1), thêm tính năng tăng số giữa (1.1.0). Số `CACHE_NAME` trong `sw.js`
vẫn tăng riêng mỗi lần cập nhật.

### 2026-12-09.1 — giao diện chung nasa-ui v2

Màu chủ đạo xanh chung cho mọi công cụ (màu nhóm sổ tay chỉ còn ở ô icon), font Be Vietnam Pro tự host, chữ không nhỏ hơn 13px, thanh tab trên PC, menu ⋯ (Giao diện theo máy/sáng/tối, Cài đặt app, Các công cụ khác). Lựa chọn sáng/tối lưu ở khóa chung `nasa-ui:theme`.

