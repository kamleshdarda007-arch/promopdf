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
