var T = {
  sunset: { a: "#1f1135", b: "#7c2d12", c: "#f59e0b", ac: "#fb923c", tx: "#fff7ed", mu: "#fed7aa" },
  midnight: { a: "#090d16", b: "#172554", c: "#1e293b", ac: "#facc15", tx: "#f8fafc", mu: "#cbd5e1" },
  mint: { a: "#052e2b", b: "#0f766e", c: "#34d399", ac: "#5eead4", tx: "#f0fdfa", mu: "#ccfbf1" },
  indigo: { a: "#0f172a", b: "#312e81", c: "#6366f1", ac: "#a5b4fc", tx: "#eef2ff", mu: "#c7d2fe" }
};

var PRESETS = {
  sankranti: {
    "en-IN": "MAKAR SANKRANTI SPECIAL • TIL-GUL FESTIVE OFFER",
    "hi-IN": "मकर संक्रांति स्पेशल • तिल-गुड़ त्योहार विशेष छूट",
    "mr-IN": "मकर संक्रांती स्पेशल • तिळगूळ सण खास सवलत"
  },
  wedding: {
    "en-IN": "WEDDING SEASON SPECIAL • GRAND GIFTING & BULK DEALS",
    "hi-IN": "शादी सीज़न स्पेशल • गिफ्टिंग व थोक खरीद पर खास छूट",
    "mr-IN": "लग्नसराई स्पेशल • आहेर व घाऊक खरेदीवर खास ऑफर"
  },
  ganpati: {
    "en-IN": "GANPATI DECORATION SPECIAL • FESTIVE HOME COLLECTION",
    "hi-IN": "गणपति सजावट स्पेशल • उत्सव होम डेकोर ऑफर",
    "mr-IN": "गणपती सजावट स्पेशल • उत्सव मखर व डेकोरेशन ऑफर"
  },
  diwali: {
    "en-IN": "DIWALI DHAMAKA OFFER • LIGHT UP YOUR CELEBRATION",
    "hi-IN": "दीपावली धमाका ऑफर • त्योहार की चमकदार बचत",
    "mr-IN": "दिवाळी धमाका ऑफर • सणासुदीची खास मोठी बचत"
  },
  clearance: {
    "en-IN": "STOCK CLEARANCE SALE • HURRY, LIMITED UNITS LEFT",
    "hi-IN": "स्टॉक क्लीयरेंस सेल • सीमित स्टॉक, भारी छूट",
    "mr-IN": "स्टॉक क्लिअरन्स सेल • मर्यादित साठा, मोठी सवलत"
  }
};

var UNIT_LABELS = {
  pcs: { "en-IN": "pcs", "hi-IN": "पीस", "mr-IN": "नग" },
  box: { "en-IN": "box", "hi-IN": "बॉक्स", "mr-IN": "बॉक्स" },
  dozen: { "en-IN": "dozen", "hi-IN": "दर्जन", "mr-IN": "डझन" },
  set: { "en-IN": "set", "hi-IN": "सेट", "mr-IN": "सेट" }
};

var WEIGHT_LABELS = {
  g: { "en-IN": "g", "hi-IN": "ग्राम", "mr-IN": "ग्रॅम" },
  kg: { "en-IN": "kg", "hi-IN": "किलो", "mr-IN": "किलो" }
};

var COPY = {
  "en-IN": {
    how: "HOW IT WORKS IN ACTION",
    designed: "Designed for: ",
    mrpLabel: "MRP",
    offerLabel: "OFFER",
    packLabel: "QTY",
    sizeLabel: "Size",
    volLabel: "Vol",
    wtLabel: "Wt",
    defaultBadge: "IN-USE SHOWCASE",
    defaultQuote: "FLAT 20% OFF • LIMITED PERIOD OFFER",
    defaultCta: "Order Now - Special Launch Pricing Available",
    useFallback: function (t) { return "Everyday practical use of " + t; },
    linesFallback: function (u) {
      return Array.of(
        "Built for dependable results in " + u.toLowerCase() + ".",
        "Clear layout showing real-world product usability.",
        "Special promotional pricing available now."
      );
    },
    voiceReady: "Voice control ready in English.",
    pickFirst: "Select at least one product image first."
  },
  "hi-IN": {
    how: "रोज़मर्रा के उपयोग में कैसे काम करता है",
    designed: "उपयोग: ",
    mrpLabel: "एमआरपी",
    offerLabel: "ऑफर कीमत",
    packLabel: "मात्रा",
    sizeLabel: "साइज़",
    volLabel: "मात्रा",
    wtLabel: "वजन",
    defaultBadge: "प्रत्यक्ष उपयोग",
    defaultQuote: "सीमित समय ऑफर • 20% तक की विशेष छूट",
    defaultCta: "अभी ऑर्डर करें • विशेष लॉन्च कीमत उपलब्ध",
    useFallback: function (t) { return t + " का आसान और भरोसेमंद दैनिक उपयोग"; },
    linesFallback: function (u) {
      return Array.of(
        u + " के लिए टिकाऊ और तेज़ प्रदर्शन।",
        "असली उपयोग को साफ़ दिखाने वाला आकर्षक डिज़ाइन।",
        "विशेष प्रमोशनल कीमत पर अभी उपलब्ध।"
      );
    },
    voiceReady: "हिन्दी वॉइस कंट्रोल चालू है।",
    pickFirst: "कृपया पहले कम से कम एक प्रोडक्ट फोटो चुनें।"
  },
  "mr-IN": {
    how: "प्रत्यक्ष वापरात कसे उपयुक्त ठरते",
    designed: "वापर: ",
    mrpLabel: "एमआरपी",
    offerLabel: "ऑफर दर",
    packLabel: "प्रमाण",
    sizeLabel: "आकार",
    volLabel: "क्षमता",
    wtLabel: "वजन",
    defaultBadge: "प्रत्यक्ष वापर",
    defaultQuote: "मर्यादित कालावधी ऑफर • २०% पर्यंत खास सवलत",
    defaultCta: "आजच ऑर्डर करा • खास लॉन्च किंमत उपलब्ध",
    useFallback: function (t) { return t + " चा सोपा आणि विश्वासार्ह दैनंदिन वापर"; },
    linesFallback: function (u) {
      return Array.of(
        u + " साठी मजबूत आणि जलद कामगिरी.",
        "खरा वापर स्पष्ट दाखवणारी आकर्षक मांडणी.",
        "खास प्रमोशनल दरात आजच उपलब्ध."
      );
    },
    voiceReady: "मराठी व्हॉइस कंट्रोल सुरू झाले आहे.",
    pickFirst: "कृपया आधी किमान एक प्रॉडक्ट फोटो निवडा."
  }
};

function byId(id) {
  return document.getElementById(id);
}

function getProp(obj, key, fallback) {
  if (obj && Object.prototype.hasOwnProperty.call(obj, key)) {
    return Reflect.get(obj, key);
  }
  return fallback;
}

var enc = new TextEncoder();
var pdfs = new Array();
var activePreset = null;

function curLang() {
  return byId("lang").value || "en-IN";
}

function st(msg, isErr) {
  var el = byId("status");
  if (!el) return;
  el.style.color = isErr ? "#f87171" : "#38bdf8";
  el.textContent = msg;
}

function speak(text) {
  if (!window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = curLang();
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

window.addEventListener("error", function (ev) {
  st("Error: " + (ev.message || "Script error"), true);
});

function applyPreset(key) {
  var entry = getProp(PRESETS, key, null);
  if (!entry) return;
  activePreset = key;
  var lang = curLang();
  var q = getProp(entry, lang, getProp(entry, "en-IN", ""));
  byId("offerQuote").value = q;
  st("Preset applied: " + q, false);
  speak(q);
}

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

function wrap(c, text, maxW, maxLines) {
  var words = text.split(/\s+/).filter(Boolean);
  var out = new Array();
  var line = "";
  for (var i = 0; i < words.length; i++) {
    var w = words.at(i);
    var test = line ? line + " " + w : w;
    if (c.measureText(test).width > maxW && line) {
      out.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) out.push(line);
  return out.slice(0, maxLines);
}

function dl(blob, name) {
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () {
    URL.revokeObjectURL(url);
  }, 5000);
}

function pdfFromJpg(jb, w, h) {
  var ps = new Array();
  var offsets = new Array();
  var pos = 0;
  function pb(u) {
    ps.push(u);
    pos += u.length;
  }
  function psr(s) {
    pb(enc.encode(s));
  }
  function ob(n, arr) {
    offsets.push(pos);
    psr(n + " 0 obj\n");
    for (var i = 0; i < arr.length; i++) {
      var item = arr.at(i);
      if (typeof item === "string") psr(item);
      else pb(item);
    }
    psr("\nendobj\n");
  }
  psr("%PDF-1.4\n");
  ob(1, Array.of("<< /Type /Catalog /Pages 2 0 R >>"));
  ob(2, Array.of("<< /Type /Pages /Kids [3 0 R] /Count 1 >>"));
  ob(3, Array.of("<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 4 0 R >> >> /MediaBox [0 0 " + w + " " + h + "] /Contents 5 0 R >>"));
  ob(4, Array.of("<< /Type /XObject /Subtype /Image /Width " + w + " /Height " + h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jb.length + " >>\nstream\n", jb, "\nendstream"));
  var ct = "q\n" + w + " 0 0 " + h + " 0 0 cm\n/Im0 Do\nQ\n";
  ob(5, Array.of("<< /Length " + ct.length + " >>\nstream\n" + ct + "endstream"));
  var xr = pos;
  psr("xref\n0 6\n0000000000 65535 f \n");
  for (var j = 0; j < offsets.length; j++) {
    psr(String(offsets.at(j)).padStart(10, "0") + " 00000 n \n");
  }
  psr("trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" + xr + "\n%%EOF");
  return new Blob(ps, { type: "application/pdf" });
}

document.querySelectorAll("[data-preset]").forEach(function (btn) {
  btn.onclick = function () {
    applyPreset(btn.getAttribute("data-preset"));
  };
});

byId("lang").onchange = function () {
  var lang = curLang();
  var pack = getProp(COPY, lang, getProp(COPY, "en-IN", null));
  byId("badge").placeholder = pack.defaultBadge;
  byId("offerQuote").placeholder = pack.defaultQuote;
  byId("cta").placeholder = pack.defaultCta;
  if (activePreset) {
    var entry = getProp(PRESETS, activePreset, null);
    if (entry) {
      byId("offerQuote").value = getProp(entry, lang, getProp(entry, "en-IN", ""));
    }
  }
  if (recog) recog.lang = lang;
  st("Language set to " + lang + ".", false);
  speak(pack.voiceReady);
};

byId("quoteSize").oninput = function () {
  byId("quoteSizeVal").textContent = byId("quoteSize").value + "px";
};

function buildSpecText(pack, lang) {
  var parts = new Array();
  var len = byId("dimL").value.trim();
  var brd = byId("dimB").value.trim();
  var hgt = byId("dimH").value.trim();
  var vol = byId("volMl").value.trim();
  var wt = byId("weightVal").value.trim();
  var wtUnitKey = byId("weightUnit").value || "g";
  var wtMap = getProp(WEIGHT_LABELS, wtUnitKey, null);
  var wtUnit = wtMap ? getProp(wtMap, lang, wtUnitKey) : wtUnitKey;

  var dims = new Array();
  if (len) dims.push("L " + len + '"');
  if (brd) dims.push("B " + brd + '"');
  if (hgt) dims.push("H " + hgt + '"');
  if (dims.length) {
    parts.push(pack.sizeLabel + ": " + dims.join(" x "));
  }
  if (vol) {
    parts.push(pack.volLabel + ": " + vol + " ml");
  }
  if (wt) {
    parts.push(pack.wtLabel + ": " + wt + " " + wtUnit);
  }
  return parts.join("  |  ");
}

byId("genBtn").onclick = async function () {
  var lang = curLang();
  var pack = getProp(COPY, lang, getProp(COPY, "en-IN", null));
  var input = byId("files");
  var fs = input.files ? Array.from(input.files) : new Array();
  if (!fs.length) {
    st(pack.pickFirst, true);
    speak(pack.pickFirst);
    return;
  }
  byId("output").textContent = "";
  pdfs = new Array();
  st("Generating " + fs.length + " Full HD file(s)...", false);

  if (document.fonts && document.fonts.ready) {
    try {
