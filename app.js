/* app.js — Khung app RefHandbook: song ngữ, cài đặt PWA, liên kết #id tới từng thẻ.
   Nội dung và máy tính nằm ở handbook-data.js + handbook.js (engine dùng chung với các app chọn thiết bị). */
const BUILD_VERSION = "1.0.0";
const APP = "RefHandbook";

// Giỏ chọn của các app máy nén cùng origin — máy tính nhiệt thải đọc được để lấy Q₀, công suất, nhiệt dầu.
const CART_SOURCES = [
  { key: "MYCOMselect:cart", label: "MYCOM" },
  { key: "BITZERselect:cart", label: "BITZER" },
  { key: "GEAselect:cart", label: "GEA" },
  { key: "COPELANDselect:cart", label: "Copeland" },
  { key: "PANASONICselect:cart", label: "Panasonic" },
];

const UI = {
  vi: {
    appTitle: "Sổ tay hệ thống lạnh",
    tagline: "Kiến thức dùng chung cho mọi hãng thiết bị",
    install: "Cài đặt app",
    hbSub: "Nhiệt thải và cỡ dàn ngưng, áp suất ngưng cao, nước dàn ngưng, NH3 lượng nạp thấp, trao đổi nhiệt tấm — tóm tắt từ tài liệu các hãng. Sổ tay riêng từng thiết bị nằm trong app tra cứu của hãng đó.",
    hbSearchPh: "Tìm: xả đáy, khí không ngưng, bầu ướt…",
    footer: "Tóm tắt từ tài liệu kỹ thuật của các hãng · Chỉ để tham khảo, đối chiếu tài liệu gốc và catalogue thiết bị trước khi áp dụng.",
  },
  en: {
    appTitle: "Refrigeration handbook",
    tagline: "Shared knowledge across equipment brands",
    install: "Install app",
    hbSub: "Heat rejection and condenser sizing, high condensing pressure, condenser water, low-charge NH3, plate heat exchangers — summarised from makers' documents. Equipment-specific handbooks live in each maker's lookup app.",
    hbSearchPh: "Search: bleed-off, non-condensables, wet bulb…",
    footer: "Summarised from makers' technical documents · For reference only; check the original documents and equipment catalogues before use.",
  },
};

let LANG = localStorage.getItem(APP + ":lang") || "vi";

function applyStaticText(){
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (UI[LANG][key] !== undefined) el.textContent = UI[LANG][key];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const key = el.getAttribute("data-i18n-ph");
    if (UI[LANG][key] !== undefined) el.placeholder = UI[LANG][key];
  });
  document.getElementById("langLabel").textContent = LANG === "vi" ? "EN" : "VI";
  document.title = UI[LANG].appTitle;
}

document.getElementById("langBtn").addEventListener("click", () => {
  LANG = LANG === "vi" ? "en" : "vi";
  localStorage.setItem(APP + ":lang", LANG);
  applyStaticText();
  HB.render(LANG);
});

uiIconsMount();
applyStaticText();
document.getElementById("buildVersion").textContent = "Ver " + BUILD_VERSION;
HB.init({ prefix: APP + ":", carts: CART_SOURCES });
HB.render(LANG);

// Liên kết từ app khác: /RefHandbook/#sys-water → mở đúng thẻ.
function openFromHash(){
  const id = decodeURIComponent(location.hash.replace(/^#/, ""));
  if (id) HB.open(id);
}
window.addEventListener("hashchange", openFromHash);
openFromHash();

// Giỏ chọn có thể đổi ở app khác (tab khác) — vẽ lại khi quay lại trang này.
window.addEventListener("storage", (e) => { if (e.key && /select:cart$/.test(e.key)) HB.render(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) HB.render(); });

// ===== Service worker =====
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
  });
}

// ===== Nút cài đặt =====
let deferredPrompt = null;
const installBtn = document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});
installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});
window.addEventListener("appinstalled", () => { installBtn.hidden = true; });
