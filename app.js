var T = {
  sunset: ["#1f1135", "#7c2d12", "#f59e0b", "#fb923c", "#fff7ed", "#fed7aa"],
  midnight: ["#090d16", "#172554", "#1e293b", "#facc15", "#f8fafc", "#cbd5e1"],
  mint: ["#052e2b", "#0f766e", "#34d399", "#5eead4", "#f0fdfa", "#ccfbf1"],
  indigo: ["#0f172a", "#312e81", "#6366f1", "#a5b4fc", "#eef2ff", "#c7d2fe"]
};

var COPY = {
  "en-IN": {
    how: "HOW IT WORKS IN ACTION",
    designed: "Designed for: ",
    defaultBadge: "IN-USE SHOWCASE",
    defaultQuote: "FLAT 20% OFF • LIMITED PERIOD OFFER",
    defaultCta: "Order Now - Special Launch Pricing Available",
    useFallback: function (t) { return "Everyday practical use of " + t; },
    linesFallback: function (u) {
      return [
        "Built for dependable results in " + u.toLowerCase() + ".",
        "Clear layout showing real-world product usability.",
        "Special promotional pricing available now."
      ];
    },
    voiceReady: "Voice control ready in English.",
    pickFirst: "Select at least one product image first."
  },
  "hi-IN": {
    how: "रोज़मर्रा के उपयोग में कैसे काम करता है",
    designed: "उपयोग: ",
    defaultBadge: "प्रत्यक्ष उपयोग",
    defaultQuote: "सीमित समय ऑफर • 20% तक की विशेष छूट",
    defaultCta: "अभी ऑर्डर करें • विशेष लॉन्च कीमत उपलब्ध",
    useFallback: function (t) { return t + " का आसान और भरोसेमंद दैनिक उपयोग"; },
    linesFallback: function (u) {
      return [
        u + " के लिए टिकाऊ और तेज़ प्रदर्शन।",
        "असली उपयोग को साफ़ दिखाने वाला आकर्षक डिज़ाइन।",
        "विशेष प्रमोशनल कीमत पर अभी उपलब्ध।"
      ];
    },
    voiceReady: "हिन्दी वॉइस कंट्रोल चालू है।",
    pickFirst: "कृपया पहले कम से कम एक प्रोडक्ट फोटो चुनें।"
  },
  "mr-IN": {
    how: "प्रत्यक्ष वापरात कसे उपयुक्त ठरते",
    designed: "वापर: ",
    defaultBadge: "प्रत्यक्ष वापर",
    defaultQuote: "मर्यादित कालावधी ऑफर • २०% पर्यंत खास सवलत",
    defaultCta: "आजच ऑर्डर करा • खास लॉन्च किंमत उपलब्ध",
    useFallback: function (t) { return t + " चा सोपा आणि विश्वासार्ह दैनंदिन वापर"; },
    linesFallback: function (u) {
      return [
        u + " साठी मजबूत आणि जलद कामगिरी.",
        "खरा वापर स्पष्ट दाखवणारी आकर्षक मांडणी.",
        "खास प्रमोशनल दरात आजच उपलब्ध."
      ];
    },
    voiceReady: "मराठी व्हॉइस कंट्रोल सुरू झाले आहे.",
    pickFirst: "कृपया आधी किमान एक प्रॉडक्ट फोटो निवडा."
  }
};

function byId(id) {
  return document.getElementById(id);
}

var enc = new TextEncoder();
var pdfs = [];

function curLang() {
  return byId("lang").value || "en-IN";
}

function st(msg, isErr) {
  var el = byId("status");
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

window.onerror = function (msg) {
  st("Error: " + msg, true);
};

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
  var out = [];
  var line = "";
  for (var i = 0; i < words.length; i++) {
    var test = line ? line + " " + words[i] : words[i];
    if (c.measureText(test).width > maxW && line) {
      out.push(line);
      line = words[i];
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
  var ps = [];
  var offsets = [];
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
      if (typeof arr[i] === "string") psr(arr[i]);
      else pb(arr[i]);
    }
    psr("\nendobj\n");
  }
  psr("%PDF-1.4\n");
  ob(1, ["<< /Type /Catalog /Pages 2 0 R >>"]);
  ob(2, ["<< /Type /Pages /Kids [3 0 R] /Count 1 >>"]);
  ob(3, ["<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 4 0 R >> >> /MediaBox [0 0 " + w + " " + h + "] /Contents 5 0 R >>"]);
  ob(4, ["<< /Type /XObject /Subtype /Image /Width " + w + " /Height " + h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jb.length + " >>\nstream\n", jb, "\nendstream"]);
  var ct = "q\n" + w + " 0 0 " + h + " 0 0 cm\n/Im0 Do\nQ\n";
  ob(5, ["<< /Length " + ct.length + " >>\nstream\n" + ct + "endstream"]);
  var xr = pos;
  psr("xref\n0 6\n0000000000 65535 f \n");
  for (var j = 0; j < offsets.length; j++) {
    psr(String(offsets[j]).padStart(10, "0") + " 00000 n \n");
  }
  psr("trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" + xr + "\n%%EOF");
  return new Blob(ps, { type: "application/pdf" });
}

byId("lang").onchange = function () {
  var lang = curLang();
  var pack = COPY[lang] || COPY["en-IN"];
  byId("badge").placeholder = pack.defaultBadge;
  byId("offerQuote").placeholder = pack.defaultQuote;
  byId("cta").placeholder = pack.defaultCta;
  if (recog) recog.lang = lang;
  st("Language set to " + lang + ".", false);
  speak(pack.voiceReady);
};

byId("quoteSize").oninput = function () {
  byId("quoteSizeVal").textContent = byId("quoteSize").value + "px";
};

byId("genBtn").onclick = async function () {
  var lang = curLang();
  var pack = COPY[lang] || COPY["en-IN"];
  var input = byId("files");
  var fs = input.files ? Array.from(input.files) : [];
  if (!fs.length) {
    st(pack.pickFirst, true);
    speak(pack.pickFirst);
    return;
  }
  byId("output").textContent = "";
  pdfs = [];
  st("Generating " + fs.length + " Full HD file(s)...", false);

  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch (e) {}
  }

  var th = T[byId("theme").value] || T.sunset;
  var bg = byId("badge").value.trim() || pack.defaultBadge;
  var pr = byId("purpose").value.trim();
  var mk = byId("promo").value.trim();
  var qt = byId("offerQuote").value.trim() || pack.defaultQuote;
  var qFont = byId("quoteFont").value || "'Noto Sans Devanagari', sans-serif";
  var qSize = parseInt(byId("quoteSize").value, 10) || 40;
  var ct = byId("cta").value.trim() || pack.defaultCta;
  var bodyFont = "'Noto Sans Devanagari', system-ui, sans-serif";

  try {
    for (var i = 0; i < fs.length; i++) {
      var f = fs[i];
      var ttl = f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() || "Featured Product";
      var use = pr || pack.useFallback(ttl);
      var lines = mk ? mk.split(/\n+/).filter(Boolean) : pack.linesFallback(use);

      var im = await new Promise(function (res, rej) {
        var r = new FileReader();
        r.onload = function () {
          var m = new Image();
          m.onload = function () { res(m); };
          m.onerror = function () { rej(new Error("Use JPG or PNG image")); };
          m.src = r.result;
        };
        r.readAsDataURL(f);
      });

      var cv = document.createElement("canvas");
      cv.width = 1920;
      cv.height = 1080;
      var c = cv.getContext("2d");
      var g = c.createLinearGradient(0, 0, 1920, 1080);
      g.addColorStop(0, th[0]);
      g.addColorStop(0.6, th[1]);
      g.addColorStop(1, th[2]);
      c.fillStyle = g;
      c.fillRect(0, 0, 1920, 1080);

      // Left copy card
      c.fillStyle = "rgba(11,17,32,0.78)";
      rr(c, 88, 92, 760, 896, 36);
      c.fill();

      c.fillStyle = th[3];
      rr(c, 140, 144, 380, 52, 26);
      c.fill();
      c.fillStyle = "#0b1120";
      c.font = "800 22px " + bodyFont;
      c.fillText(bg.slice(0, 26), 168, 178);

      c.fillStyle = th[4];
      c.font = "800 54px " + bodyFont;
      var y = 278;
      wrap(c, ttl, 650, 2).forEach(function (l) {
        c.fillText(l, 140, y);
        y += 66;
      });

      y += 10;
      c.fillStyle = th[3];
      c.font = "700 24px " + bodyFont;
      c.fillText(pack.how, 140, y);
      y += 40;

      c.fillStyle = th[5];
      c.font = "500 29px " + bodyFont;
      wrap(c, use, 650, 2).forEach(function (l) {
        c.fillText(l, 140, y);
        y += 42;
      });

      y += 22;
      c.fillStyle = th[4];
      c.font = "500 28px " + bodyFont;
      lines.slice(0, 3).forEach(function (b) {
        wrap(c, "• " + b, 645, 2).forEach(function (l) {
          y += 42;
          c.fillText(l, 140, y);
        });
        y += 8;
      });

      c.fillStyle = th[3];
      rr(c, 140, 872, 650, 68, 18);
      c.fill();
      c.fillStyle = "#0b1120";
      c.font = "800 25px " + bodyFont;
      c.fillText(ct.slice(0, 44), 170, 915);

      // Dedicated bold Offer Quote Spotlight banner above product stage
      var spotGrad = c.createLinearGradient(918, 92, 1824, 224);
      spotGrad.addColorStop(0, th[3]);
      spotGrad.addColorStop(1, "#fde047");
      c.fillStyle = spotGrad;
      rr(c, 918, 92, 906, 132, 28);
      c.fill();
      c.lineWidth = 4;
      c.strokeStyle = "#ffffff";
      c.stroke();

      c.fillStyle = "#0b1120";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "800 " + qSize + "px " + qFont;
      var qLines = wrap(c, qt, 840, 2);
      var qStep = Math.round(qSize * 1.18);
      var qStartY = 158 - ((qLines.length - 1) * qStep) / 2;
      qLines.forEach(function (ql, idx) {
        c.fillText(ql, 918 + 453, qStartY + idx * qStep);
      });
      c.textAlign = "left";
      c.textBaseline = "alphabetic";

      // Product showcase stage
      c.fillStyle = "#ffffff";
      rr(c, 918, 248, 906, 740, 38);
      c.fill();
      var sc = Math.min(802 / im.width, 594 / im.height);
