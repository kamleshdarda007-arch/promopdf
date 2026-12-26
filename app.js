var T = {
  sunset: ["#1f1135", "#7c2d12", "#f59e0b", "#fb923c", "#fff7ed", "#fed7aa"],
  midnight: ["#090d16", "#172554", "#1e293b", "#facc15", "#f8fafc", "#cbd5e1"],
  mint: ["#052e2b", "#0f766e", "#34d399", "#5eead4", "#f0fdfa", "#ccfbf1"],
  indigo: ["#0f172a", "#312e81", "#6366f1", "#a5b4fc", "#eef2ff", "#c7d2fe"]
};

function byId(id) {
  return document.getElementById(id);
}

var enc = new TextEncoder();
var pdfs = [];

function st(msg, isErr) {
  var el = byId("status");
  el.style.color = isErr ? "#f87171" : "#38bdf8";
  el.textContent = msg;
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

byId("genBtn").onclick = async function () {
  var input = byId("files");
  var fs = input.files ? Array.from(input.files) : [];
  if (!fs.length) {
    st("Select at least 1 product image first.", true);
    return;
  }
  byId("output").textContent = "";
  pdfs = [];
  st("Generating " + fs.length + " Full HD file(s)...", false);

  var th = T[byId("theme").value] || T.sunset;
  var bg = byId("badge").value.trim() || "IN-USE SHOWCASE";
  var pr = byId("purpose").value.trim();
  var mk = byId("promo").value.trim();
  var ct = byId("cta").value.trim() || "Order Now";

  try {
    for (var i = 0; i < fs.length; i++) {
      var f = fs[i];
      var ttl = f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() || "Featured Product";
      var use = pr || "Everyday practical use of " + ttl;
      var lines = mk
        ? mk.split(/\n+/).filter(Boolean)
        : [
            "Built for dependable results in " + use.toLowerCase() + ".",
            "Clear layout showing real-world product usability.",
            "Special promotional pricing available now."
          ];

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

      c.fillStyle = "rgba(11,17,32,0.76)";
      rr(c, 88, 96, 760, 888, 36);
      c.fill();

      c.fillStyle = th[3];
      rr(c, 140, 152, 360, 52, 26);
      c.fill();
      c.fillStyle = "#0b1120";
      c.font = "800 22px system-ui,sans-serif";
      c.fillText(bg.slice(0, 24), 168, 186);

      c.fillStyle = th[4];
      c.font = "800 58px system-ui,sans-serif";
      var y = 290;
      wrap(c, ttl, 650, 2).forEach(function (l) {
        c.fillText(l, 140, y);
        y += 70;
      });

      y += 12;
      c.fillStyle = th[3];
      c.font = "700 24px system-ui,sans-serif";
      c.fillText("HOW IT WORKS IN ACTION", 140, y);
      y += 40;

      c.fillStyle = th[5];
      c.font = "500 30px system-ui,sans-serif";
      wrap(c, use, 650, 2).forEach(function (l) {
        c.fillText(l, 140, y);
        y += 42;
      });

      y += 26;
      c.fillStyle = th[4];
      c.font = "500 29px system-ui,sans-serif";
      lines.slice(0, 3).forEach(function (b) {
        wrap(c, "- " + b, 645, 2).forEach(function (l) {
          y += 42;
          c.fillText(l, 140, y);
        });
        y += 10;
      });

      c.fillStyle = th[3];
      rr(c, 140, 868, 650, 68, 18);
      c.fill();
      c.fillStyle = "#0b1120";
      c.font = "800 26px system-ui,sans-serif";
      c.fillText(ct.slice(0, 44), 170, 911);

      c.fillStyle = "#ffffff";
      rr(c, 918, 128, 906, 770, 38);
      c.fill();
      var sc = Math.min(802 / im.width, 622 / im.height);
      var dw = im.width * sc;
      var dh = im.height * sc;
      c.drawImage(im, 918 + (906 - dw) / 2, 128 + (726 - dh) / 2, dw, dh);

      c.fillStyle = "#0f172a";
      rr(c, 960, 820, 822, 52, 26);
      c.fill();
      c.fillStyle = "#f8fafc";
      c.font = "600 23px system-ui,sans-serif";
      c.fillText(("Designed for: " + use).slice(0, 62), 990, 854);

      var jb = await new Promise(function (res) {
        cv.toBlob(res, "image/jpeg", 0.94);
      });
      var pb = pdfFromJpg(new Uint8Array(await jb.arrayBuffer()), 1920, 1080);
      var bn = String(i + 1).padStart(2, "0") + "-" + ttl.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-1920x1080";
      pdfs.push([pb, bn + ".pdf"]);

      var card = document.createElement("div");
      card.className = "card";
      var pic = document.createElement("img");
      pic.src = URL.createObjectURL(jb);
      var row = document.createElement("div");
      row.className = "row";
      (function (b1, n1, b2, n2) {
        var j = document.createElement("button");
        j.type = "button";
        j.className = "sec";
        j.textContent = "Save Full HD JPG";
        j.onclick = function () { dl(b1, n1); };
        var p = document.createElement("button");
        p.type = "button";
        p.className = "sec";
        p.textContent = "Save PDF";
        p.onclick = function () { dl(b2, n2); };
        row.appendChild(j);
        row.appendChild(p);
      })(jb, bn + ".jpg", pb, bn + ".pdf");
      card.appendChild(pic);
      card.appendChild(row);
      byId("output").appendChild(card);
    }
    byId("allBtn").hidden = pdfs.length < 2;
    st("Done! " + pdfs.length + " Full HD image(s) & PDF(s) ready.", false);
  } catch (e) {
    st("Error: " + e.message, true);
  }
};

byId("allBtn").onclick = function () {
  pdfs.forEach(function (x, k) {
    setTimeout(function () {
      dl(x[0], x[1]);
    }, k * 700);
  });
};

st("Ready (v7 active). Pick 1 or more product images.", false);
