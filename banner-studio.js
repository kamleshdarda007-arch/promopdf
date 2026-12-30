(function () {
  var PALETTES = {
    monsoon: {
      sky1: "#1d4ed8", sky2: "#60a5fa", floor: "#f8fafc",
      splash: "#facc15", splashInk: "#1e1b4b",
      box: "#312e81", boxInk: "#ffffff",
      burst: "#86198f", burstInk: "#ffffff",
      brand: "#a21caf", subInk: "#0f172a"
    },
    diwali: {
      sky1: "#450a0a", sky2: "#b91c1c", floor: "#fffbeb",
      splash: "#fbbf24", splashInk: "#450a0a",
      box: "#7c2d12", boxInk: "#fef08a",
      burst: "#d97706", burstInk: "#ffffff",
      brand: "#9a3412", subInk: "#1c1917"
    },
    wedding: {
      sky1: "#4a044e", sky2: "#be185d", floor: "#fff1f2",
      splash: "#fde047", splashInk: "#4a044e",
      box: "#831843", boxInk: "#ffffff",
      burst: "#9d174d", burstInk: "#fef08a",
      brand: "#831843", subInk: "#1f2937"
    },
    fresh: {
      sky1: "#064e3b", sky2: "#14b8a6", floor: "#f0fdfa",
      splash: "#fde047", splashInk: "#064e3b",
      box: "#115e59", boxInk: "#ffffff",
      burst: "#0f766e", burstInk: "#fef08a",
      brand: "#0f766e", subInk: "#0f172a"
    }
  };

  var LANG_DEFAULTS = {
    "mr-IN": {
      headline: "मान्सून सेल",
      mini: "महा-बचत",
      disc: "25% OFF",
      topRight: "फ्रेश स्टॉकवर",
      burst: "25% डिस्काउंट",
      rightTitle: "महाबचत ऑफर",
      rightSub: "मर्यादित स्टॉक सेल",
      dates: "ऑफर वैध: आजपासून 30 तारखेपर्यंत",
      tagline: "विश्वासार्ह दर्जा आणि घाऊक दर",
      addr: "कोल्हापूर, महाराष्ट्र"
    },
    "hi-IN": {
      headline: "महा बचत सेल",
      mini: "त्योहार ऑफर",
      disc: "25% OFF",
      topRight: "फ्रेश स्टॉक पर",
      burst: "25% डिस्काउंट",
      rightTitle: "महाबचत सेल",
      rightSub: "सीमित समय ऑफर",
      dates: "ऑफर मान्य: आज से 30 तारीख तक",
      tagline: "भरोसेमंद क्वालिटी और थोक रेट",
      addr: "कोल्हापूर, महाराष्ट्र"
    },
    "en-IN": {
      headline: "MEGA SALE",
      mini: "SUPER SAVER",
      disc: "25% OFF",
      topRight: "ON FRESH STOCK",
      burst: "25% DISCOUNT",
      rightTitle: "MEGA SAVING",
      rightSub: "SEASONAL OFFER",
      dates: "VALID TILL 30TH OF THIS MONTH",
      tagline: "TRUSTED QUALITY & WHOLESALE RATES",
      addr: "KOLHAPUR, MAHARASHTRA"
    }
  };

  var enc = new TextEncoder();
  var outPdf = null;
  var outJpg = null;
  var rot = 0;

  function makeEl(tag, props, children) {
    var el = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        if (k === "style") el.style.cssText = Reflect.get(props, k);
        else if (k === "text") el.textContent = Reflect.get(props, k);
        else el.setAttribute(k, Reflect.get(props, k));
      });
    }
    if (children) {
      children.forEach(function (ch) { el.appendChild(ch); });
    }
    return el;
  }

  function labeledInput(id, labelText, val) {
    var inp = makeEl("input", { id: id, type: "text", value: val || "" });
    inp.style.cssText = "width:100%;padding:8px;border-radius:8px;border:1px solid #334155;background:#0b1120;color:#fff;font-size:13px;";
    inp.addEventListener("input", function () { inp.value = inp.value.toUpperCase(); });
    return makeEl("div", null, Array.of(
      makeEl("label", { text: labelText, style: "display:block;font-size:11px;color:#cbd5e1;margin:6px 0 2px;font-weight:700;" }),
      inp
    ));
  }

  function buildPanel() {
    if (document.getElementById("retailBannerStudio")) return;
    var box = makeEl("section", {
      id: "retailBannerStudio",
      style: "max-width:720px;margin:14px auto;padding:14px;border-radius:14px;border:2px solid #facc15;background:#131c31;color:#fff;font-family:'Noto Sans Devanagari',sans-serif;"
    });
    box.appendChild(makeEl("h2", {
      text: "RETAIL POSTER BANNER BUILDER (EN / HI / MR)",
      style: "margin:0 0 8px;font-size:16px;color:#fde047;"
    }));

    var rowTop = makeEl("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:8px;" });
    var langSel = makeEl("select", { id: "rbLang", style: "width:100%;padding:8px;border-radius:8px;background:#0b1120;color:#fff;border:1px solid #334155;" }, Array.of(
      makeEl("option", { value: "mr-IN", text: "मराठी (MARATHI)" }),
      makeEl("option", { value: "hi-IN", text: "हिन्दी (HINDI)" }),
      makeEl("option", { value: "en-IN", text: "ENGLISH (INDIA)" })
    ));
    var palSel = makeEl("select", { id: "rbPal", style: "width:100%;padding:8px;border-radius:8px;background:#0b1120;color:#fff;border:1px solid #334155;" }, Array.of(
      makeEl("option", { value: "monsoon", text: "SKY MONSOON BANNER" }),
      makeEl("option", { value: "diwali", text: "ROYAL DIWALI BANNER" }),
      makeEl("option", { value: "wedding", text: "WEDDING MAGENTA BANNER" }),
      makeEl("option", { value: "fresh", text: "FRESH STOCK TEAL BANNER" })
    ));
    rowTop.appendChild(langSel);
    rowTop.appendChild(palSel);
    box.appendChild(rowTop);

    var d = LANG_DEFAULTS["mr-IN"];
    var grid1 = makeEl("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:8px;" }, Array.of(
      labeledInput("rbHead", "LEFT MAIN HEADLINE", d.headline),
      labeledInput("rbMini", "LEFT MINI BADGE", d.mini),
      labeledInput("rbDisc", "LEFT ROUND SEAL (% OFF)", d.disc),
      labeledInput("rbTopR", "RIGHT TOP LINE", d.topRight),
      labeledInput("rbBurst", "RIGHT STARBURST OFFER", d.burst),
      labeledInput("rbRTitle", "RIGHT BOLD TITLE", d.rightTitle),
      labeledInput("rbRSub", "RIGHT RIBBON LINE", d.rightSub),
      labeledInput("rbDates", "OFFER VALIDITY DATES", d.dates),
      labeledInput("rbShop", "BUSINESS NAME (LOCKED)", localStorage.getItem("rb_shop") || "SHIVAM ENTERPRISE"),
      labeledInput("rbMob", "MOBILE / WHATSAPP (LOCKED)", localStorage.getItem("rb_mob") || "9689195873"),
      labeledInput("rbTag", "BRAND TAGLINE", d.tagline),
      labeledInput("rbAddr", "SHOP ADDRESS", d.addr),
      labeledInput("rbPrice", "MRP / OFFER / QTY (E.G. MRP 999 | OFFER 749 | 1 SET)", "MRP 999 | OFFER 749 | 1 SET"),
      labeledInput("rbSpec", "SIZE (IN) / ML / WEIGHT", "8 X 6 X 4 IN | 500 ML | 500 G")
    ));
    box.appendChild(grid1);

    var fileInp = makeEl("input", {
      id: "rbFiles", type: "file", accept: "image/*", multiple: "multiple",
      style: "width:100%;margin-top:10px;padding:9px;border-radius:8px;background:#0b1120;color:#fff;border:1px solid #475569;"
    });
    box.appendChild(fileInp);

    var rotBtn = makeEl("button", {
      type: "button", text: "ROTATE PHOTO 90 DEG",
      style: "width:100%;margin-top:8px;padding:9px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#fde047;font-weight:800;cursor:pointer;"
    });
    rotBtn.onclick = function () { rot = (rot + 90) % 360; };
    box.appendChild(rotBtn);

    var genBtn = makeEl("button", {
      type: "button", text: "GENERATE RETAIL BANNER (1 COMBINED PDF + JPG)",
      style: "width:100%;margin-top:8px;padding:12px;border-radius:10px;border:0;background:#facc15;color:#0b1120;font-weight:800;cursor:pointer;"
    });
    var dlPdf = makeEl("button", {
      type: "button", text: "DOWNLOAD COMBINED BANNER PDF",
      style: "width:100%;margin-top:8px;padding:11px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#fff;font-weight:800;cursor:pointer;display:none;"
    });
    var dlJpg = makeEl("button", {
      type: "button", text: "DOWNLOAD COMBINED BANNER JPG",
      style: "width:100%;margin-top:8px;padding:11px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#fff;font-weight:800;cursor:pointer;display:none;"
    });
    var msg = makeEl("div", {
      id: "rbMsg", text: "BANNER STUDIO READY - PICK PRODUCT IMAGE(S) ABOVE.",
      style: "margin-top:8px;font-size:12px;color:#38bdf8;font-weight:700;"
    });
    var preview = makeEl("div", { id: "rbOut", style: "margin-top:10px;" });

    langSel.onchange = function () {
      var p = Reflect.get(LANG_DEFAULTS, langSel.value) || LANG_DEFAULTS["mr-IN"];
      document.getElementById("rbHead").value = p.headline;
      document.getElementById("rbMini").value = p.mini;
      document.getElementById("rbDisc").value = p.disc;
      document.getElementById("rbTopR").value = p.topRight;
      document.getElementById("rbBurst").value = p.burst;
      document.getElementById("rbRTitle").value = p.rightTitle;
      document.getElementById("rbRSub").value = p.rightSub;
      document.getElementById("rbDates").value = p.dates;
      document.getElementById("rbTag").value = p.tagline;
      document.getElementById("rbAddr").value = p.addr;
    };

    genBtn.onclick = async function () {
      var files = fileInp.files ? Array.from(fileInp.files) : new Array();
      if (!files.length) { msg.textContent = "SELECT AT LEAST 1 PRODUCT PHOTO FIRST."; return; }
      localStorage.setItem("rb_shop", document.getElementById("rbShop").value.trim() || "SHIVAM ENTERPRISE");
      localStorage.setItem("rb_mob", document.getElementById("rbMob").value.trim() || "9689195873");
      var pal = Reflect.get(PALETTES, palSel.value) || PALETTES.monsoon;
      var canvases = new Array();
      var pages = new Array();

      for (var i = 0; i < files.length; i++) {
        var f = files.at(i);
        var im = await new Promise(function (res, rej) {
          var r = new FileReader();
          r.onload = function () {
            var m = new Image();
            m.onload = function () { res(m); };
            m.onerror = function () { rej(new Error("USE JPG OR PNG")); };
            m.src = r.result;
          };
          r.readAsDataURL(f);
        });
        var cv = drawBanner(im, pal);
        canvases.push(cv);
        var jb = await new Promise(function (res) { cv.toBlob(res, "image/jpeg", 0.94); });
        pages.push({ jb: new Uint8Array(await jb.arrayBuffer()), w: 1920, h: 1080 });
      }

      outPdf = packPdf(pages);
      var sheet = document.createElement("canvas");
      sheet.width = 1920;
      sheet.height = canvases.length * 1080;
      var sc = sheet.getContext("2d");
            canvases.forEach(function (c, idx) { sc.drawImage(c, 0, idx * 1080); });
      outJpg = await new Promise(function (res) { sheet.toBlob(res, "image/jpeg", 0.92); });

      preview.textContent = "";
      var pic = document.createElement("img");
      pic.src = URL.createObjectURL(outJpg);
      pic.style.cssText = "width:100%;border-radius:10px;display:block;";
      preview.appendChild(pic);
      dlPdf.style.display = "block";
      dlJpg.style.display = "block";
      msg.textContent = "DONE: " + pages.length + " BANNER PAGE(S) PACKED INTO ONE FILE.";
    };

    dlPdf.onclick = function () { if (outPdf) saveBlob(outPdf, "SHIVAM-RETAIL-BANNER.pdf"); };
    dlJpg.onclick = function () { if (outJpg) saveBlob(outJpg, "SHIVAM-RETAIL-BANNER.jpg"); };

    box.appendChild(genBtn);
    box.appendChild(dlPdf);
    box.appendChild(dlJpg);
    box.appendChild(msg);
    box.appendChild(preview);
    document.body.appendChild(box);
  }

  function drawStarburst(c, cx, cy, outerR, innerR, points, fill) {
    c.beginPath();
    for (var i = 0; i < points * 2; i++) {
      var r = i % 2 === 0 ? outerR : innerR;
      var a = (Math.PI * i) / points;
      var x = cx + r * Math.cos(a);
      var y = cy + r * Math.sin(a);
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.closePath();
    c.fillStyle = fill;
    c.fill();
  }

  function drawBanner(im, pal) {
    var cv = document.createElement("canvas");
    cv.width = 1920;
    cv.height = 1080;
    var c = cv.getContext("2d");
    var font = "'Noto Sans Devanagari', sans-serif";

    var bg = c.createLinearGradient(0, 0, 0, 1080);
    bg.addColorStop(0, pal.sky1);
    bg.addColorStop(0.55, pal.sky2);
    bg.addColorStop(1, pal.floor);
    c.fillStyle = bg;
    c.fillRect(0, 0, 1920, 1080);

    c.fillStyle = "rgba(255,255,255,0.16)";
    c.font = "900 175px " + font;
    c.textAlign = "center";
    c.fillText("SALE", 1020, 220);

    c.fillStyle = "#ffffff";
    c.beginPath();
    c.roundRect(620, 180, 680, 640, 42);
    c.fill();
    c.save();
    c.beginPath();
    c.roundRect(642, 202, 636, 540, 30);
    c.clip();
    c.translate(960, 472);
    c.rotate((rot * Math.PI) / 180);
    var sc = Math.min(610 / im.width, 510 / im.height);
    c.drawImage(im, (-im.width * sc) / 2, (-im.height * sc) / 2, im.width * sc, im.height * sc);
    c.restore();

    c.fillStyle = pal.box;
    c.beginPath();
    c.roundRect(646, 752, 628, 52, 16);
    c.fill();
    c.fillStyle = pal.splash;
    c.font = "800 22px " + font;
    c.fillText((document.getElementById("rbPrice").value + "  •  " + document.getElementById("rbSpec").value).slice(0, 56), 960, 786);

    c.fillStyle = pal.splash;
    c.beginPath();
    c.arc(290, 360, 235, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = pal.splashInk;
    c.font = "900 78px " + font;
    c.fillText(document.getElementById("rbHead").value.slice(0, 14), 290, 370);

    c.fillStyle = pal.box;
    c.beginPath();
    c.roundRect(120, 420, 340, 110, 22);
    c.fill();
    c.fillStyle = pal.boxInk;
    c.font = "800 44px " + font;
    c.fillText(document.getElementById("rbMini").value.slice(0, 14), 290, 490);

    c.fillStyle = pal.box;
    c.beginPath();
    c.arc(165, 615, 86, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "#ffffff";
    c.lineWidth = 6;
    c.stroke();
    c.fillStyle = "#ffffff";
    c.font = "900 32px " + font;
    c.fillText(document.getElementById("rbDisc").value.slice(0, 9), 165, 626);

    c.fillStyle = "#ffffff";
    c.font = "900 54px " + font;
    c.fillText(document.getElementById("rbTopR").value.slice(0, 16), 1615, 160);
    drawStarburst(c, 1615, 390, 195, 148, 12, pal.burst);
    c.fillStyle = pal.burstInk;
    c.font = "900 46px " + font;
    c.fillText(document.getElementById("rbBurst").value.slice(0, 14), 1615, 406);

    c.fillStyle = pal.subInk;
    c.font = "900 56px " + font;
    c.fillText(document.getElementById("rbRTitle").value.slice(0, 14), 1615, 695);
    c.fillStyle = pal.box;
    c.fillRect(1395, 725, 440, 82);
    c.fillStyle = "#ffffff";
    c.font = "800 40px " + font;
    c.fillText(document.getElementById("rbRSub").value.slice(0, 16), 1615, 780);
    c.fillStyle = pal.subInk;
    c.font = "800 32px " + font;
    c.fillText(document.getElementById("rbDates").value.slice(0, 28), 1615, 868);

    c.fillStyle = "rgba(255,255,255,0.94)";
    c.fillRect(0, 896, 1920, 184);
    c.textAlign = "left";
    c.fillStyle = pal.brand;
    c.font = "900 66px " + font;
    c.fillText(document.getElementById("rbShop").value.slice(0, 26), 72, 976);
    c.fillStyle = pal.subInk;
    c.font = "700 30px " + font;
    c.fillText(
      document.getElementById("rbTag").value + "   |   " +
      document.getElementById("rbAddr").value + "   |   " +
      document.getElementById("rbMob").value,
      72, 1036
    );
    return cv;
  }

  function packPdf(pages) {
    var ps = new Array();
    var of = new Array();
    var kids = new Array();
    var pos = 0;
    var nid = 3;
    function pb(u) { ps.push(u); pos += u.length; }
    function psr(s) { pb(enc.encode(s)); }
    function ob(n, arr) {
      of.push(pos);
      psr(n + " 0 obj\n");
      arr.forEach(function (x) { if (typeof x === "string") psr(x); else pb(x); });
      psr("\nendobj\n");
    }
    var meta = pages.map(function (pg) {
      var p = nid++, i = nid++, ct = nid++;
      kids.push(p + " 0 R");
      return { p: p, i: i, ct: ct, jb: pg.jb, w: pg.w, h: pg.h };
    });
    psr("%PDF-1.4\n");
    ob(1, Array.of("<< /Type /Catalog /Pages 2 0 R >>"));
    ob(2, Array.of("<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + meta.length + " >>"));
    meta.forEach(function (m) {
      ob(m.p, Array.of("<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 " + m.i + " 0 R >> >> /MediaBox [0 0 " + m.w + " " + m.h + "] /Contents " + m.ct + " 0 R >>"));
      ob(m.i, Array.of("<< /Type /XObject /Subtype /Image /Width " + m.w + " /Height " + m.h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + m.jb.length + " >>\nstream\n", m.jb, "\nendstream"));
      var q = "q\n" + m.w + " 0 0 " + m.h + " 0 0 cm\n/Im0 Do\nQ\n";
      ob(m.ct, Array.of("<< /Length " + q.length + " >>\nstream\n" + q + "endstream"));
    });
    var xr = pos;
    psr("xref\n0 " + (of.length + 1) + "\n0000000000 65535 f \n");
    of.forEach(function (v) { psr(String(v).padStart(10, "0") + " 00000 n \n"); });
    psr("trailer\n<< /Size " + (of.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xr + "\n%%EOF");
    return new Blob(ps, { type: "application/pdf" });
  }

  function saveBlob(b, name) {
    var u = URL.createObjectURL(b);
    var a = document.createElement("a");
    a.href = u;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 5000);
  }

  buildPanel();
})();
