var T = {
  sunset: { a: "#1f1135", b: "#7c2d12", c: "#f59e0b", ac: "#fb923c", tx: "#fff7ed", mu: "#fed7aa" },
  midnight: { a: "#090d16", b: "#172554", c: "#1e293b", ac: "#facc15", tx: "#f8fafc", mu: "#cbd5e1" },
  mint: { a: "#052e2b", b: "#0f766e", c: "#34d399", ac: "#5eead4", tx: "#f0fdfa", mu: "#ccfbf1" },
  indigo: { a: "#0f172a", b: "#312e81", c: "#6366f1", ac: "#a5b4fc", tx: "#eef2ff", mu: "#c7d2fe" }
};
var PRESETS = {
  sankranti: { "en-IN": "MAKAR SANKRANTI SPECIAL • TIL-GUL FESTIVE OFFER", "hi-IN": "मकर संक्रांति स्पेशल • तिल-गुड़ त्योहार विशेष छूट", "mr-IN": "मकर संक्रांती स्पेशल • तिळगूळ सण खास सवलत" },
  wedding: { "en-IN": "WEDDING SEASON SPECIAL • GRAND GIFTING & BULK DEALS", "hi-IN": "शादी सीज़न स्पेशल • गिफ्टिंग व थोक खरीद पर खास छूट", "mr-IN": "लग्नसराई स्पेशल • आहेर व घाऊक खरेदीवर खास ऑफर" },
  ganpati: { "en-IN": "GANPATI DECORATION SPECIAL • FESTIVE HOME COLLECTION", "hi-IN": "गणपति सजावट स्पेशल • उत्सव होम डेकोर ऑफर", "mr-IN": "गणपती सजावट स्पेशल • उत्सव मखर व डेकोरेशन ऑफर" },
  diwali: { "en-IN": "DIWALI DHAMAKA OFFER • LIGHT UP YOUR CELEBRATION", "hi-IN": "दीपावली धमाका ऑफर • त्योहार की चमकदार बचत", "mr-IN": "दिवाळी धमाका ऑफर • सणासुदीची खास मोठी बचत" },
  clearance: { "en-IN": "STOCK CLEARANCE SALE • HURRY, LIMITED UNITS LEFT", "hi-IN": "स्टॉक क्लीयरेंस सेल • सीमित स्टॉक, भारी छूट", "mr-IN": "स्टॉक क्लिअरन्स सेल • मर्यादित साठा, मोठी सवलत" }
};
var UNITS = {
  pcs: { "en-IN": "pcs", "hi-IN": "पीस", "mr-IN": "नग" },
  box: { "en-IN": "box", "hi-IN": "बॉक्स", "mr-IN": "बॉक्स" },
  dozen: { "en-IN": "dozen", "hi-IN": "दर्जन", "mr-IN": "डझन" },
  set: { "en-IN": "set", "hi-IN": "सेट", "mr-IN": "सेट" },
  g: { "en-IN": "g", "hi-IN": "ग्राम", "mr-IN": "ग्रॅम" },
  kg: { "en-IN": "kg", "hi-IN": "किलो", "mr-IN": "किलो" }
};
var COPY = {
  "en-IN": { how: "HOW IT WORKS IN ACTION", des: "Designed for: ", mrp: "MRP", off: "OFFER", qty: "QTY", sz: "Size", vol: "Vol", wt: "Wt", badge: "IN-USE SHOWCASE", quote: "FLAT 20% OFF • LIMITED PERIOD OFFER", cta: "Order Now - Special Launch Pricing Available", ready: "Voice control ready in English.", pick: "Select at least one product image first." },
  "hi-IN": { how: "रोज़मर्रा के उपयोग में कैसे काम करता है", des: "उपयोग: ", mrp: "एमआरपी", off: "ऑफर कीमत", qty: "मात्रा", sz: "साइज़", vol: "मात्रा", wt: "वजन", badge: "प्रत्यक्ष उपयोग", quote: "सीमित समय ऑफर • 20% तक की विशेष छूट", cta: "अभी ऑर्डर करें • विशेष लॉन्च कीमत उपलब्ध", ready: "हिन्दी वॉइस कंट्रोल चालू है।", pick: "कृपया पहले कम से कम एक प्रोडक्ट फोटो चुनें।" },
  "mr-IN": { how: "प्रत्यक्ष वापरात कसे उपयुक्त ठरते", des: "वापर: ", mrp: "एमआरपी", off: "ऑफर दर", qty: "प्रमाण", sz: "आकार", vol: "क्षमता", wt: "वजन", badge: "प्रत्यक्ष वापर", quote: "मर्यादित कालावधी ऑफर • २०% पर्यंत खास सवलत", cta: "आजच ऑर्डर करा • खास लॉन्च किंमत उपलब्ध", ready: "मराठी व्हॉइस कंट्रोल सुरू झाले आहे.", pick: "कृपया आधी किमान एक प्रॉडक्ट फोटो निवडा." }
};
function byId(id) { return document.getElementById(id); }
function pick(o, k, fb) { return o && Object.prototype.hasOwnProperty.call(o, k) ? Reflect.get(o, k) : fb; }
var enc = new TextEncoder(), pdfs = [], activePreset = null;
function curLang() { return byId("lang").value || "en-IN"; }
function st(msg, err) { var el = byId("status"); if (el) { el.style.color = err ? "#f87171" : "#38bdf8"; el.textContent = msg; } }
function speak(t) { try { if (window.speechSynthesis) { window.speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = curLang(); window.speechSynthesis.speak(u); } } catch (e) {} }
function applyPreset(k) { var e = pick(PRESETS, k, null); if (!e) return; activePreset = k; var q = pick(e, curLang(), pick(e, "en-IN", "")); byId("offerQuote").value = q; st("Preset: " + q, false); speak(q); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function wrap(c, txt, mw, ml) { var ws = txt.split(/\s+/).filter(Boolean), out = [], ln = ""; ws.forEach(function (w) { var t = ln ? ln + " " + w : w; if (c.measureText(t).width > mw && ln) { out.push(ln); ln = w; } else { ln = t; } }); if (ln) out.push(ln); return out.slice(0, ml); }
function dl(b, n) { var u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = n; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); }
function pdfFromJpg(jb, w, h) {
  var ps = [], of = [], pos = 0;
  function pb(u) { ps.push(u); pos += u.length; }
  function psr(s) { pb(enc.encode(s)); }
  function ob(n, arr) { of.push(pos); psr(n + " 0 obj\n"); arr.forEach(function (x) { if (typeof x === "string") psr(x); else pb(x); }); psr("\nendobj\n"); }
  psr("%PDF-1.4\n");
  ob(1, ["<< /Type /Catalog /Pages 2 0 R >>"]);
  ob(2, ["<< /Type /Pages /Kids [3 0 R] /Count 1 >>"]);
  ob(3, ["<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 4 0 R >> >> /MediaBox [0 0 " + w + " " + h + "] /Contents 5 0 R >>"]);
  ob(4, ["<< /Type /XObject /Subtype /Image /Width " + w + " /Height " + h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jb.length + " >>\nstream\n", jb, "\nendstream"]);
  var ct = "q\n" + w + " 0 0 " + h + " 0 0 cm\n/Im0 Do\nQ\n";
  ob(5, ["<< /Length " + ct.length + " >>\nstream\n" + ct + "endstream"]);
  var xr = pos;
  psr("xref\n0 6\n0000000000 65535 f \n");
  of.forEach(function (v) { psr(String(v).padStart(10, "0") + " 00000 n \n"); });
  psr("trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" + xr + "\n%%EOF");
  return new Blob(ps, { type: "application/pdf" });
}
document.querySelectorAll("[data-preset]").forEach(function (b) { b.onclick = function () { applyPreset(b.getAttribute("data-preset")); }; });
byId("lang").onchange = function () {
  var l = curLang(), p = pick(COPY, l, COPY["en-IN"]);
  byId("badge").placeholder = p.badge;
  byId("offerQuote").placeholder = p.quote;
  byId("cta").placeholder = p.cta;
  if (activePreset) { var e = pick(PRESETS, activePreset, null); if (e) byId("offerQuote").value = pick(e, l, pick(e, "en-IN", "")); }
  if (recog) recog.lang = l;
  st("Language set to " + l + ".", false);
  speak(p.ready);
};
byId("quoteSize").oninput = function () { byId("quoteSizeVal").textContent = byId("quoteSize").value + "px"; };
function specLine(p, l) {
  var out = [], dims = [], L = byId("dimL").value.trim(), B = byId("dimB").value.trim(), H = byId("dimH").value.trim(), V = byId("volMl").value.trim(), W = byId("weightVal").value.trim(), wk = byId("weightUnit").value || "g";
  if (L) dims.push("L " + L + '"');
  if (B) dims.push("B " + B + '"');
  if (H) dims.push("H " + H + '"');
  if (dims.length) out.push(p.sz + ": " + dims.join(" x "));
  if (V) out.push(p.vol + ": " + V + " ml");
  if (W) out.push(p.wt + ": " + W + " " + pick(pick(UNITS, wk, {}), l, wk));
  return out.join("  |  ");
}
byId("genBtn").onclick = async function () {
  var l = curLang(), p = pick(COPY, l, COPY["en-IN"]), fs = byId("files").files ? Array.from(byId("files").files) : [];
  if (!fs.length) { st(p.pick, true); speak(p.pick); return; }
  byId("output").textContent = "";
  pdfs = [];
  st("Generating " + fs.length + " Full HD file(s)...", false);
  try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
  var th = pick(T, byId("theme").value, T.sunset), bg = byId("badge").value.trim() || p.badge, pr = byId("purpose").value.trim(), mk = byId("promo").value.trim();
  var qt = byId("offerQuote").value.trim() || p.quote, qFont = byId("quoteFont").value || "'Noto Sans Devanagari', sans-serif", qSize = parseInt(byId("quoteSize").value, 10) || 40;
  var mrp = byId("mrpPrice").value.trim(), off = byId("offerPrice").value.trim(), qty = byId("qtyVal").value.trim(), uk = byId("qtyUnit").value || "pcs";
  var uTxt = pick(pick(UNITS, uk, {}), l, uk), spec = specLine(p, l), shop = byId("shopName").value.trim(), wa = byId("waNumber").value.trim(), rawCta = byId("cta").value.trim();
  var ct = wa ? "WhatsApp: " + wa + (rawCta ? " • " + rawCta : "") : (rawCta || p.cta), bf = "'Noto Sans Devanagari', system-ui, sans-serif";
  try {
    for (var i = 0; i < fs.length; i++) {
      var f = fs.at(i), ttl = f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() || "Featured Product", use = pr || ttl;
      var lines = mk ? mk.split(/\n+/).filter(Boolean) : [use, qt, ct];
      var im = await new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { var m = new Image(); m.onload = function () { res(m); }; m.onerror = function () { rej(new Error("Use JPG or PNG image")); }; m.src = r.result; }; r.readAsDataURL(f); });
      var cv = document.createElement("canvas"); cv.width = 1920; cv.height = 1080;
      var c = cv.getContext("2d"), g = c.createLinearGradient(0, 0, 1920, 1080);
      g.addColorStop(0, th.a); g.addColorStop(0.6, th.b); g.addColorStop(1, th.c);
      c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
      c.fillStyle = "rgba(11,17,32,0.80)"; rr(c, 88, 92, 760, 896, 36); c.fill();
      c.fillStyle = th.ac; rr(c, 136, 138, 340, 48, 24); c.fill();
      c.fillStyle = "#0b1120"; c.font = "800 20px " + bf; c.fillText(bg.slice(0, 24), 160, 170);
      if (shop) { c.fillStyle = "#fde047"; c.textAlign = "right"; c.font = "800 22px " + bf; c.fillText(shop.slice(0, 24), 796, 170); c.textAlign = "left"; }
      c.fillStyle = th.tx; c.font = "800 50px " + bf;
      var y = 258; wrap(c, ttl, 660, 2).forEach(function (ln) { c.fillText(ln, 136, y); y += 60; });
      y += 6; c.fillStyle = th.ac; c.font = "700 22px " + bf; c.fillText(p.how, 136, y); y += 36;
      c.fillStyle = th.mu; c.font = "500 27px " + bf; wrap(c, use, 660, 2).forEach(function (ln) { c.fillText(ln, 136, y); y += 38; });
      y += 14; c.fillStyle = th.tx; c.font = "500 26px " + bf;
      lines.slice(0, 3).forEach(function (b) { wrap(c, "• " + b, 650, 2).forEach(function (ln) { y += 37; c.fillText(ln, 136, y); }); y += 6; });
      if (mrp || off || qty) {
        c.fillStyle = "rgba(255,255,255,0.10)"; rr(c, 136, 718, 660, 128, 22); c.fill(); c.lineWidth = 2.5; c.strokeStyle = th.ac; c.stroke();
        var px = 164;
        if (mrp) { c.fillStyle = "#cbd5e1"; c.font = "700 20px " + bf; c.fillText(p.mrp, px, 756); var ms = "₹" + mrp; c.font = "700 34px " + bf; c.fillText(ms, px, 804); var mw = c.measureText(ms).width; c.strokeStyle = "#f87171"; c.lineWidth = 4; c.beginPath(); c.moveTo(px - 2, 793); c.lineTo(px + mw + 4, 793); c.stroke(); px += Math.max(195, mw + 44); }
        if (off) { c.fillStyle = "#fde047"; c.font = "800 20px " + bf; c.fillText(p.off, px, 756); var os = "₹" + off; c.font = "800 44px " + bf; c.fillText(os, px, 808); px += Math.max(225, c.measureText(os).width + 44); }
        if (qty) { c.fillStyle = th.ac; c.font = "700 20px " + bf; c.fillText(p.qty, px, 756); c.fillStyle = "#ffffff"; c.font = "800 32px " + bf; c.fillText(qty + " " + uTxt, px, 804); }
      }
      c.fillStyle = th.ac; rr(c, 136, 874, 660, 68, 18); c.fill(); c.fillStyle = "#0b1120"; c.font = "800 24px " + bf; c.fillText(ct.slice(0, 48), 164, 917);
      var sg = c.createLinearGradient(918, 92, 1824, 224); sg.addColorStop(0, th.ac); sg.addColorStop(1, "#fde047");
      c.fillStyle = sg; rr(c, 918, 92, 906, 132, 28); c.fill(); c.lineWidth = 4; c.strokeStyle = "#ffffff"; c.stroke();
      c.fillStyle = "#0b1120"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "800 " + qSize + "px " + qFont;
      var qls = wrap(c, qt, 840, 2), qs = Math.round(qSize * 1.18), qy = 158 - ((qls.length - 1) * qs) / 2;
      qls.forEach(function (ql, idx) { c.fillText(ql, 1371, qy + idx * qs); });
      c.textAlign = "left"; c.textBaseline = "alphabetic";
      c.fillStyle = "#ffffff"; rr(c, 918, 248, 906, 740, 38); c.fill();
      var ah = spec ? 548 : 604, sc = Math.min(802 / im.width, ah / im.height), dw = im.width * sc, dh = im.height * sc;
      c.drawImage(im, 918 + (906 - dw) / 2, 266 + (ah - dh) / 2, dw, dh);
      if (spec) { c.fillStyle = "#e2e8f0"; rr(c, 960, 842, 822, 52, 20); c.fill(); c.fillStyle = "#0f172a"; c.textAlign = "center"; c.font = "800 22px " + bf; c.fillText(spec.slice(0, 68), 1371, 876); c.textAlign = "left"; }
      c.fillStyle = "#0f172a"; rr(c, 960, 912, 822, 52, 26); c.fill(); c.fillStyle = "#f8fafc"; c.font = "600 23px " + bf; c.fillText((p.des + use).slice(0, 62), 990, 946);
      var jb = await new Promise(function (res) { cv.toBlob(res, "image/jpeg", 0.94); });
      var pb = pdfFromJpg(new Uint8Array(await jb.arrayBuffer()), 1920, 1080);
      var bn = String(i + 1).padStart(2, "0") + "-" + (ttl.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "product") + "-1920x1080";
      pdfs.push({ blob: pb, name: bn + ".pdf" });
      var card = document.createElement("div"); card.className = "card";
      var pic = document.createElement("img"); pic.src = URL.createObjectURL(jb);
      var row = document.createElement("div"); row.className = "row";
      (function (b1, n1, b2, n2) {
        var j = document.createElement("button"); j.type = "button"; j.className = "sec"; j.textContent = "Save Full HD JPG"; j.onclick = function () { dl(b1, n1); };
        var d = document.createElement("button"); d.type = "button"; d.className = "sec"; d.textContent = "Save PDF"; d.onclick = function () { dl(b2, n2); };
        row.appendChild(j); row.appendChild(d);
      })(jb, bn + ".jpg", pb, bn + ".pdf");
      card.appendChild(pic); card.appendChild(row); byId("output").appendChild(card);
    }
    byId("allBtn").hidden = pdfs.length < 2;
    st("Done! " + pdfs.length + " Full HD image(s) & PDF(s) ready.", false);
    speak("Done. " + pdfs.length + " files ready.");
  } catch (e) { st("Error: " + e.message, true); }
};
byId("allBtn").onclick = function () { pdfs.forEach(function (x, k) { setTimeout(function () { dl(x.blob, x.name); }, k * 700); }); };
var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition, recog = null, listening = false, voiceBtn = byId("voiceBtn");
function strip(t, ps) { for (var i = 0; i < ps.length; i++) { var p = ps.at(i); if (t.toLowerCase().indexOf(p) === 0) return t.slice(p.length).trim(); } return null; }
function num(t) { var m = t.match(/[\d.]+/); return m ? m.at(0) : ""; }
function runVoice(raw) {
  var t = raw.trim(), lo = t.toLowerCase(), v;
  st('Heard (' + curLang() + '): "' + t + '"', false);
  if (lo === "stop listening" || lo === "voice off" || lo === "बंद करा" || lo === "बंद करो") { listening = false; if (recog) recog.stop(); voiceBtn.textContent = "Start Voice Control (Mic Off)"; return; }
  if (lo.indexOf("marathi") > -1 || lo.indexOf("मराठी") > -1) { byId("lang").value = "mr-IN"; byId("lang").onchange(); return; }
  if (lo.indexOf("hindi") > -1 || lo.indexOf("हिन्दी") > -1 || lo.indexOf("हिंदी") > -1) { byId("lang").value = "hi-IN"; byId("lang").onchange(); return; }
  if (lo.indexOf("english") > -1 || lo.indexOf("इंग्रजी") > -1 || lo.indexOf("अंग्रेजी") > -1) { byId("lang").value = "en-IN"; byId("lang").onchange(); return; }
  if (lo.indexOf("sankranti") > -1 || lo.indexOf("संक्रांति") > -1 || lo.indexOf("संक्रांती") > -1) { applyPreset("sankranti"); return; }
  if (lo.indexOf("wedding") > -1 || lo.indexOf("शादी") > -1 || lo.indexOf("लग्न") > -1) { applyPreset("wedding"); return; }
  if (lo.indexOf("ganpati") > -1 || lo.indexOf("गणपति") > -1 || lo.indexOf("गणपती") > -1) { applyPreset("ganpati"); return; }
  if (lo.indexOf("diwali") > -1 || lo.indexOf("दीपावली") > -1 || lo.indexOf("दिवाली") > -1 || lo.indexOf("दिवाळी") > -1) { applyPreset("diwali"); return; }
  if (lo.indexOf("clearance") > -1 || lo.indexOf("क्लीयरेंस") > -1 || lo.indexOf("क्लिअरन्स") > -1) { applyPreset("clearance"); return; }
  if ((v = strip(t, ["shop name ", "shop ", "दुकान ", "शॉप "])) !== null) { byId("shopName").value = v; speak(v); return; }
  if ((v = strip(t, ["whatsapp ", "व्हाट्सएप ", "व्हॉट्सअॅप "])) !== null) { byId("waNumber").value = v; speak(v); return; }
  if ((v = strip(t, ["mrp ", "एमआरपी ", "मूळ किंमत "])) !== null && num(v)) { byId("mrpPrice").value = num(v); return; }
  if ((v = strip(t, ["offer price ", "ऑफर कीमत ", "ऑफर दर "])) !== null && num(v)) { byId("offerPrice").value = num(v); return; }
  if ((v = strip(t, ["quantity ", "qty ", "मात्रा ", "प्रमाण "])) !== null && num(v)) { byId("qtyVal").value = num(v); if (lo.indexOf("box") > -1 || lo.indexOf("बॉक्स") > -1) byId("qtyUnit").value = "box"; else if (lo.indexOf("dozen") > -1 || lo.indexOf("दर्जन") > -1 || lo.indexOf("डझन") > -1) byId("qtyUnit").value = "dozen"; else if (lo.indexOf("set") > -1 || lo.indexOf("सेट") > -1) byId("qtyUnit").value = "set"; else byId("qtyUnit").value = "pcs"; return; }
  if ((v = strip(t, ["weight ", "वजन "])) !== null && num(v)) { byId("weightVal").value = num(v); byId("weightUnit").value = (lo.indexOf("kg") > -1 || lo.indexOf("किलो") > -1) ? "kg" : "g"; return; }
  if ((v = strip(t, ["length ", "लंबाई ", "लांबी "])) !== null && num(v)) { byId("dimL").value = num(v); return; }
  if ((v = strip(t, ["breadth ", "width ", "चौड़ाई ", "रुंदी "])) !== null && num(v)) { byId("dimB").value = num(v); return; }
  if ((v = strip(t, ["height ", "ऊंचाई ", "उंची "])) !== null && num(v)) { byId("dimH").value = num(v); return; }
  if ((v = strip(t, ["volume ", "ml ", "क्षमता "])) !== null && num(v)) { byId("volMl").value = num(v); return; }
  if ((v = strip(t, ["quote ", "ऑफर ", "सवलत "])) !== null) { activePreset = null; byId("offerQuote").value = v; return; }
  if ((v = strip(t, ["purpose ", "उद्देश्य ", "वापर ", "उपयोग "])) !== null) { byId("purpose").value = v; return; }
  if ((v = strip(t, ["badge ", "बॅज ", "बैज "])) !== null) { byId("badge").value = v.toUpperCase(); return; }
  if ((v = strip(t, ["promo ", "प्रचार ", "जाहिरात "])) !== null) { var bx = byId("promo"); bx.value = bx.value.trim() ? bx.value.trim() + "\n" + v : v; return; }
  if (lo.indexOf("generate") > -1 || lo.indexOf("बनवा") > -1 || lo.indexOf("बनाओ") > -1) { byId("genBtn").click(); return; }
  if (lo.indexOf("download all") > -1 || lo.indexOf("सर्व डाउनलोड") > -1 || lo.indexOf("सभी डाउनलोड") > -1) { if (!byId("allBtn").hidden) byId("allBtn").click(); else if (pdfs.length === 1) dl(pdfs.at(0).blob, pdfs.at(0).name); }
}
if (!SpeechRec) { voiceBtn.textContent = "Voice Control Not Supported in This Browser"; voiceBtn.disabled = true; }
else {
  recog = new SpeechRec(); recog.lang = curLang(); recog.continuous = true; recog.interimResults = false;
  recog.onresult = function (ev) { var r = ev.results.item(ev.results.length - 1); if (r && r.item(0)) runVoice(r.item(0).transcript); };
  recog.onerror = function (ev) { st("Voice error: " + ev.error, true); };
  recog.onend = function () { if (listening) { try { recog.start(); } catch (e) {} } };
  voiceBtn.onclick = function () {
    if (listening) { listening = false; recog.stop(); voiceBtn.textContent = "Start Voice Control (Mic Off)"; st("Voice control paused.", false); }
    else { listening = true; recog.lang = curLang(); try { recog.start(); voiceBtn.textContent = "Listening (" + curLang() + ")... Tap to Stop"; st("Listening in " + curLang() + "...", false); speak(pick(COPY, curLang(), COPY["en-IN"]).ready); } catch (e) { listening = false; st("Mic error: " + e.message, true); } }
  };
}
st("Ready (v14 active). Pick 1 or more product images.", false);
