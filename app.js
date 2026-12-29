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
var VOICE_PROFILES = Array.of(
  { id: "in-f-warm", label: "FEMALE 1 - INDIAN WARM SHOWROOM", gender: "female", pitch: 1.08, rate: 0.94 },
  { id: "in-f-festive", label: "FEMALE 2 - INDIAN FESTIVE OFFER", gender: "female", pitch: 1.18, rate: 1.02 },
  { id: "in-f-calm", label: "FEMALE 3 - INDIAN SOFT CATALOG", gender: "female", pitch: 1.03, rate: 0.89 },
  { id: "in-f-retail", label: "FEMALE 4 - INDIAN FAST RETAIL", gender: "female", pitch: 1.22, rate: 1.08 },
  { id: "in-m-deep", label: "MALE 1 - INDIAN DEEP ANNOUNCER", gender: "male", pitch: 0.82, rate: 0.92 },
  { id: "in-m-trade", label: "MALE 2 - INDIAN WHOLESALE HOST", gender: "male", pitch: 0.88, rate: 0.99 },
  { id: "in-m-calm", label: "MALE 3 - INDIAN TRUSTED GUIDE", gender: "male", pitch: 0.85, rate: 0.90 },
  { id: "in-m-promo", label: "MALE 4 - INDIAN ENERGETIC SALE", gender: "male", pitch: 0.93, rate: 1.07 }
);
var QUOTE_PRESETS = {
  sankranti: { "en-IN": "MAKAR SANKRANTI SPECIAL - TIL-GUL FESTIVE OFFER", "hi-IN": "मकर संक्रांति स्पेशल - तिल-गुड़ त्योहार विशेष छूट", "mr-IN": "मकर संक्रांती स्पेशल - तिळगूळ सण खास सवलत" },
  wedding: { "en-IN": "WEDDING SEASON SPECIAL - GRAND GIFTING & BULK DEALS", "hi-IN": "शादी सीज़न स्पेशल - गिफ्टिंग व थोक खरीद पर खास छूट", "mr-IN": "लग्नसराई स्पेशल - आहेर व घाऊक खरेदीवर खास ऑफर" },
  ganpati: { "en-IN": "GANPATI DECORATION SPECIAL - FESTIVE HOME COLLECTION", "hi-IN": "गणपति सजावट स्पेशल - उत्सव होम डेकोर ऑफर", "mr-IN": "गणपती सजावट स्पेशल - उत्सव मखर व डेकोरेशन ऑफर" },
  diwali: { "en-IN": "DIWALI DHAMAKA OFFER - LIGHT UP YOUR CELEBRATION", "hi-IN": "दीपावली धमाका ऑफर - त्योहार की चमकदार बचत", "mr-IN": "दिवाळी धमाका ऑफर - सणासुदीची खास मोठी बचत" },
  clearance: { "en-IN": "STOCK CLEARANCE SALE - HURRY, LIMITED UNITS LEFT", "hi-IN": "स्टॉक क्लीयरेंस सेल - सीमित स्टॉक, भारी छूट", "mr-IN": "स्टॉक क्लिअरन्स सेल - मर्यादित साठा, मोठी सवलत" },
  combo: { "en-IN": "BUY 2 GET EXTRA 10% OFF - FAMILY VALUE PACK", "hi-IN": "2 की खरीद पर अतिरिक्त 10% छूट - फैमिली पैक", "mr-IN": "२ च्या खरेदीवर जादा १०% सवलत - फॅमिली पॅक" },
  gudi: { "en-IN": "GUDI PADWA NEW YEAR OFFER - AUSPICIOUS SAVINGS", "hi-IN": "गुड़ी पड़वा नववर्ष ऑफर - शुभ खरीदारी पर बचत", "mr-IN": "गुढीपाडवा नववर्ष ऑफर - शुभ खरेदीवर खास सवलत" },
  monsoon: { "en-IN": "MONSOON HOME UTILITY SALE - SMART DAILY DEALS", "hi-IN": "मानसून होम यूटिलिटी सेल - रोज़मर्रा के खास ऑफर", "mr-IN": "पावसाळी होम युटिलिटी सेल - दैनंदिन खास दर" }
};
var CTA_PRESETS = {
  order: { "en-IN": "ORDER NOW - LIMITED LAUNCH PRICING", "hi-IN": "अभी ऑर्डर करें - सीमित लॉन्च कीमत", "mr-IN": "आजच ऑर्डर करा - मर्यादित लॉन्च दर" },
  wholesale: { "en-IN": "WHOLESALE & BULK ORDERS WELCOME TODAY", "hi-IN": "थोक एवं बल्क ऑर्डर के लिए आज ही संपर्क करें", "mr-IN": "घाऊक व बल्क ऑर्डरसाठी आजच संपर्क साधा" },
  delivery: { "en-IN": "FAST HOME DELIVERY - BOOK ON WHATSAPP", "hi-IN": "तेज़ होम डिलीवरी - व्हाट्सएप पर बुक करें", "mr-IN": "जलद घरपोच सेवा - व्हॉट्सअॅपवर बुक करा" },
  visit: { "en-IN": "VISIT OUR SHOWROOM FOR LIVE DEMO", "hi-IN": "लाइव डेमो के लिए हमारे शोरूम पधारें", "mr-IN": "प्रत्यक्ष डेमोसाठी आमच्या शोरूमला भेट द्या" },
  cod: { "en-IN": "EASY DISPATCH & BULK RATE ENQUIRY OPEN", "hi-IN": "तुरंत डिस्पैच व थोक रेट पूछताछ शुरू", "mr-IN": "त्वरित डिस्पॅच व घाऊक दरासाठी संपर्क करा" },
  limited: { "en-IN": "OFFER VALID TILL STOCK LASTS - CALL NOW", "hi-IN": "स्टॉक रहने तक ऑफर मान्य - अभी कॉल करें", "mr-IN": "साठा असेपर्यंत ऑफर लागू - आजच कॉल करा" }
};
var BADGE_PRESETS = {
  inuse: { "en-IN": "IN-USE SHOWCASE", "hi-IN": "प्रत्यक्ष उपयोग", "mr-IN": "प्रत्यक्ष वापर" },
  bestseller: { "en-IN": "TOP BESTSELLER", "hi-IN": "सबसे लोकप्रिय", "mr-IN": "सर्वाधिक पसंतीचे" },
  festive: { "en-IN": "FESTIVE PICK", "hi-IN": "त्योहार स्पेशल", "mr-IN": "सण विशेष निवड" },
  wholesale: { "en-IN": "WHOLESALE RATE", "hi-IN": "थोक विशेष दर", "mr-IN": "घाऊक खास दर" },
  newarrival: { "en-IN": "NEW ARRIVAL", "hi-IN": "नया कलेक्शन", "mr-IN": "नवीन आगमन" },
  valuepack: { "en-IN": "VALUE COMBO", "hi-IN": "वैल्यू कॉम्बो", "mr-IN": "व्हॅल्यू कॉम्बो" }
};
var PROMO_SETUPS = {
  retail: {
    "en-IN": "BUILT FOR EASY EVERYDAY HOME USE.\nNEAT, DURABLE FINISH FOR LONG SERVICE.\nREADY STOCK AT PROMOTIONAL PRICE.",
    "hi-IN": "रोज़मर्रा के आसान घरेलू उपयोग के लिए उपयुक्त।\nमज़बूत और टिकाऊ फिनिश के साथ लंबे समय तक साथ।\nप्रमोशनल कीमत पर रेडी स्टॉक उपलब्ध।",
    "mr-IN": "दैनंदिन सोप्या घरगुती वापरासाठी अत्यंत उपयुक्त.\nमजबूत व टिकाऊ फिनिशमुळे दीर्घकाळ टिकणारे.\nखास प्रमोशनल दरात रेडी स्टॉक उपलब्ध."
  },
  wholesale: {
    "en-IN": "SPECIAL MARGIN FOR DEALERS & BULK BUYERS.\nUNIFORM PACKING READY FOR FAST DISPATCH.\nDIRECT WHOLESALE BOOKING ON WHATSAPP.",
    "hi-IN": "डीलर व थोक खरीदारों के लिए विशेष मार्जिन।\nतेज़ डिस्पैच के लिए एकसमान सुरक्षित पैकिंग।\nव्हाट्सएप पर सीधी थोक बुकिंग सुविधा।",
    "mr-IN": "विक्रेते व घाऊक खरेदीदारांसाठी खास मार्जिन.\nजलद डिस्पॅचसाठी एकसारखे सुरक्षित पॅकिंग.\nव्हॉट्सअॅपवर थेट घाऊक बुकिंग सुविधा."
  },
  festive: {
    "en-IN": "BRIGHTENS POOJA, MANDAP & HOME DISPLAYS.\nLIGHTWEIGHT TO PLACE, STORE & REUSE.\nLIMITED FESTIVE SEASON BATCH AVAILABLE.",
    "hi-IN": "पूजा, मंडप और घर की सजावट में खास निखार।\nरखने, संभालने और दोबारा उपयोग में आसान।\nसीमित त्योहार सीज़न स्टॉक उपलब्ध।",
    "mr-IN": "पूजा, मखर आणि घर सजावटीला आकर्षक लूक.\nठेवायला, आवरायला आणि पुन्हा वापरायला सोपे.\nमर्यादित सणासुदीचा साठा उपलब्ध."
  },
  gift: {
    "en-IN": "PRACTICAL CHOICE FOR WEDDING & RETURN GIFTS.\nPRESENTABLE LOOK SUITED FOR FAMILY EVENTS.\nCUSTOM QUANTITY SETS AVAILABLE ON ORDER.",
    "hi-IN": "शादी व रिटर्न गिफ्ट के लिए उपयोगी पसंद।\nपारिवारिक आयोजनों के लिए आकर्षक प्रस्तुति।\nऑर्डर पर मनचाही मात्रा में सेट उपलब्ध।",
    "mr-IN": "लग्नसराई व आहेरासाठी उपयुक्त भेटवस्तू.\nकौटुंबिक समारंभांसाठी आकर्षक मांडणी.\nऑर्डरनुसार हव्या त्या प्रमाणात सेट उपलब्ध."
  }
};
var PURPOSE_PRESETS = {
  kitchen: { "en-IN": "DAILY KITCHEN PREP, SERVING & ORGANIZING", "hi-IN": "रोज़ाना रसोई तैयारी, परोसने व व्यवस्थित रखने हेतु", "mr-IN": "दैनंदिन स्वयंपाक तयारी, वाढणे व मांडणीसाठी" },
  decor: { "en-IN": "HOME, MANDAP & FESTIVE STAGE DECORATION", "hi-IN": "घर, मंडप और त्योहार मंच सजावट के लिए", "mr-IN": "घर, मखर आणि सणासुदीच्या सजावटीसाठी" },
  gifting: { "en-IN": "WEDDING RETURN GIFTS & FESTIVE HAMPERS", "hi-IN": "शादी रिटर्न गिफ्ट और त्योहार हैंपर के लिए", "mr-IN": "लग्न आहेर व सणासुदीच्या भेटवस्तूंसाठी" },
  storage: { "en-IN": "NEAT COUNTER, PANTRY & TRAVEL STORAGE", "hi-IN": "काउंटर, पैंट्री और सफ़र में सुरक्षित स्टोरेज", "mr-IN": "किचन ओटा, कपाट व प्रवासातील स्टोरेजसाठी" },
  daily: { "en-IN": "CONVENIENT EVERYDAY HOME & SHOP UTILITY", "hi-IN": "घर व दुकान के सुविधाजनक दैनिक उपयोग हेतु", "mr-IN": "घर व दुकानातील सोयीस्कर दैनंदिन वापरासाठी" }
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
var enc = new TextEncoder(), combinedPdf = null, combinedJpg = null, combinedAudio = null, lastScript = "", firstLoadedImg = null;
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
st("READY (V18 ACTIVE) - SHIVAM ENTERPRISE | 9689195873", false);
