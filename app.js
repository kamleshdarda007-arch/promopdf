var DEFAULT_SHOP = "SHIVAM ENTERPRISE";
var DEFAULT_MOBILE = "9689195873";
var BG = {
  sunset: { a: "#1f1135", b: "#7c2d12", c: "#f59e0b", ac: "#fb923c", tx: "#fff7ed", mu: "#fed7aa" },
  midnight: { a: "#090d16", b: "#172554", c: "#1e293b", ac: "#facc15", tx: "#f8fafc", mu: "#cbd5e1" },
  mint: { a: "#052e2b", b: "#0f766e", c: "#34d399", ac: "#5eead4", tx: "#f0fdfa", mu: "#ccfbf1" },
  indigo: { a: "#0f172a", b: "#312e81", c: "#6366f1", ac: "#a5b4fc", tx: "#eef2ff", mu: "#c7d2fe" },
  crimson: { a: "#2a0815", b: "#881337", c: "#fb7185", ac: "#fda4af", tx: "#fff1f2", mu: "#fecdd3" },
  emerald: { a: "#022c22", b: "#065f46", c: "#d97706", ac: "#fbbf24", tx: "#ecfdf5", mu: "#a7f3d0" },
  saffron: { a: "#431407", b: "#c2410c", c: "#facc15", ac: "#fde047", tx: "#fff7ed", mu: "#fed7aa" },
  slate: { a: "#0f172a", b: "#334155", c: "#38bdf8", ac: "#7dd3fc", tx: "#f8fafc", mu: "#bae6fd" }
};
var QUOTE_PRESETS = {
  sankranti: { "en-IN": "MAKAR SANKRANTI SPECIAL - TIL-GUL FESTIVE OFFER", "hi-IN": "मकर संक्रांति स्पेशल - तिल-गुड़ त्योहार विशेष छूट", "mr-IN": "मकर संक्रांती स्पेशल - तिळगूळ सण खास सवलत" },
  wedding: { "en-IN": "WEDDING SEASON SPECIAL - GRAND GIFTING & BULK DEALS", "hi-IN": "शादी सीज़न स्पेशल - गिफ्टिंग व थोक खरीद पर खास छूट", "mr-IN": "लग्नसराई स्पेशल - आहेर व घाऊक खरेदीवर खास ऑफर" },
  ganpati: { "en-IN": "GANPATI DECORATION SPECIAL - FESTIVE HOME COLLECTION", "hi-IN": "गणपति सजावट स्पेशल - उत्सव होम डेकोर ऑफर", "mr-IN": "गणपती सजावट स्पेशल - उत्सव मखर व डेकोरेशन ऑफर" },
  diwali: { "en-IN": "DIWALI DHAMAKA OFFER - LIGHT UP YOUR CELEBRATION", "hi-IN": "दीपावली धमाका ऑफर - त्योहार की चमकदार बचत", "mr-IN": "दिवाळी धमाका ऑफर - सणासुदीची खास मोठी बचत" },
  clearance: { "en-IN": "STOCK CLEARANCE SALE - HURRY, LIMITED UNITS LEFT", "hi-IN": "स्टॉक क्लीयरेंस सेल - सीमित स्टॉक, भारी छूट", "mr-IN": "स्टॉक क्लिअरन्स सेल - मर्यादित साठा, मोठी सवलत" },
  combo: { "en-IN": "BUY 2 GET EXTRA 10% OFF - FAMILY VALUE PACK", "hi-IN": "2 की खरीद पर अतिरिक्त 10% छूट - फैमिली पैक", "mr-IN": "२ च्या खरेदीवर जादा १०% सवलत - फॅमिली पॅक" }
};
var CTA_PRESETS = {
  order: { "en-IN": "ORDER NOW - LIMITED LAUNCH PRICING", "hi-IN": "अभी ऑर्डर करें - सीमित लॉन्च कीमत", "mr-IN": "आजच ऑर्डर करा - मर्यादित लॉन्च दर" },
  wholesale: { "en-IN": "WHOLESALE & BULK ORDERS WELCOME TODAY", "hi-IN": "थोक एवं बल्क ऑर्डर के लिए आज ही संपर्क करें", "mr-IN": "घाऊक व बल्क ऑर्डरसाठी आजच संपर्क साधा" },
  delivery: { "en-IN": "FAST HOME DELIVERY - BOOK ON WHATSAPP", "hi-IN": "तेज़ होम डिलीवरी - व्हाट्सएप पर बुक करें", "mr-IN": "जलद घरपोच सेवा - व्हॉट्सअॅपवर बुक करा" },
  visit: { "en-IN": "VISIT OUR SHOWROOM FOR LIVE DEMO", "hi-IN": "लाइव डेमो के लिए हमारे शोरूम पधारें", "mr-IN": "प्रत्यक्ष डेमोसाठी आमच्या शोरूमला भेट द्या" }
};
var UNITS = {
  pcs: { "en-IN": "PCS", "hi-IN": "पीस", "mr-IN": "नग" },
  box: { "en-IN": "BOX", "hi-IN": "बॉक्स", "mr-IN": "बॉक्स" },
  dozen: { "en-IN": "DOZEN", "hi-IN": "दर्जन", "mr-IN": "डझन" },
  set: { "en-IN": "SET", "hi-IN": "सेट", "mr-IN": "सेट" },
  g: { "en-IN": "G", "hi-IN": "ग्राम", "mr-IN": "ग्रॅम" },
  kg: { "en-IN": "KG", "hi-IN": "किलो", "mr-IN": "किलो" }
};
var COPY = {
  "en-IN": { how: "HOW IT WORKS IN ACTION", des: "DESIGNED FOR: ", mrp: "MRP", off: "OFFER", qty: "QTY", sz: "SIZE", vol: "VOL", wt: "WT", badge: "IN-USE SHOWCASE", pick: "SELECT AT LEAST ONE PRODUCT IMAGE FIRST." },
  "hi-IN": { how: "रोज़मर्रा के उपयोग में कैसे काम करता है", des: "उपयोग: ", mrp: "एमआरपी", off: "ऑफर कीमत", qty: "मात्रा", sz: "साइज़", vol: "मात्रा", wt: "वजन", badge: "प्रत्यक्ष उपयोग", pick: "कृपया पहले कम से कम एक प्रोडक्ट फोटो चुनें।" },
  "mr-IN": { how: "प्रत्यक्ष वापरात कसे उपयुक्त ठरते", des: "वापर: ", mrp: "एमआरपी", off: "ऑफर दर", qty: "प्रमाण", sz: "आकार", vol: "क्षमता", wt: "वजन", badge: "प्रत्यक्ष वापर", pick: "कृपया आधी किमान एक प्रॉडक्ट फोटो निवडा." }
};
function byId(id) { return document.getElementById(id); }
function pick(o, k, fb) { return o && Object.prototype.hasOwnProperty.call(o, k) ? Reflect.get(o, k) : fb; }
var enc = new TextEncoder(), combinedPdf = null, combinedJpg = null, combinedAudio = null, lastScript = "";
function curLang() { return byId("lang") ? (byId("lang").value || "en-IN") : "en-IN"; }
function up(s) { return String(s || "").toUpperCase(); }
function st(msg, err) { var el = byId("status"); if (el) { el.style.color = err ? "#f87171" : "#38bdf8"; el.textContent = up(msg); } }
window.addEventListener("error", function (ev) { st("JS ERROR: " + (ev.message || "ERROR") + " (LINE " + ev.lineno + ")", true); });
document.querySelectorAll('input[type="text"], input[type="tel"], textarea').forEach(function (el) {
  el.addEventListener("input", function () {
    var p = el.selectionStart;
    el.value = el.value.toUpperCase();
    try { el.setSelectionRange(p, p); } catch (e) {}
  });
});
function loadLocked() {
  var lockShop = localStorage.getItem("pdfhd_lock_shop") !== "0";
  var lockWa = localStorage.getItem("pdfhd_lock_wa") !== "0";
  if (byId("lockShop")) byId("lockShop").checked = lockShop;
  if (byId("lockWa")) byId("lockWa").checked = lockWa;
  var savedShop = localStorage.getItem("pdfhd_shop") || DEFAULT_SHOP;
  var savedWa = localStorage.getItem("pdfhd_wa") || DEFAULT_MOBILE;
  if (byId("shopName")) byId("shopName").value = up(lockShop ? savedShop : DEFAULT_SHOP);
  if (byId("waNumber")) byId("waNumber").value = up(lockWa ? savedWa : DEFAULT_MOBILE);
}
function saveLocked() {
  if (byId("lockShop")) localStorage.setItem("pdfhd_lock_shop", byId("lockShop").checked ? "1" : "0");
  if (byId("lockWa")) localStorage.setItem("pdfhd_lock_wa", byId("lockWa").checked ? "1" : "0");
  if (byId("lockShop") && byId("lockShop").checked && byId("shopName")) localStorage.setItem("pdfhd_shop", up(byId("shopName").value.trim() || DEFAULT_SHOP));
  if (byId("lockWa") && byId("lockWa").checked && byId("waNumber")) localStorage.setItem("pdfhd_wa", up(byId("waNumber").value.trim() || DEFAULT_MOBILE));
}
if (byId("shopName")) byId("shopName").addEventListener("change", saveLocked);
if (byId("waNumber")) byId("waNumber").addEventListener("change", saveLocked);
if (byId("lockShop")) byId("lockShop").addEventListener("change", saveLocked);
if (byId("lockWa")) byId("lockWa").addEventListener("change", saveLocked);
loadLocked();
function populateVoices() {
  var sel = byId("voiceProfile");
  if (!sel) return;
  var all = window.speechSynthesis ? (window.speechSynthesis.getVoices() || new Array()) : new Array();
  var lp = curLang().slice(0, 2).toLowerCase();
  var matched = all.filter(function (v) { return (v.lang || "").toLowerCase().indexOf(lp) === 0; });
  var list = matched.length ? matched : all;
  sel.textContent = "";
  Array.of(
    { val: "female-1", label: "FEMALE 1 (WARM PROMO)" },
    { val: "female-2", label: "FEMALE 2 (BRIGHT SALES)" },
    { val: "male-1", label: "MALE 1 (DEEP ANNOUNCER)" },
    { val: "male-2", label: "MALE 2 (ENERGETIC HOST)" }
  ).forEach(function (d) {
    var opt = document.createElement("option");
    opt.value = d.val;
    opt.textContent = d.label;
    sel.appendChild(opt);
  });
  list.slice(0, 6).forEach(function (v, idx) {
    var opt = document.createElement("option");
    opt.value = "sys:" + idx + ":" + v.name;
    opt.textContent = up(v.name + " (" + v.lang + ")");
    sel.appendChild(opt);
  });
}
if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = populateVoices;
populateVoices();
function speakPitch(text) {
  if (!window.speechSynthesis || !text) return;
  try {
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = curLang();
    var prof = byId("voiceProfile") ? (byId("voiceProfile").value || "female-1") : "female-1";
    var all = window.speechSynthesis.getVoices() || new Array();
    if (prof.indexOf("sys:") === 0) {
      var tn = prof.split(":").slice(2).join(":");
      var found = all.find(function (v) { return v.name === tn; });
      if (found) u.voice = found;
    } else if (prof === "female-1") { u.pitch = 1.15; u.rate = 0.96; }
    else if (prof === "female-2") { u.pitch = 1.28; u.rate = 1.06; }
    else if (prof === "male-1") { u.pitch = 0.78; u.rate = 0.94; }
    else if (prof === "male-2") { u.pitch = 0.90; u.rate = 1.08; }
    window.speechSynthesis.speak(u);
  } catch (e) {}
}
function recordVoiceToneMarker(text) {
  return new Promise(function (resolve) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC || !window.MediaRecorder) { resolve(null); return; }
      var ctx = new AC(), dest = ctx.createMediaStreamDestination(), osc = ctx.createOscillator(), gain = ctx.createGain();
      var prof = byId("voiceProfile") ? (byId("voiceProfile").value || "female-1") : "female-1";
      osc.frequency.value = prof.indexOf("male") === 0 ? 220 : 392;
      gain.gain.value = 0.04;
      osc.connect(gain); gain.connect(dest);
      var rec = new MediaRecorder(dest.stream), chunks = new Array();
      rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = function () { ctx.close(); resolve(new Blob(chunks, { type: "audio/webm" })); };
      osc.start(); rec.start();
      setTimeout(function () { osc.stop(); rec.stop(); }, Math.min(2500, Math.max(800, text.length * 12)));
    } catch (e) { resolve(null); }
  });
}
function dl(blob, name) {
  var u = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = u; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(u); }, 6000);
}
function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function clipShape(c, mode, w, h) {
  if (mode === "circle") {
    c.beginPath(); c.arc(w / 2, h / 2, Math.min(w, h) / 2 - 14, 0, Math.PI * 2); c.closePath(); c.clip();
  } else if (mode === "hex") {
    st("READY (V17 ACTIVE) - SHIVAM ENTERPRISE | 9689195873", false);)
