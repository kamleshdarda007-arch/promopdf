var SHOP = "SHIVAM ENTERPRISE", MOB = "9689195873";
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
var VOICES = Array.of(
  { id: "in-f-warm", label: "FEMALE 1 - NATURAL WARM (MR / HI / EN)", pitch: 1.03, rate: 0.92, g: "f" },
  { id: "in-f-crisp", label: "FEMALE 2 - CLEAR RETAIL (MR / HI / EN)", pitch: 1.07, rate: 0.96, g: "f" },
  { id: "in-f-festive", label: "FEMALE 3 - SOFT FESTIVE (MR / HI / EN)", pitch: 1.01, rate: 0.90, g: "f" },
  { id: "in-m-deep", label: "MALE 1 - NATURAL ANNOUNCER (MR / HI / EN)", pitch: 0.91, rate: 0.91, g: "m" },
  { id: "in-m-retail", label: "MALE 2 - SHOWROOM HOST (MR / HI / EN)", pitch: 0.95, rate: 0.95, g: "m" },
  { id: "in-m-calm", label: "MALE 3 - CALM ADVISOR (MR / HI / EN)", pitch: 0.93, rate: 0.89, g: "m" }
);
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
function guessGender(v) {
  var s = ((v.name || "") + " " + (v.voiceURI || "")).toLowerCase();
  if (/female|woman|girl|lekha|aditi|raveena|kajal|swara|ananya|neerja|heera|kalpana|sangeeta|aarohi|shruti|maya|nisha|google.*marathi|google.*हिन्दी|google.*hindi/.test(s)) return "f";
  if (/male|man|boy|rishi|prabhat|madhur|manohar|hemant|arjun|vikram|rohan/.test(s)) return "m";
  return "";
}
function pickBestVoice(l, gender) {
  var vs = window.speechSynthesis ? (window.speechSynthesis.getVoices() || new Array()) : new Array();
  var code = l.toLowerCase();
  var chain = code === "mr-in"
    ? Array.of("mr-in", "mr", "hi-in", "hi", "en-in")
    : (code === "hi-in" ? Array.of("hi-in", "hi", "mr-in", "en-in") : Array.of("en-in", "en-gb", "en"));
  for (var i = 0; i < chain.length; i++) {
    var tag = chain.at(i);
    var pool = vs.filter(function (v) { return (v.lang || "").toLowerCase().indexOf(tag) === 0; });
    var byG = pool.find(function (v) { return guessGender(v) === gender; });
    if (byG) return byG;
    if (pool.length) return pool.at(0);
  }
  return null;
}
function fillVoices() {
  var sel = $("voiceProfile");
  if (!sel) return;
  sel.textContent = "";
  VOICES.forEach(function (v) {
    var o = document.createElement("option");
    o.value = v.id;
    o.textContent = v.label;
    sel.appendChild(o);
  });
}
if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = fillVoices;
if ($("lang")) $("lang").addEventListener("change", fillVoices);
fillVoices();
function speak(txt) {
  if (!window.speechSynthesis || !txt) return;
  try {
    window.speechSynthesis.cancel();
    var l = lang();
    var id = $("voiceProfile") ? $("voiceProfile").value : "in-f-warm";
    var prof = VOICES.find(function (v) { return v.id === id; }) || VOICES.at(0);
    var chosen = pickBestVoice(l, prof.g);
    var parts = String(txt).replace(/[•|]+/g, ". ").split(/[.!\n]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    parts.forEach(function (line) {
      var u = new SpeechSynthesisUtterance(line);
      if (chosen) {
        u.voice = chosen;
        u.lang = chosen.lang;
      } else {
        u.lang = l;
      }
      u.pitch = prof.pitch;
      u.rate = prof.rate;
      window.speechSynthesis.speak(u);
    });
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
  ob(2, Array.of("<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + pm.length + " >>"));
  pm.forEach(function (m) {
    ob(m.p, Array.of("<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 " + m.i + " 0 R >> >> /MediaBox [0 0 " + m.w + " " + m.h + "] /Contents " + m.ct + " 0 R >>"));
    ob(m.i, Array.of("<< /Type /XObject /Subtype /Image /Width " + m.w + " /Height " + m.h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + m.jb.length + " >>\nstream\n", m.jb, "\nendstream"));
    var q = "q\n" + m.w + " 0 0 " + m.h + " 0 0 cm\n/Im0 Do\nQ\n";
    ob(m.ct, Array.of("<< /Length " + q.length + " >>\nstream\n" + q + "endstream"));
  });
  ob(ef, Array.of("<< /Type /EmbeddedFile /Subtype /text#2Fplain /Length " + sb.length + " >>\nstream\n", sb, "\nendstream"));
  ob(fs, Array.of("<< /Type /Filespec /F (voice-script.txt) /EF << /F " + ef + " 0 R >> >>"));
  ob(nm, Array.of("<< /EmbeddedFiles << /Names [(voice-script.txt) " + fs + " 0 R] >> >>"));
  var xr = pos, tot = of.length + 1;
  psr("xref\n0 " + tot + "\n0000000000 65535 f \n");
  of.forEach(function (v) { psr(String(v).padStart(10, "0") + " 00000 n \n"); });
  psr("trailer\n<< /Size " + tot + " /Root 1 0 R >>\nstartxref\n" + xr + "\n%%EOF");
  return new Blob(ps, { type: "application/pdf" });
}
if ($("genBtn")) $("genBtn").onclick = async function () {
  saveDefaults();
  var l = lang(), cp = COPY[l] || COPY["en-IN"], fs = ($("files") && $("files").files) ? Array.from($("files").files) : new Array();
  if (!fs.length) { setMsg(cp.pick, true); return; }
  var mode = $("pageFormat") ? $("pageFormat").value : "landscape";
  var th = BGS[$("theme") ? $("theme").value : "sunset"] || BGS.sunset;
  var shop = val("shopName", SHOP), wa = val("waNumber", MOB), badge = val("badge", cp.badge);
  var qt = val("offerQuote", QUOTES.diwali[l]), cta = "WHATSAPP: " + wa + " - " + val("cta", CTAS.order[l]);
  var mrp = val("mrpPrice"), off = val("offerPrice"), qty = val("qtyVal"), uk = $("qtyUnit") ? $("qtyUnit").value : "pcs";
  var dims = new Array();
  if (val("dimL")) dims.push('L ' + val("dimL") + '"');
  if (val("dimB")) dims.push('B ' + val("dimB") + '"');
  if (val("dimH")) dims.push('H ' + val("dimH") + '"');
  var specParts = new Array();
  if (dims.length) specParts.push("SIZE: " + dims.join(" X "));
  if (val("volMl")) specParts.push("VOL: " + val("volMl") + " ML");
  if (val("weightVal")) specParts.push("WT: " + val("weightVal") + " " + up($("weightUnit") ? $("weightUnit").value : "G"));
  var spec = specParts.join(" | "), zoom = $("editZoom") ? (parseFloat($("editZoom").value) || 1) : 1;
  var ox = $("editX") ? (parseFloat($("editX").value) || 0) : 0, oy = $("editY") ? (parseFloat($("editY").value) || 0) : 0;
  var br = $("editBright") ? ($("editBright").value || 100) : 100, co = $("editContrast") ? ($("editContrast").value || 100) : 100;
  var pages = new Array(), cvs = new Array(), pitch = new Array();
  for (var i = 0; i < fs.length; i++) {
    var f = fs.at(i), ttl = up(f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() || "PRODUCT");
    var im = await new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { var m = new Image(); m.onload = function () { res(m); }; m.onerror = function () { rej(new Error("USE JPG OR PNG")); }; m.src = r.result; }; r.readAsDataURL(f); });
    var use = val("purpose", up(inferPurpose(f, im)));
    var W = mode === "portrait" ? 1080 : (mode === "landscape" ? 1920 : 1080), H = mode === "portrait" ? 1920 : 1080;
    var cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    var c = cv.getContext("2d"); c.save();
    if (mode === "circle") { c.beginPath(); c.arc(W / 2, H / 2, Math.min(W, H) / 2 - 14, 0, Math.PI * 2); c.closePath(); c.clip(); }
    if (mode === "hex") { c.beginPath(); Array.of(0, 1, 2, 3, 4, 5).forEach(function (k) { var a = Math.PI / 3 * k - Math.PI / 6, x = W / 2 + (Math.min(W, H) / 2 - 14) * Math.cos(a), y = H / 2 + (Math.min(W, H) / 2 - 14) * Math.sin(a); if (k === 0) c.moveTo(x, y); else c.lineTo(x, y); }); c.closePath(); c.clip(); }
    var gr = c.createLinearGradient(0, 0, W, H); gr.addColorStop(0, th.at(0)); gr.addColorStop(0.6, th.at(1)); gr.addColorStop(1, th.at(2));
    c.fillStyle = gr; c.fillRect(0, 0, W, H);
    var wide = mode === "landscape", ix = wide ? 84 : 100, iy = wide ? 92 : 110, iw = wide ? 860 : W - 200, ih = wide ? 896 : (mode === "portrait" ? 760 : 410);
    var dx = wide ? 984 : 100, dy = wide ? 92 : (mode === "portrait" ? 900 : 540), dw = wide ? 852 : W - 200, dh = wide ? 896 : (mode === "portrait" ? 900 : 420);
    c.fillStyle = th.at(3); rr(c, ix, iy, iw, 110, 24); c.fill();
    c.fillStyle = "#0b1120"; c.textAlign = "center"; c.font = "800 32px sans-serif";
    wrap(c, qt, iw - 40, 2).forEach(function (ql, idx) { c.fillText(ql, ix + iw / 2, iy + 48 + idx * 36); });
    c.textAlign = "left"; c.fillStyle = "#ffffff"; rr(c, ix, iy + 126, iw, ih - 126, 30); c.fill();
    c.save(); rr(c, ix + 16, iy + 142, iw - 32, ih - 210, 20); c.clip();
    c.filter = "brightness(" + br + "%) contrast(" + co + "%)";
    c.translate(ix + iw / 2 + ox, iy + 142 + (ih - 210) / 2 + oy); c.rotate(rotDeg * Math.PI / 180);
    var sc = Math.min((iw - 60) / im.width, (ih - 240) / im.height) * zoom;
    c.drawImage(im, -im.width * sc / 2, -im.height * sc / 2, im.width * sc, im.height * sc); c.restore();
    c.fillStyle = "#0f172a"; rr(c, ix + 24, iy + ih - 58, iw - 48, 44, 18); c.fill();
    c.fillStyle = "#f8fafc"; c.font = "700 18px sans-serif"; c.fillText((spec || (cp.des + use)).slice(0, 56), ix + 40, iy + ih - 30);
    c.fillStyle = "rgba(11,17,32,0.85)"; rr(c, dx, dy, dw, dh, 30); c.fill();
    c.fillStyle = th.at(3); c.font = "800 20px sans-serif"; c.fillText(badge.slice(0, 24), dx + 34, dy + 48);
    c.fillStyle = "#fde047"; c.textAlign = "right"; c.fillText(shop.slice(0, 24), dx + dw - 34, dy + 48); c.textAlign = "left";
    c.fillStyle = th.at(4); c.font = "800 " + (wide ? 44 : 28) + "px sans-serif";
    var ty = dy + 112; wrap(c, ttl, dw - 68, 2).forEach(function (ln) { c.fillText(ln, dx + 34, ty); ty += wide ? 52 : 34; });
    c.fillStyle = th.at(5); c.font = "600 22px sans-serif";
    wrap(c, use, dw - 68, 2).forEach(function (ln) { c.fillText(ln, dx + 34, ty + 14); ty += 30; });
    var lines = val("promo") ? val("promo").split(/\n+/).filter(Boolean) : Array.of(use, qt);
    c.fillStyle = th.at(4); lines.slice(0, 3).forEach(function (ln) { ty += 34; c.fillText(("- " + ln).slice(0, 46), dx + 34, ty + 16); });
    if (mrp || off || qty) {
      c.fillStyle = "#fde047"; c.font = "800 26px sans-serif";
      c.fillText((mrp ? cp.mrp + " RS." + mrp + "  " : "") + (off ? cp.off + " RS." + off + "  " : "") + (qty ? qty + " " + (UNITS[uk][l] || up(uk)) : ""), dx + 34, dy + dh - 104);
    }
    c.fillStyle = th.at(3); rr(c, dx + 34, dy + dh - 76, dw - 68, 52, 16); c.fill();
    c.fillStyle = "#0b1120"; c.font = "800 20px sans-serif"; c.fillText(cta.slice(0, 48), dx + 52, dy + dh - 44);
    c.restore(); cvs.push(cv);
    var jb = await new Promise(function (res) { cv.toBlob(res, "image/jpeg", 0.94); });
    pages.push({ jb: new Uint8Array(await jb.arrayBuffer()), w: W, h: H });
    pitch.push(shop + ". " + ttl + ". " + qt + ". " + use + ". " + cta);
  }
  scriptTxt = pitch.join("\n"); pdfBlob = makePdf(pages, scriptTxt);
  var sh = document.createElement("canvas"); sh.width = cvs.at(0).width; sh.height = cvs.reduce(function (a, b) { return a + b.height; }, 0);
  var scx = sh.getContext("2d"), py = 0; cvs.forEach(function (v) { scx.drawImage(v, 0, py); py += v.height; });
  jpgBlob = await new Promise(function (res) { sh.toBlob(res, "image/jpeg", 0.92); });
  if ($("dlPdfBtn")) $("dlPdfBtn").hidden = false;
  if ($("dlJpgBtn")) $("dlJpgBtn").hidden = false;
  if ($("output")) { $("output").textContent = ""; var img = document.createElement("img"); img.src = URL.createObjectURL(jpgBlob); $("output").appendChild(img); }
  if ($("autoSpeak") && $("autoSpeak").checked) speak(scriptTxt);
  setMsg("READY: 1 COMBINED PDF (" + pages.length + " PAGE) - " + shop + " | " + wa, false);
};
if ($("dlPdfBtn")) $("dlPdfBtn").onclick = function () { if (pdfBlob) dl(pdfBlob, "SHIVAM-ENTERPRISE-CATALOG.pdf"); };
if ($("dlJpgBtn")) $("dlJpgBtn").onclick = function () { if (jpgBlob) dl(jpgBlob, "SHIVAM-ENTERPRISE-IMAGE.jpg"); };
var EXTRA_PRESETS = {
  promo: {
    target: "promo",
    items: Array.of(
      {
        label: "VALUE SETUP",
        "en-IN": "STRONG DAILY BUILD QUALITY\nDIRECT STORE PRICING - NO MIDDLEMAN\nREADY STOCK AT SHIVAM ENTERPRISE",
        "hi-IN": "मज़बूत और टिकाऊ रोज़ाना उपयोग क्वालिटी\nसीधे स्टोर कीमत पर भारी बचत\nशिवम एंटरप्राइज में तुरंत स्टॉक उपलब्ध",
        "mr-IN": "मजबूत आणि टिकाऊ दैनंदिन वापर दर्जा\nथेट दुकान दरात मोठी बचत\nशिवम एंटरप्राइजमध्ये त्वरित साठा उपलब्ध"
      },
      {
        label: "FESTIVE SETUP",
        "en-IN": "FRESH FESTIVE ARRIVAL COLLECTION\nATTRACTIVE FINISHING FOR HOME & GIFTING\nBOOK EARLY BEFORE STOCK RUNS OUT",
        "hi-IN": "त्योहार का नया आकर्षक कलेक्शन\nघर सजावट और गिफ्टिंग के लिए शानदार\nस्टॉक खत्म होने से पहले बुक करें",
        "mr-IN": "सणासुदीचे नवीन आकर्षक कलेक्शन\nघर सजावट आणि आहेरासाठी उत्तम निवड\nसाठा संपण्यापूर्वी आजच बुक करा"
      },
      {
        label: "WHOLESALE SETUP",
        "en-IN": "SPECIAL RATES FOR BULK & RETURN GIFTS\nUNIFORM PACKING IN BOX, DOZEN & SET\nFAST DISPATCH ACROSS MAHARASHTRA",
        "hi-IN": "थोक और रिटर्न गिफ्ट पर विशेष दर\nबॉक्स, दर्जन और सेट में साफ़ पैकिंग\nतेज़ डिलीवरी सुविधा उपलब्ध",
        "mr-IN": "घाऊक आणि रिटर्न गिफ्टसाठी खास दर\nबॉक्स, डझन आणि सेटमध्ये व्यवस्थित पॅकिंग\nजलद वितरण सेवा उपलब्ध"
      }
    )
  },
  badge: {
    target: "badge",
    items: Array.of(
      { label: "BESTSELLER", "en-IN": "BESTSELLER PICK", "hi-IN": "सबसे ज़्यादा पसंद", "mr-IN": "सर्वाधिक पसंती" },
      { label: "NEW ARRIVAL", "en-IN": "NEW ARRIVAL", "hi-IN": "नया कलेक्शन", "mr-IN": "नवीन आगमन" },
      { label: "FESTIVE HIT", "en-IN": "FESTIVE SPECIAL", "hi-IN": "त्योहार स्पेशल", "mr-IN": "सण स्पेशल" },
      { label: "BULK DEAL", "en-IN": "WHOLESALE DEAL", "hi-IN": "थोक ऑफर", "mr-IN": "घाऊक ऑफर" }
    )
  },
  purpose: {
    target: "purpose",
    items: Array.of(
      { label: "KITCHEN USE", "en-IN": "DAILY KITCHEN PREP & STORAGE", "hi-IN": "रोज़ाना किचन और स्टोरेज उपयोग", "mr-IN": "दैनंदिन स्वयंपाकघर व साठवणूक" },
      { label: "DECOR USE", "en-IN": "HOME, MANDIR & FESTIVE DECOR", "hi-IN": "घर, मंदिर और त्योहार सजावट", "mr-IN": "घर, देवघर आणि सण सजावट" },
      { label: "GIFT USE", "en-IN": "WEDDING & RETURN GIFTING", "hi-IN": "शादी और रिटर्न गिफ्टिंग", "mr-IN": "लग्नसराई आणि आहेर गिफ्टिंग" }
    )
  }
};

function mountExtraPresetBars() {
  Object.keys(EXTRA_PRESETS).forEach(function (groupKey) {
    var cfg = Reflect.get(EXTRA_PRESETS, groupKey);
    var field = $(cfg.target);
    if (!field || $("bar_" + groupKey)) return;
    var bar = document.createElement("div");
    bar.id = "bar_" + groupKey;
    bar.style.display = "flex";
    bar.style.flexWrap = "wrap";
    bar.style.gap = "6px";
    bar.style.margin = "6px 0";
    cfg.items.forEach(function (item) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = item.label;
      b.onclick = function () {
        var l = lang();
        field.value = up(Reflect.get(item, l) || Reflect.get(item, "en-IN"));
      };
      bar.appendChild(b);
    });
    field.parentNode.insertBefore(bar, field);
  });
}
mountExtraPresetBars();

function listRealVoices() {
  var sel = $("voiceProfile");
  if (!sel || !window.speechSynthesis) return;
  var all = window.speechSynthesis.getVoices() || new Array();
  var code = lang().toLowerCase().slice(0, 2);
  var preferred = all.filter(function (v) {
    var vl = (v.lang || "").toLowerCase();
    return vl.indexOf(code) === 0 || vl.indexOf("mr") === 0 || vl.indexOf("hi") === 0 || vl.indexOf("en-in") === 0;
  });
  var pool = preferred.length ? preferred : all;
  sel.textContent = "";
  pool.forEach(function (v) {
    var opt = document.createElement("option");
    opt.value = "real::" + v.voiceURI;
    opt.textContent = up(v.name + " [" + v.lang + "]");
    sel.appendChild(opt);
  });
}
if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = listRealVoices;
if ($("lang")) $("lang").addEventListener("change", listRealVoices);
listRealVoices();

speak = function (txt) {
  if (!window.speechSynthesis || !txt) return;
  try {
    window.speechSynthesis.cancel();
    var selVal = $("voiceProfile") ? $("voiceProfile").value : "";
    var uri = selVal.indexOf("real::") === 0 ? selVal.slice(6) : "";
    var all = window.speechSynthesis.getVoices() || new Array();
    var chosen = all.find(function (v) { return v.voiceURI === uri; }) || null;
    String(txt).replace(/[•|]+/g, ". ").split(/[.!\n]+/).map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (line) {
      var u = new SpeechSynthesisUtterance(line);
      if (chosen) {
        u.voice = chosen;
        u.lang = chosen.lang;
      } else {
        u.lang = lang();
      }
      u.pitch = 1.0;
      u.rate = 0.96;
      window.speechSynthesis.speak(u);
    });
  } catch (e) {}
};
var DESIGN_THEMES = Array.of(
  { id: "royal_gold", name: "ROYAL GOLD", a: "#0d1326", b: "#1d2d5c", c: "#2b3f75", glow: "rgba(250,204,21,0.28)", card: "rgba(10,15,30,0.88)", ac: "#facc15", ac2: "#fde68a", tx: "#f8fafc", mu: "#dbeafe", ink: "#0b1120" },
  { id: "marigold_fest", name: "MARIGOLD FESTIVE", a: "#2d0c18", b: "#8a2315", c: "#d97706", glow: "rgba(253,224,71,0.32)", card: "rgba(26,9,16,0.86)", ac: "#fbbf24", ac2: "#fef08a", tx: "#fffbeb", mu: "#fed7aa", ink: "#1c0a09" },
  { id: "peacock_teal", name: "PEACOCK TEAL", a: "#04242b", b: "#0c5964", c: "#14b8a6", glow: "rgba(94,234,212,0.30)", card: "rgba(4,28,34,0.86)", ac: "#5eead4", ac2: "#fde047", tx: "#f0fdfa", mu: "#ccfbf1", ink: "#042026" },
  { id: "ruby_velvet", name: "RUBY VELVET", a: "#230714", b: "#6d1137", c: "#be185d", glow: "rgba(251,113,133,0.30)", card: "rgba(24,6,15,0.86)", ac: "#fda4af", ac2: "#fef08a", tx: "#fff1f2", mu: "#fecdd3", ink: "#240614" },
  { id: "botanical_sage", name: "BOTANICAL SAGE", a: "#07261c", b: "#14533d", c: "#4d7c0f", glow: "rgba(190,242,100,0.26)", card: "rgba(7,28,20,0.86)", ac: "#bef264", ac2: "#fde68a", tx: "#f7fee7", mu: "#d9f99d", ink: "#0a2417" },
  { id: "copper_espresso", name: "COPPER ESPRESSO", a: "#1b100b", b: "#4a2515", c: "#b45309", glow: "rgba(253,186,116,0.30)", card: "rgba(24,13,9,0.88)", ac: "#fdba74", ac2: "#fef08a", tx: "#fff7ed", mu: "#ffedd5", ink: "#1c0d07" },
  { id: "midnight_sapphire", name: "SAPPHIRE LUXE", a: "#090d1f", b: "#1e1b4b", c: "#4338ca", glow: "rgba(165,180,252,0.32)", card: "rgba(10,12,30,0.88)", ac: "#a5b4fc", ac2: "#fde047", tx: "#eef2ff", mu: "#c7d2fe", ink: "#0c1026" },
  { id: "ivory_pearl", name: "IVORY PEARL", a: "#f8fafc", b: "#e2e8f0", c: "#cbd5e1", glow: "rgba(217,119,6,0.18)", card: "rgba(15,23,42,0.92)", ac: "#f59e0b", ac2: "#fde68a", tx: "#f8fafc", mu: "#e2e8f0", ink: "#0f172a" }
);
var selectedDesignTheme = DESIGN_THEMES.at(0);

function mountThemeSwatches() {
  var host = $("theme");
  if (!host || $("designThemeBar")) return;
  var bar = document.createElement("div");
  bar.id = "designThemeBar";
  bar.style.display = "grid";
  bar.style.gridTemplateColumns = "repeat(4, 1fr)";
  bar.style.gap = "6px";
  bar.style.margin = "8px 0";
  DESIGN_THEMES.forEach(function (dt) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = dt.name;
    btn.style.margin = "0";
    btn.style.padding = "9px 6px";
    btn.style.fontSize = "11px";
    btn.style.fontWeight = "800";
    btn.style.borderRadius = "10px";
    btn.style.cursor = "pointer";
    btn.style.color = dt.ink;
    btn.style.border = "2px solid " + dt.ac;
    btn.style.background = "linear-gradient(135deg, " + dt.ac + ", " + dt.ac2 + ")";
    btn.onclick = function () {
      selectedDesignTheme = dt;
      BGS.custom = Array.of(dt.a, dt.b, dt.c, dt.ac, dt.tx, dt.mu);
      var opt = host.querySelector('option[value="custom"]');
      if (!opt) {
        opt = document.createElement("option");
        opt.value = "custom";
        opt.textContent = dt.name;
        host.appendChild(opt);
      } else {
        opt.textContent = dt.name;
      }
      host.value = "custom";
      setMsg("THEME APPLIED: " + dt.name, false);
    };
    bar.appendChild(btn);
  });
  host.parentNode.insertBefore(bar, host.nextSibling);
}
mountThemeSwatches();

var ROLE_VOICES = Array.of(
  { id: "role_f_soft", label: "FEMALE 1 - WARM INDIAN PROMO", g: "f", pitch: 1.09, rate: 0.91 },
  { id: "role_f_bright", label: "FEMALE 2 - BRIGHT SHOWROOM", g: "f", pitch: 1.18, rate: 0.99 },
  { id: "role_m_deep", label: "MALE 1 - DEEP ANNOUNCER", g: "m", pitch: 0.84, rate: 0.90 },
  { id: "role_m_host", label: "MALE 2 - ENERGETIC HOST", g: "m", pitch: 0.93, rate: 0.98 }
);

function refreshVoiceMenu() {
  var sel = $("voiceProfile");
  if (!sel) return;
  var prev = sel.value;
  var all = window.speechSynthesis ? (window.speechSynthesis.getVoices() || new Array()) : new Array();
  var langCode = lang().toLowerCase().slice(0, 2);
  var regional = all.filter(function (v) {
    var vl = (v.lang || "").toLowerCase();
    return vl.indexOf(langCode) === 0 || vl.indexOf("mr") === 0 || vl.indexOf("hi") === 0 || vl.indexOf("en-in") === 0;
  });
  sel.textContent = "";
  ROLE_VOICES.forEach(function (rv) {
    var o = document.createElement("option");
    o.value = rv.id;
    o.textContent = rv.label;
    sel.appendChild(o);
  });
  regional.forEach(function (v) {
    var o = document.createElement("option");
    o.value = "dev::" + v.voiceURI;
    o.textContent = up("DEVICE: " + v.name + " (" + v.lang + ")");
    sel.appendChild(o);
  });
  if (prev && Array.from(sel.options).some(function (op) { return op.value === prev; })) {
    sel.value = prev;
  }
}
refreshVoiceMenu();
setTimeout(refreshVoiceMenu, 400);
setTimeout(refreshVoiceMenu, 1400);
setTimeout(refreshVoiceMenu, 2800);
if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = refreshVoiceMenu;
if ($("lang")) $("lang").addEventListener("change", refreshVoiceMenu);

speak = function (txt) {
  if (!window.speechSynthesis || !txt) return;
  try {
    window.speechSynthesis.cancel();
    var all = window.speechSynthesis.getVoices() || new Array();
    var selVal = $("voiceProfile") ? $("voiceProfile").value : "role_f_soft";
    var l = lang().toLowerCase();
    var chosen = null;
    var pitch = 1.0;
    var rate = 0.94;
    if (selVal.indexOf("dev::") === 0) {
      var uri = selVal.slice(5);
      chosen = all.find(function (v) { return v.voiceURI === uri; }) || null;
    } else {
      var role = ROLE_VOICES.find(function (r) { return r.id === selVal; }) || ROLE_VOICES.at(0);
      pitch = role.pitch;
      rate = role.rate;
      var targets = l.indexOf("mr") === 0 ? Array.of("mr", "hi", "en-in") : (l.indexOf("hi") === 0 ? Array.of("hi", "mr", "en-in") : Array.of("en-in", "en"));
      for (var i = 0; i < targets.length && !chosen; i++) {
        var tg = targets.at(i);
        var list = all.filter(function (v) { return (v.lang || "").toLowerCase().indexOf(tg) === 0; });
        var genderHit = list.find(function (v) {
          var nm = (v.name || "").toLowerCase();
          return role.g === "m" ? /male|man|rishi|prabhat|madhur|manohar|hemant/.test(nm) : /female|woman|lekha|swara|neerja|aditi|heera|kalpana/.test(nm);
        });
        chosen = genderHit || list.at(0) || null;
      }
    }
    String(txt).replace(/[•|]+/g, ". ").split(/[.!\n]+/).map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (line) {
      var u = new SpeechSynthesisUtterance(line);
      if (chosen) {
        u.voice = chosen;
        u.lang = chosen.lang;
      } else {
        u.lang = lang();
      }
      u.pitch = pitch;
      u.rate = rate;
      window.speechSynthesis.speak(u);
    });
  } catch (e) {}
};

var origToBlob = HTMLCanvasElement.prototype.toBlob;
HTMLCanvasElement.prototype.toBlob = function (cb, type, q) {
  if (this.width >= 1080 && this.height >= 1080 && selectedDesignTheme) {
    var ctx = this.getContext("2d");
    ctx.save();
    var glow = ctx.createRadialGradient(this.width * 0.28, this.height * 0.42, 40, this.width * 0.28, this.height * 0.42, this.width * 0.48);
    glow.addColorStop(0, selectedDesignTheme.glow);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, this.width, this.height);
    ctx.lineWidth = 10;
    ctx.strokeStyle = selectedDesignTheme.ac;
    ctx.strokeRect(16, 16, this.width - 32, this.height - 32);
    ctx.lineWidth = 3;
    ctx.strokeStyle = selectedDesignTheme.ac2;
    ctx.strokeRect(32, 32, this.width - 64, this.height - 64);
    ctx.restore();
  }
  return origToBlob.call(this, cb, type, q);
};
setMsg("READY (V18 ACTIVE) - SHIVAM ENTERPRISE | 9689195873", false);

