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
      var cx = w / 2, cy = h / 2, r = Math.min(w, h) / 2 - 14;
    c.beginPath();
    Array.of(0, 1, 2, 3, 4, 5).forEach(function (i) {
      var ang = (Math.PI / 3) * i - Math.PI / 6;
      var px = cx + r * Math.cos(ang), py = cy + r * Math.sin(ang);
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    });
    c.closePath();
    c.clip();
  }
}
function wrap(c, txt, mw, ml) {
  var ws = up(txt).split(/\s+/).filter(Boolean), out = new Array(), ln = "";
  ws.forEach(function (w) {
    var t = ln ? ln + " " + w : w;
    if (c.measureText(t).width > mw && ln) { out.push(ln); ln = w; } else { ln = t; }
  });
  if (ln) out.push(ln);
  return out.slice(0, ml);
}
function buildSingleMultiPagePdf(pages, scriptText) {
  var ps = new Array(), offsets = new Array(), pos = 0;
  function pb(u) { ps.push(u); pos += u.length; }
  function psr(s) { pb(enc.encode(s)); }
  function ob(n, arr) {
    offsets.push(pos);
    psr(n + " 0 obj\n");
    arr.forEach(function (x) { if (typeof x === "string") psr(x); else pb(x); });
    psr("\nendobj\n");
  }
  var scriptBytes = enc.encode(scriptText || "SHIVAM ENTERPRISE CATALOG");
  var kids = new Array(), nextObj = 3;
  var pageMeta = pages.map(function (pg) {
    var pId = nextObj++, imId = nextObj++, ctId = nextObj++;
    kids.push(pId + " 0 R");
    return { pId: pId, imId: imId, ctId: ctId, jb: pg.jb, w: pg.w, h: pg.h };
  });
  var efId = nextObj++, fsId = nextObj++, nmId = nextObj++;
  psr("%PDF-1.4\n");
  ob(1, Array.of("<< /Type /Catalog /Pages 2 0 R /Names " + nmId + " 0 R >>"));
  ob(2, Array.of("<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + pageMeta.length + " >>"));
  pageMeta.forEach(function (m) {
    ob(m.pId, Array.of("<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 " + m.imId + " 0 R >> >> /MediaBox [0 0 " + m.w + " " + m.h + "] /Contents " + m.ctId + " 0 R >>"));
    ob(m.imId, Array.of("<< /Type /XObject /Subtype /Image /Width " + m.w + " /Height " + m.h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + m.jb.length + " >>\nstream\n", m.jb, "\nendstream"));
    var ct = "q\n" + m.w + " 0 0 " + m.h + " 0 0 cm\n/Im0 Do\nQ\n";
    ob(m.ctId, Array.of("<< /Length " + ct.length + " >>\nstream\n" + ct + "endstream"));
  });
  ob(efId, Array.of("<< /Type /EmbeddedFile /Subtype /text#2Fplain /Length " + scriptBytes.length + " >>\nstream\n", scriptBytes, "\nendstream"));
  ob(fsId, Array.of("<< /Type /Filespec /F (voice-narration-script.txt) /EF << /F " + efId + " 0 R >> >>"));
  ob(nmId, Array.of("<< /EmbeddedFiles << /Names [(voice-narration-script.txt) " + fsId + " 0 R] >> >>"));
  var xr = pos, total = offsets.length + 1;
  psr("xref\n0 " + total + "\n0000000000 65535 f \n");
  offsets.forEach(function (v) { psr(String(v).padStart(10, "0") + " 00000 n \n"); });
  psr("trailer\n<< /Size " + total + " /Root 1 0 R >>\nstartxref\n" + xr + "\n%%EOF");
  return new Blob(ps, { type: "application/pdf" });
}
document.querySelectorAll("[data-preset]").forEach(function (b) {
  b.onclick = function () { var e = pick(QUOTE_PRESETS, b.getAttribute("data-preset"), null); if (e && byId("offerQuote")) byId("offerQuote").value = up(pick(e, curLang(), pick(e, "en-IN", ""))); };
});
document.querySelectorAll("[data-cta]").forEach(function (b) {
  b.onclick = function () { var e = pick(CTA_PRESETS, b.getAttribute("data-cta"), null); if (e && byId("cta")) byId("cta").value = up(pick(e, curLang(), pick(e, "en-IN", ""))); };
});
if (byId("lang")) byId("lang").onchange = populateVoices;
if (byId("quoteSize")) byId("quoteSize").oninput = function () { if (byId("quoteSizeVal")) byId("quoteSizeVal").textContent = byId("quoteSize").value + "PX"; };
if (byId("speakBtn")) byId("speakBtn").onclick = function () {
  var txt = lastScript || up(((byId("shopName") && byId("shopName").value) || DEFAULT_SHOP) + ". " + ((byId("offerQuote") && byId("offerQuote").value) || "") + ". " + ((byId("purpose") && byId("purpose").value) || "") + ". " + ((byId("cta") && byId("cta").value) || ""));
  speakPitch(txt);
  st("PLAYING VOCAL MARKETING PITCH...", false);
};
function specLine(p, l) {
  var out = new Array(), dims = new Array();
  var L = up(byId("dimL") ? byId("dimL").value.trim() : ""), B = up(byId("dimB") ? byId("dimB").value.trim() : ""), H = up(byId("dimH") ? byId("dimH").value.trim() : "");
  var V = up(byId("volMl") ? byId("volMl").value.trim() : ""), W = up(byId("weightVal") ? byId("weightVal").value.trim() : ""), wk = byId("weightUnit") ? (byId("weightUnit").value || "g") : "g";
  if (L) dims.push('L ' + L + '"');
  if (B) dims.push('B ' + B + '"');
  if (H) dims.push('H ' + H + '"');
  if (dims.length) out.push(p.sz + ": " + dims.join(" X "));
  if (V) out.push(p.vol + ": " + V + " ML");
  if (W) out.push(p.wt + ": " + W + " " + pick(pick(UNITS, wk, {}), l, up(wk)));
  return out.join("  |  ");
}
function renderSlideCanvas(im, cfg) {
  var mode = cfg.format, W = mode === "portrait" ? 1080 : (mode === "landscape" ? 1920 : 1080), H = mode === "portrait" ? 1920 : 1080;
  var cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  var c = cv.getContext("2d"); c.save(); clipShape(c, mode, W, H);
  var g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, cfg.th.a); g.addColorStop(0.6, cfg.th.b); g.addColorStop(1, cfg.th.c);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  var isWide = mode === "landscape";
  var imgBox = isWide ? { x: 84, y: 92, w: 860, h: 896 } : { x: 110, y: 120, w: W - 220, h: mode === "portrait" ? 760 : 410 };
  var detBox = isWide ? { x: 984, y: 92, w: 852, h: 896 } : { x: 110, y: mode === "portrait" ? 910 : 548, w: W - 220, h: mode === "portrait" ? 890 : 412 };
  var sg = c.createLinearGradient(imgBox.x, imgBox.y, imgBox.x + imgBox.w, imgBox.y + 116); sg.addColorStop(0, cfg.th.ac); sg.addColorStop(1, "#fde047");
  c.fillStyle = sg; rr(c, imgBox.x, imgBox.y, imgBox.w, 114, 24); c.fill();
  c.fillStyle = "#0b1120"; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = "800 " + Math.min(cfg.qSize, isWide ? 42 : 30) + "px " + cfg.qFont;
  wrap(c, cfg.qt, imgBox.w - 48, 2).forEach(function (ql, idx, arr) {
    c.fillText(ql, imgBox.x + imgBox.w / 2, imgBox.y + 57 + (idx - (arr.length - 1) / 2) * (isWide ? 42 : 30));
  });
  c.textAlign = "left"; c.textBaseline = "alphabetic";
  var stageY = imgBox.y + 130, stageH = imgBox.h - 130;
  c.fillStyle = "#ffffff"; rr(c, imgBox.x, stageY, imgBox.w, stageH, 32); c.fill();
  var innerH = cfg.spec ? stageH - 130 : stageH - 76;
  var sc = Math.min((imgBox.w - 64) / im.width, Math.max(80, innerH - 36) / im.height), dw = im.width * sc, dh = im.height * sc;
  c.drawImage(im, imgBox.x + (imgBox.w - dw) / 2, stageY + 18 + (innerH - dh) / 2, dw, dh);
  if (cfg.spec) {
    c.fillStyle = "#e2e8f0"; rr(c, imgBox.x + 28, stageY + stageH - 114, imgBox.w - 56, 44, 16); c.fill();
    c.fillStyle = "#0f172a"; c.textAlign = "center"; c.font = "800 20px " + cfg.bf;
    c.fillText(cfg.spec.slice(0, 56), imgBox.x + imgBox.w / 2, stageY + stageH - 85); c.textAlign = "left";
  }
  c.fillStyle = "#0f172a"; rr(c, imgBox.x + 28, stageY + stageH - 60, imgBox.w - 56, 44, 20); c.fill();
  c.fillStyle = "#f8fafc"; c.font = "700 19px " + cfg.bf; c.fillText((cfg.p.des + cfg.use).slice(0, 52), imgBox.x + 48, stageY + stageH - 31);
  c.fillStyle = "rgba(11,17,32,0.84)"; rr(c, detBox.x, detBox.y, detBox.w, detBox.h, 32); c.fill();
  var dx = detBox.x + 38, dwMax = detBox.w - 76, dy = detBox.y + 42;
  c.fillStyle = cfg.th.ac; rr(c, dx, dy, Math.min(310, dwMax * 0.48), 42, 20); c.fill();
  c.fillStyle = "#0b1120"; c.font = "800 18px " + cfg.bf; c.fillText(cfg.bg.slice(0, 22), dx + 18, dy + 27);
  if (cfg.shop) { c.fillStyle = "#fde047"; c.textAlign = "right"; c.font = "800 20px " + cfg.bf; c.fillText(cfg.shop.slice(0, 24), detBox.x + detBox.w - 38, dy + 27); c.textAlign = "left"; }
  dy += 88; c.fillStyle = cfg.th.tx; c.font = "800 " + (isWide ? 46 : 30) + "px " + cfg.bf;
  wrap(c, cfg.ttl, dwMax, 2).forEach(function (ln) { c.fillText(ln, dx, dy); dy += isWide ? 54 : 36; });
  c.fillStyle = cfg.th.ac; c.font = "700 19px " + cfg.bf; c.fillText(cfg.p.how, dx, dy + 8); dy += 36;
  c.fillStyle = cfg.th.mu; c.font = "600 " + (isWide ? 24 : 19) + "px " + cfg.bf;
  wrap(c, cfg.use, dwMax, 2).forEach(function (ln) { c.fillText(ln, dx, dy); dy += isWide ? 32 : 24; });
  if (isWide || mode === "portrait") {
    dy += 12; c.fillStyle = cfg.th.tx; c.font = "600 " + (isWide ? 24 : 20) + "px " + cfg.bf;
    cfg.lines.slice(0, 3).forEach(function (b) { wrap(c, "- " + b, dwMax, 2).forEach(function (ln) { c.fillText(ln, dx, dy); dy += isWide ? 32 : 26; }); });
  }
  var priceY = detBox.y + detBox.h - (isWide ? 210 : 148);
  if (cfg.mrp || cfg.off || cfg.qty) {
    c.fillStyle = "rgba(255,255,255,0.10)"; rr(c, dx, priceY, dwMax, isWide ? 104 : 68, 18); c.fill();
    c.strokeStyle = cfg.th.ac; c.lineWidth = 2; c.stroke();
    var px = dx + 22, valY = priceY + (isWide ? 70 : 48);
    if (cfg.mrp) { c.fillStyle = "#cbd5e1"; c.font = "700 " + (isWide ? 26 : 18) + "px " + cfg.bf; c.fillText(cfg.p.mrp + " RS." + cfg.mrp, px, valY); px += dwMax * 0.34; }
    if (cfg.off) { c.fillStyle = "#fde047"; c.font = "800 " + (isWide ? 34 : 22) + "px " + cfg.bf; c.fillText(cfg.p.off + " RS." + cfg.off, px, valY); px += dwMax * 0.36; }
    if (cfg.qty) { c.fillStyle = "#ffffff"; c.font = "800 " + (isWide ? 26 : 18) + "px " + cfg.bf; c.fillText(cfg.qty + " " + cfg.uTxt, px, valY); }
  }
  var ctaY = detBox.y + detBox.h - 76;
  c.fillStyle = cfg.th.ac; rr(c, dx, ctaY, dwMax, 54, 16); c.fill();
  c.fillStyle = "#0b1120"; c.font = "800 " + (isWide ? 22 : 17) + "px " + cfg.bf; c.fillText(cfg.ct.slice(0, 52), dx + 20, ctaY + 34);
  c.restore();
  return cv;
}
byId("genBtn").onclick = async function () {
  saveLocked();
  var l = curLang(), p = pick(COPY, l, COPY["en-IN"]);
  var fs = (byId("files") && byId("files").files) ? Array.from(byId("files").files) : new Array();
  if (!fs.length) { st(p.pick, true); return; }
  byId("output").textContent = "";
  st("GENERATING SINGLE COMBINED OUTPUT FILE...", false);
  try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
  var format = byId("pageFormat") ? (byId("pageFormat").value || "landscape") : "landscape";
  var th = pick(BG, byId("theme") ? byId("theme").value : "sunset", BG.sunset);
  var bg = up((byId("badge") && byId("badge").value.trim()) || p.badge);
  var pr = up(byId("purpose") ? byId("purpose").value.trim() : "");
  var mk = up(byId("promo") ? byId("promo").value.trim() : "");
  var qt = up((byId("offerQuote") && byId("offerQuote").value.trim()) || pick(QUOTE_PRESETS.diwali, l, "DIWALI OFFER"));
  var qFont = byId("quoteFont") ? (byId("quoteFont").value || "'Noto Sans Devanagari', sans-serif") : "'Noto Sans Devanagari', sans-serif";
  var qSize = byId("quoteSize") ? (parseInt(byId("quoteSize").value, 10) || 40) : 40;
  var mrp = up(byId("mrpPrice") ? byId("mrpPrice").value.trim() : "");
  var off = up(byId("offerPrice") ? byId("offerPrice").value.trim() : "");
  var qty = up(byId("qtyVal") ? byId("qtyVal").value.trim() : "");
  var uk = byId("qtyUnit") ? (byId("qtyUnit").value || "pcs") : "pcs";
  var uTxt = pick(pick(UNITS, uk, {}), l, up(uk)), spec = specLine(p, l);
  var shop = up((byId("shopName") && byId("shopName").value.trim()) || DEFAULT_SHOP);
  var wa = up((byId("waNumber") && byId("waNumber").value.trim()) || DEFAULT_MOBILE);
  var rawCta = up((byId("cta") && byId("cta").value.trim()) || pick(CTA_PRESETS.order, l, "ORDER NOW"));
  var ct = wa ? ("WHATSAPP: " + wa + " - " + rawCta) : rawCta;
  var bf = "'Noto Sans Devanagari', system-ui, sans-serif";
  try {
    var pages = new Array(), canvases = new Array(), pitchLines = new Array();
    for (var i = 0; i < fs.length; i++) {
      var f = fs.at(i), ttl = up(f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() || "FEATURED PRODUCT"), use = pr || ttl;
      var lines = mk ? mk.split(/\n+/).filter(Boolean) : Array.of(use, qt, rawCta);
      var im = await new Promise(function (res, rej) {
        var r = new FileReader();
        r.onload = function () { var m = new Image(); m.onload = function () { res(m); }; m.onerror = function () { rej(new Error("USE JPG OR PNG IMAGE")); }; m.src = r.result; };
        r.readAsDataURL(f);
      });
      var cv = renderSlideCanvas(im, { format: format, th: th, bg: bg, shop: shop, ttl: ttl, use: use, lines: lines, mrp: mrp, off: off, qty: qty, uTxt: uTxt, spec: spec, qt: qt, qFont: qFont, qSize: qSize, ct: ct, p: p, bf: bf });
      canvases.push(cv);
      var jb = await new Promise(function (res) { cv.toBlob(res, "image/jpeg", 0.94); });
      pages.push({ jb: new Uint8Array(await jb.arrayBuffer()), w: cv.width, h: cv.height });
      pitchLines.push(shop + ": " + ttl + ". " + qt + ". " + use + (off ? ". OFFER RS " + off : "") + ". " + ct);
    }
    lastScript = pitchLines.join("\n");
    combinedPdf = buildSingleMultiPagePdf(pages, lastScript);
    var totalH = canvases.reduce(function (acc, c) { return acc + c.height; }, 0);
    var sheet = document.createElement("canvas"); sheet.width = canvases.at(0).width; sheet.height = totalH;
    var sctx = sheet.getContext("2d"), cy = 0;
    canvases.forEach(function (c) { sctx.drawImage(c, 0, cy); cy += c.height; });
    combinedJpg = await new Promise(function (res) { sheet.toBlob(res, "image/jpeg", 0.92); });
    combinedAudio = await recordVoiceToneMarker(lastScript);
    if (byId("dlPdfBtn")) byId("dlPdfBtn").hidden = false;
    if (byId("dlJpgBtn")) byId("dlJpgBtn").hidden = false;
    if (byId("dlAudioBtn")) byId("dlAudioBtn").hidden = !combinedAudio;
    var card = document.createElement("div"); card.className = "card";
    var pic = document.createElement("img"); pic.src = URL.createObjectURL(combinedJpg);
    card.appendChild(pic); byId("output").appendChild(card);
    if (byId("autoSpeak") && byId("autoSpeak").checked) speakPitch(lastScript);
    st("READY: 1 COMBINED PDF (" + pages.length + " PAGE) + VOICE SCRIPT ATTACHED.", false);
  } catch (e) { st("ERROR: " + e.message, true); }
};
if (byId("dlPdfBtn")) byId("dlPdfBtn").onclick = function () { if (combinedPdf) dl(combinedPdf, "SHIVAM-ENTERPRISE-CATALOG.pdf"); };
if (byId("dlJpgBtn")) byId("dlJpgBtn").onclick = function () { if (combinedJpg) dl(combinedJpg, "SHIVAM-ENTERPRISE-IMAGE.jpg"); };
if (byId("dlAudioBtn")) byId("dlAudioBtn").onclick = function () { if (combinedAudio) dl(combinedAudio, "SHIVAM-ENTERPRISE-VOCAL.webm"); };
st("READY (V17 ACTIVE) - SHIVAM ENTERPRISE | 9689195873", false);

