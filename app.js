var DEFAULT_SHOP = "SHIVAM ENTERPRISE";
var DEFAULT_MOBILE = "9689195873";
var BGS = {
  sunset: ["#1f1135", "#7c2d12", "#f59e0b", "#fb923c", "#fff7ed", "#fed7aa"],
  midnight: ["#090d16", "#172554", "#1e293b", "#facc15", "#f8fafc", "#cbd5e1"],
  mint: ["#052e2b", "#0f766e", "#34d399", "#5eead4", "#f0fdfa", "#ccfbf1"],
  indigo: ["#0f172a", "#312e81", "#6366f1", "#a5b4fc", "#eef2ff", "#c7d2fe"],
  crimson: ["#2a0815", "#881337", "#fb7185", "#fda4af", "#fff1f2", "#fecdd3"],
  emerald: ["#022c22", "#065f46", "#d97706", "#fbbf24", "#ecfdf5", "#a7f3d0"],
  saffron: ["#431407", "#c2410c", "#facc15", "#fde047", "#fff7ed", "#fed7aa"],
  slate: ["#0f172a", "#334155", "#38bdf8", "#7dd3fc", "#f8fafc", "#bae6fd"]
};
var QUOTES = {
  sankranti: { "en-IN": "MAKAR SANKRANTI SPECIAL - TIL-GUL OFFER", "hi-IN": "मकर संक्रांति स्पेशल - तिल-गुड़ छूट", "mr-IN": "मकर संक्रांती स्पेशल - तिळगूळ खास सवलत" },
  wedding: { "en-IN": "WEDDING SEASON SPECIAL - GIFTING & BULK DEALS", "hi-IN": "शादी सीज़न स्पेशल - गिफ्टिंग व थोक छूट", "mr-IN": "लग्नसराई स्पेशल - आहेर व घाऊक खास ऑफर" },
  ganpati: { "en-IN": "GANPATI DECORATION SPECIAL - FESTIVE COLLECTION", "hi-IN": "गणपति सजावट स्पेशल - उत्सव डेकोर ऑफर", "mr-IN": "गणपती सजावट स्पेशल - उत्सव डेकोरेशन ऑफर" },
  diwali: { "en-IN": "DIWALI DHAMAKA OFFER - FESTIVE SAVINGS", "hi-IN": "दीपावली धमाका ऑफर - त्योहार की भारी बचत", "mr-IN": "दिवाळी धमाका ऑफर - सणासुदीची मोठी बचत" },
  clearance: { "en-IN": "STOCK CLEARANCE SALE - LIMITED UNITS LEFT", "hi-IN": "स्टॉक क्लीयरेंस सेल - सीमित स्टॉक भारी छूट", "mr-IN": "स्टॉक क्लिअरन्स सेल - मर्यादित साठा मोठी सवलत" },
  combo: { "en-IN": "BUY 2 GET EXTRA 10% OFF - VALUE PACK", "hi-IN": "2 की खरीद पर अतिरिक्त 10% छूट", "mr-IN": "२ च्या खरेदीवर जादा १०% खास सवलत" }
};
var CTAS = {
  order: { "en-IN": "ORDER NOW - LIMITED LAUNCH PRICING", "hi-IN": "अभी ऑर्डर करें - सीमित लॉन्च कीमत", "mr-IN": "आजच ऑर्डर करा - मर्यादित लॉन्च दर" },
  wholesale: { "en-IN": "WHOLESALE & BULK ORDERS WELCOME", "hi-IN": "थोक एवं बल्क ऑर्डर के लिए संपर्क करें", "mr-IN": "घाऊक व बल्क ऑर्डरसाठी संपर्क साधा" },
  delivery: { "en-IN": "FAST HOME DELIVERY - BOOK ON WHATSAPP", "hi-IN": "तेज़ होम डिलीवरी - व्हाट्सएप पर बुक करें", "mr-IN": "जलद घरपोच सेवा - व्हॉट्सअॅपवर बुक करा" },
  visit: { "en-IN": "VISIT SHOWROOM FOR LIVE DEMO", "hi-IN": "लाइव डेमो के लिए शोरूम पधारें", "mr-IN": "प्रत्यक्ष डेमोसाठी शोरूमला भेट द्या" }
};
var VOICES = [
  { id: "in-f-warm", label: "INDIAN FEMALE 1 - WARM PROMO", pitch: 1.12, rate: 0.94, g: "f" },
  { id: "in-f-crisp", label: "INDIAN FEMALE 2 - BRIGHT RETAIL", pitch: 1.24, rate: 1.03, g: "f" },
  { id: "in-f-festive", label: "INDIAN FEMALE 3 - FESTIVE HOST", pitch: 1.18, rate: 0.98, g: "f" },
  { id: "in-m-deep", label: "INDIAN MALE 1 - DEEP ANNOUNCER", pitch: 0.80, rate: 0.92, g: "m" },
  { id: "in-m-retail", label: "INDIAN MALE 2 - SHOWROOM HOST", pitch: 0.88, rate: 1.02, g: "m" },
  { id: "in-m-calm", label: "INDIAN MALE 3 - TRUSTED ADVISOR", pitch: 0.84, rate: 0.95, g: "m" }
];
var COPY = {
  "en-IN": { how: "HOW IT WORKS IN ACTION", des: "DESIGNED FOR: ", mrp: "MRP", off: "OFFER", badge: "IN-USE SHOWCASE", pick: "SELECT AT LEAST 1 PRODUCT IMAGE FIRST." },
  "hi-IN": { how: "रोज़मर्रा के उपयोग में कैसे काम करता है", des: "उपयोग: ", mrp: "एमआरपी", off: "ऑफर कीमत", badge: "प्रत्यक्ष उपयोग", pick: "कृपया पहले कम से कम 1 प्रोडक्ट फोटो चुनें।" },
  "mr-IN": { how: "प्रत्यक्ष वापरात कसे उपयुक्त ठरते", des: "वापर: ", mrp: "एमआरपी", off: "ऑफर दर", badge: "प्रत्यक्ष वापर", pick: "कृपया आधी किमान 1 प्रॉडक्ट फोटो निवडा." }
};
var UNITS = {
  pcs: { "en-IN": "PCS", "hi-IN": "पीस", "mr-IN": "नग" },
  box: { "en-IN": "BOX", "hi-IN": "बॉक्स", "mr-IN": "बॉक्स" },
  dozen: { "en-IN": "DOZEN", "hi-IN": "दर्जन", "mr-IN": "डझन" },
  set: { "en-IN": "SET", "hi-IN": "सेट", "mr-IN": "सेट" },
  g: { "en-IN": "G", "hi-IN": "ग्राम", "mr-IN": "ग्रॅम" },
  kg: { "en-IN": "KG", "hi-IN": "किलो", "mr-IN": "किलो" }
};
var enc = new TextEncoder(), pdfBlob = null, jpgBlob = null, audBlob = null, scriptTxt = "", rotDeg = 0;
function $(id) { return document.getElementById(id); }
function up(s) { return String(s || "").toUpperCase(); }
function lang() { return ($("lang") && $("lang").value) || "en-IN"; }
function setMsg(m, err) { var el = $("status"); if (el) { el.style.color = err ? "#f87171" : "#38bdf8"; el.textContent = up(m); } }
function val(id, fb) { var el = $(id); return el && el.value.trim() ? up(el.value.trim()) : (fb || ""); }
function loadDefaults() {
  var ls = localStorage.getItem("sh_lock_s") !== "0", lw = localStorage.getItem("sh_lock_w") !== "0";
  if ($("lockShop")) $("lockShop").checked = ls;
  if ($("lockWa")) $("lockWa").checked = lw;
  if ($("shopName")) $("shopName").value = up(ls ? (localStorage.getItem("sh_s") || SHOP) : SHOP);
  if ($("waNumber")) $("waNumber").value = up(lw ? (localStorage.getItem("sh_w") || MOB) : MOB);
}
function saveDefaults() {
  if ($("lockShop")) { localStorage.setItem("sh_lock_s", $("lockShop").checked ? "1" : "0"); if ($("lockShop").checked) localStorage.setItem("sh_s", val("shopName", SHOP)); }
  if ($("lockWa")) { localStorage.setItem("sh_lock_w", $("lockWa").checked ? "1" : "0"); if ($("lockWa").checked) localStorage.setItem("sh_w", val("waNumber", MOB)); }
}
loadDefaults();
document.querySelectorAll('input[type="text"],input[type="tel"],textarea').forEach(function (el) {
  el.addEventListener("input", function () { el.value = up(el.value); });
});
function fillVoices() {
  var sel = $("voiceProfile"); if (!sel) return;
  sel.textContent = "";
  VOICES.forEach(function (v) { var o = document.createElement("option"); o.value = v.id; o.textContent = v.label; sel.appendChild(o); });
}
fillVoices();
function speak(txt) {
  if (!window.speechSynthesis || !txt) return;
  try {
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(txt), l = lang(), id = $("voiceProfile") ? $("voiceProfile").value : "in-f-warm";
    var prof = VOICES.find(function (v) { return v.id === id; }) || VOICES.at(0);
    var vs = window.speechSynthesis.getVoices() || new Array();
    var inV = vs.find(function (v) { return (v.lang || "").toLowerCase() === l.toLowerCase(); }) || vs.find(function (v) { return (v.lang || "").toLowerCase().indexOf("en-in") === 0; });
    if (inV) u.voice = inV;
    u.lang = l; u.pitch = prof.pitch; u.rate = prof.rate;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}
function inferPurpose(file, im) {
  var n = file.name.toLowerCase(), l = lang(), tall = im.height > im.width * 1.15;
  if (/diya|lamp|ganpati|decor|toran|light/.test(n)) return l === "mr-IN" ? "सण व घर सजावटीसाठी आकर्षक वापर" : (l === "hi-IN" ? "त्योहार और घर सजावट के लिए उत्तम" : "FESTIVE & HOME DECORATION DISPLAY");
  if (/box|jar|bottle|mixer|kitchen|tiff/.test(n)) return l === "mr-IN" ? "दैनंदिन स्वयंपाकघर व साठवणुकीसाठी उपयुक्त" : (l === "hi-IN" ? "रोज़ाना किचन और स्टोरेज उपयोग के लिए" : "DAILY KITCHEN PREP & STORAGE USE");
  if (/gift|wed|hamper|set/.test(n)) return l === "mr-IN" ? "लग्नसराई व सणासुदीच्या आहेरासाठी उत्तम" : (l === "hi-IN" ? "शादी व त्योहार गिफ्टिंग के लिए शानदार" : "WEDDING & FESTIVE GIFTING READY");
  return tall ? "COMPACT COUNTERTOP & VERTICAL DISPLAY USE" : "CLEAR EVERYDAY PRACTICAL USE";
}
if ($("files")) $("files").addEventListener("change", function () {
  var f = $("files").files && $("files").files.item(0); if (!f) return;
  var r = new FileReader();
  r.onload = function () {
    var im = new Image();
    im.onload = function () { if ($("purpose") && !$("purpose").value.trim()) $("purpose").value = up(inferPurpose(f, im)); };
    im.src = r.result;
  };
  r.readAsDataURL(f);
});
document.querySelectorAll("[data-preset]").forEach(function (b) { b.onclick = function () { var q = QUOTES[b.getAttribute("data-preset")]; if (q && $("offerQuote")) $("offerQuote").value = up(q[lang()] || q["en-IN"]); }; });
document.querySelectorAll("[data-cta]").forEach(function (b) { b.onclick = function () { var c = CTAS[b.getAttribute("data-cta")]; if (c && $("cta")) $("cta").value = up(c[lang()] || c["en-IN"]); }; });
if ($("rotBtn")) $("rotBtn").onclick = function () { rotDeg = (rotDeg + 90) % 360; setMsg("ROTATION: " + rotDeg + " DEG", false); };
if ($("quoteSize")) $("quoteSize").oninput = function () { if ($("quoteSizeVal")) $("quoteSizeVal").textContent = $("quoteSize").value + "PX"; };
if ($("speakBtn")) $("speakBtn").onclick = function () { speak(scriptTxt || (val("shopName", SHOP) + ". " + val("offerQuote") + ". " + val("purpose") + ". " + val("cta"))); };
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function wrap(c, t, mw, ml) { var ws = up(t).split(/\s+/).filter(Boolean), out = new Array(), ln = ""; ws.forEach(function (w) { var s = ln ? ln + " " + w : w; if (c.measureText(s).width > mw && ln) { out.push(ln); ln = w; } else ln = s; }); if (ln) out.push(ln); return out.slice(0, ml); }
function dl(b, n) { var u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = n; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); }
function makePdf(pages, txt) {
  var ps = new Array(), of = new Array(), pos = 0, kids = new Array(), nid = 3, sb = enc.encode(txt || SHOP);
  function pb(u) { ps.push(u); pos += u.length; }
  function psr(s) { pb(enc.encode(s)); }
  function ob(n, arr) { of.push(pos); psr(n + " 0 obj\n"); arr.forEach(function (x) { if (typeof x === "string") psr(x); else pb(x); }); psr("\nendobj\n"); }
  var pm = pages.map(function (pg) { var p = nid++, i = nid++, ct = nid++; kids.push(p + " 0 R"); return { p: p, i: i, ct: ct, jb: pg.jb, w: pg.w, h: pg.h }; });
  var ef = nid++, fs = nid++, nm = nid++;
  psr("%PDF-1.4\n");
  ob(1, Array.of("<< /Type /Catalog /Pages 2 0 R /Names " + nm + " 0 R >>"));
  st("READY (V18 ACTIVE) - SHIVAM ENTERPRISE | 9689195873", false);
