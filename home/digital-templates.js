(function () {
"use strict";
/* Ecom Swift LLC - Digital templates shop (/category/digital-templates and its occasion pages) and the template product pages. */
if (window.__esDigital) return;
window.__esDigital = 1;
var VER = 1;
var BASE = "https://ecomswiftllc.github.io/legal/home/digital/";
var P = location.pathname.replace(/\/+$/, "").toLowerCase();
var SHOP = "/category/digital-templates";
var PRODUCT = /^\/product-page\/(?!.*framer-website)([a-z0-9-]+-template)$/;
var PAGE_SIZE = 48;
/* occasion tiles that show a chosen design instead of the third one */
var TILE = { "party-celebration-templates": "burgundy-and-gold-baroque-frame-graduation-party-invitation-template" };

function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function img(id, w) { return "https://static.wixstatic.com/media/" + id + "/v1/fill/w_" + w + ",h_" + w + ",q_80,enc_auto/preview.jpg"; }
function font() {
  if (document.getElementById("es-dt-font")) return;
  var l = document.createElement("link");
  l.id = "es-dt-font"; l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Gloock&family=Schibsted+Grotesk:wght@400..700&display=swap";
  document.head.appendChild(l);
}
var data = null;
function load() {
  return data || (data = fetch(BASE + "catalog.json?v=" + VER).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }));
}

var BASECSS = ":host{display:block;--paper:#FBFAF7;--ink:#14120E;--muted:#5E584B;--line:#E7E3D9;--wax:#8E2C48;--waxd:#6F1F37;--tint:#F6ECEF;" +
  "--head:Gloock,'Times New Roman',serif;--body:'Schibsted Grotesk','Helvetica Neue',Arial,sans-serif;color:var(--ink);font:400 16px/1.6 var(--body);text-align:left;-webkit-font-smoothing:antialiased}" +
  "*{box-sizing:border-box;margin:0;padding:0}a{color:inherit}ul,ol{list-style:none}img{display:block;max-width:100%}" +
  "h1,h2,h3{font-family:var(--head);font-weight:400;line-height:1.15;letter-spacing:-.005em}" +
  ":focus-visible{outline:2px solid var(--wax);outline-offset:3px}" +
  ".sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}";

var CSS = BASECSS +
  ".wrap{max-width:1160px;margin:0 auto;padding:28px 24px 72px}" +
  ".crumbs{font-size:14px;color:var(--muted);display:flex;gap:8px;flex-wrap:wrap}.crumbs a{text-underline-offset:3px}" +
  ".hero{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:40px;align-items:center;padding:30px 0 44px}" +
  ".cq{container-type:inline-size}h1{font-size:clamp(34px,4.6cqw,54px)}.lead{margin-top:18px;max-width:54ch;color:var(--muted);font-size:18px}" +
  ".facts{display:grid;grid-template-columns:repeat(2,max-content);gap:8px 28px;margin-top:22px;font-size:15px;font-weight:500}" +
  ".facts li::before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--wax);margin-right:10px;vertical-align:2px}" +
  ".btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 28px;border-radius:999px;background:var(--wax);color:#fff;font:600 16px var(--body);text-decoration:none;border:0;cursor:pointer}" +
  ".btn:hover{background:var(--waxd)}.hero .btn{margin-top:28px}" +
  /* the one flourish: three real designs laid out like cards on a table */
  ".table{position:relative;aspect-ratio:1/.86}" +
  ".table a{position:absolute;width:58%;background:#fff;padding:8px;box-shadow:0 18px 40px -18px rgba(40,20,20,.45);border-radius:4px}" +
  ".table img{width:100%;height:auto;aspect-ratio:1;object-fit:cover}" +
  ".table a:nth-child(1){left:0;top:12%;transform:rotate(-7deg)}.table a:nth-child(2){right:0;top:3%;transform:rotate(6deg)}.table a:nth-child(3){left:21%;top:30%;transform:rotate(-1deg)}" +
  "h2{font-size:clamp(26px,3cqw,34px);margin-bottom:18px}" +
  ".occ{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:22px 16px;margin-bottom:56px}" +
  ".occ a{display:block;text-decoration:none}.occ img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:var(--line)}" +
  ".occ strong{display:block;margin-top:10px;font:600 15px/1.35 var(--body)}.occ span{font-size:14px;color:var(--muted)}.occ a:hover strong{text-decoration:underline;text-underline-offset:4px}" +
  ".tools{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:14px}" +
  ".tools h2{margin:0}input[type=search]{min-height:48px;width:min(380px,100%);padding:0 20px;border:1px solid #8B8576;border-radius:999px;font:400 16px var(--body);color:var(--ink);background:#fff}" +
  ".chips{display:flex;flex-wrap:wrap;gap:8px;padding:4px 2px 14px;margin-bottom:8px}" +
  ".chips a{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:#fff;font-size:14px;font-weight:500;text-decoration:none}" +
  ".chips a:hover{border-color:var(--wax)}.chips a[aria-current=page]{background:var(--ink);border-color:var(--ink);color:#fff}" +
  ".count{font-size:14px;color:var(--muted);margin-bottom:16px}" +
  ".grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:30px 18px}" +
  ".card a{display:block;text-decoration:none}.card .ph{border-radius:10px;overflow:hidden;background:var(--line);aspect-ratio:1}" +
  ".card img{width:100%;height:100%;object-fit:cover;transition:transform .35s ease}.card a:hover img{transform:scale(1.035)}" +
  ".card h3{font:500 15px/1.4 var(--body);margin-top:10px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}" +
  ".card .tag{display:block;margin-top:3px;font-size:13px;line-height:1.35;color:var(--muted)}.card p{font-weight:700;margin-top:2px}.card a:hover h3{text-decoration:underline;text-underline-offset:4px}" +
  ".more{display:flex;justify-content:center;margin-top:36px}.empty{padding:36px 0;text-align:center;color:var(--muted)}.empty .btn{margin-top:16px}" +
  ".how{margin-top:72px;background:var(--tint);border-radius:18px;padding:34px}" +
  ".how ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;counter-reset:s}" +
  ".how li{counter-increment:s}.how li::before{content:counter(s);font:400 34px/1 var(--head);color:var(--wax)}" +
  ".how h3{font:600 17px var(--body);margin:10px 0 4px}.how p{color:var(--muted);font-size:15px}" +
  ".faq{margin-top:60px;max-width:780px}details{border-bottom:1px solid var(--line)}summary{cursor:pointer;padding:16px 0;font-weight:600;list-style:none;display:flex;justify-content:space-between;gap:16px}" +
  "summary::-webkit-details-marker{display:none}summary::after{content:'+';font-size:20px;line-height:1.2;color:var(--wax)}details[open] summary::after{content:'\\2212'}details p{padding:0 0 18px;color:var(--muted)}" +
  "[hidden]{display:none!important}" +
  "@container (max-width:1000px){.occ{grid-template-columns:repeat(3,minmax(0,1fr))}.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}" +
  "@container (max-width:760px){.wrap{padding:18px 16px 56px}.hero{grid-template-columns:1fr;gap:22px;padding:22px 0 34px}.facts{grid-template-columns:1fr;gap:4px;margin-top:18px}.occ{grid-template-columns:repeat(2,minmax(0,1fr))}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 12px}.how{padding:24px}.how ol{grid-template-columns:1fr}input[type=search]{width:100%}.chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-right:-16px}}" +
  "@media(prefers-reduced-motion:reduce){*{transition:none!important}}";

var FAQ = [
  ["How will I receive my template?", "It is an instant download. As soon as payment is complete you can download a PDF with your private template link and step-by-step instructions. Nothing is shipped."],
  ["Do I need a paid Canva subscription?", "No. Every template is Canva editable with a free account, on a computer, tablet or phone."],
  ["What can I change in a design?", "You can edit the text, colors and fonts, add your own photos, and move or remove elements."],
  ["Can I print it or send it online?", "Yes. Download your design from Canva as a PDF to print, or as an image to send by WhatsApp, text, email or social media. Animated designs download as video."],
  ["What are the license and refund terms?", "A template is for your own use and may not be resold or shared. Business card and restaurant menu designs may be used for your own business. Refunds are available within 10 days if the file was not received, is broken or cannot be accessed. For help, email support@ecomswiftllc.com."]
];

function card(it) {
  return '<li class="card"><a href="/product-page/' + esc(it[1]) + '"><div class="ph"><img src="' + img(it[3], 420) + '" alt="' + esc(it[0]) + ' template preview" width="420" height="420" loading="lazy" decoding="async"></div><h3>' + esc(it[0]) + "</h3><span class='tag'>Canva editable, instant download</span><p>$4.99</p></a></li>";
}

function shopHtml(d, cat) {
  var items = cat < 0 ? d.items : d.items.filter(function (i) { return i[2] === cat; });
  var title = cat < 0 ? "Canva editable invitation templates" : "Canva editable " + d.cats[cat].name.toLowerCase();
  var lead = (cat < 0 ? items.length + " designs for birthdays, weddings, baby showers, holidays and more." : items.length + " designs in this collection.") +
    " Instant download: open your design in a free Canva account, change the wording, then print it or send it.";
  var first = function (c) { return d.items.filter(function (i) { return i[2] === c; }); };
  /* hero cards: for the main page one design each from three occasions */
  var picks = (cat < 0 ? [first(1)[0], first(2)[0], d.items.filter(function (i) { return i[1] === "safari-bunting-giraffe-and-lion-birthday-invitation-template"; })[0] || first(0)[0]] : items.slice(0, 3)).filter(Boolean);
  var h = '<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span>' +
    (cat < 0 ? '<span aria-current="page">Digital templates</span>' : '<a href="' + SHOP + '">Digital templates</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(d.cats[cat].short) + "</span>") + "</nav>";
  h += '<header class="hero"><div><h1>' + esc(title) + '</h1><p class="lead">' + esc(lead) + "</p>" +
    '<ul class="facts"><li>$4.99 each</li><li>Instant download</li><li>No Canva Pro needed</li><li>Edit on phone or computer</li></ul>' +
    '<a class="btn" href="#designs" data-jump>Browse designs</a></div><div class="table">' +
    picks.map(function (i) { return '<a href="/product-page/' + esc(i[1]) + '"><img src="' + img(i[3], 520) + '" alt="' + esc(i[0]) + ' template preview" width="520" height="520"></a>'; }).join("") + "</div></header>";
  if (cat < 0) {
    h += '<section aria-labelledby="occ-h"><h2 id="occ-h">Choose an occasion</h2><ul class="occ">' + d.cats.map(function (c, n) {
      var l = first(n);
      if (!l.length) return "";
      var pick = l.filter(function (i) { return i[1] === TILE[c.slug]; })[0] || l[Math.min(2, l.length - 1)];
      return '<li><a href="/category/' + esc(c.slug) + '"><img src="' + img(pick[3], 360) + '" alt="" width="360" height="270" loading="lazy"><strong>' + esc(c.short) + "</strong><span>" + l.length + " designs</span></a></li>";
    }).join("") + "</ul></section>";
  }
  h += '<section id="designs" aria-labelledby="all-h"><div class="tools"><h2 id="all-h" tabindex="-1">' + (cat < 0 ? "All designs" : "Designs") + '</h2><label class="sr" for="q">Search designs</label><input id="q" type="search" placeholder="Search, for example dinosaur or floral" autocomplete="off"></div>' +
    '<nav class="chips" aria-label="Occasions"><a href="' + SHOP + '"' + (cat < 0 ? ' aria-current="page"' : "") + ">All</a>" +
    d.cats.map(function (c, n) { return '<a href="/category/' + esc(c.slug) + '"' + (n === cat ? ' aria-current="page"' : "") + ">" + esc(c.short) + "</a>"; }).join("") + "</nav>" +
    '<p class="count" role="status"></p><ul class="grid"></ul><div class="empty" hidden><p></p><button type="button" class="btn">Clear search</button></div><div class="more"><button type="button" class="btn"></button></div></section>';
  h += '<section class="how" aria-labelledby="how-h"><h2 id="how-h">How it works</h2><ol>' +
    "<li><h3>Buy and download</h3><p>After checkout you download a PDF that holds your template link.</p></li>" +
    "<li><h3>Edit in Canva</h3><p>Open the link, choose “Use template” and change names, date, place and photos.</p></li>" +
    "<li><h3>Print or send</h3><p>Download your design from Canva, then print it or send it by message or email.</p></li></ol></section>";
  h += '<section class="faq" aria-labelledby="faq-h"><h2 id="faq-h">Questions before you buy</h2>' + FAQ.map(function (f) { return "<details><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>"; }).join("") + "</section></div>";
  return h;
}

function wire(root, d, cat) {
  var items = cat < 0 ? d.items : d.items.filter(function (i) { return i[2] === cat; });
  /* mix the occasions on the main page so the first screen is not one category only */
  if (cat < 0) {
    var seen = {};
    items = items.map(function (i) { var k = seen[i[2]] = (seen[i[2]] || 0) + 1; return [k, i[2], i]; })
      .sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
  }
  var $ = function (s) { return root.querySelector(s); };
  var grid = $(".grid"), q = $("#q"), count = $(".count"), more = $(".more"), empty = $(".empty"), shown = 0, list = items;
  function draw(reset) {
    if (reset) { grid.innerHTML = ""; shown = 0; }
    var next = list.slice(shown, shown + PAGE_SIZE);
    grid.insertAdjacentHTML("beforeend", next.map(card).join(""));
    shown += next.length;
    count.textContent = "Showing " + shown + " of " + list.length + (list.length === 1 ? " design" : " designs");
    more.hidden = shown >= list.length;
    more.firstChild.textContent = "Show " + Math.min(PAGE_SIZE, list.length - shown) + " more";
    empty.hidden = !!list.length;
    count.hidden = !list.length;
    if (!list.length) empty.firstChild.textContent = "No design matches “" + q.value.trim() + "”. Try a color, a theme or another occasion.";
  }
  function filter() {
    var words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    list = items.filter(function (i) {
      var t = (i[0] + " " + d.cats[i[2]].name).toLowerCase();
      return words.every(function (w) { return t.indexOf(w) > -1; });
    });
    draw(true);
  }
  var timer;
  q.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(filter, 180); });
  more.firstChild.addEventListener("click", function () { var at = shown; draw(false); var a = grid.children[at]; if (a) a.querySelector("a").focus({ preventScroll: true }); });
  empty.querySelector("button").addEventListener("click", function () { q.value = ""; filter(); q.focus(); });
  $("[data-jump]").addEventListener("click", function (e) { e.preventDefault(); var h = $("#all-h"); h.scrollIntoView({ block: "start" }); h.focus({ preventScroll: true }); });
  draw(true);
}

/* ---------- shop and occasion pages: draw over the native Wix category page ---------- */
var HIDE = "html.es-dt-page #SITE_PAGES>*:not(#es-dt-host){display:none!important}" +
  "html.es-dt-page,html.es-dt-page body{background:#FBFAF7!important}#es-dt-host{display:block;width:100%;grid-area:1/1/2/2;align-self:start;padding-top:96px}";
function unhide() { var e = document.getElementById("es-dt-pre"); if (e) e.remove(); }
function shop() {
  font();
  load().then(function (d) {
    var cat = -1, slug = P.split("/")[2];
    d.cats.forEach(function (c, n) { if (c.slug === slug) cat = n; });
    if (cat < 0 && P !== SHOP) { unhide(); return; }
    var host = document.createElement("div");
    host.id = "es-dt-host";
    var root = host.attachShadow({ mode: "open" });
    root.innerHTML = "<style>" + CSS + "h2{scroll-margin-top:100px}</style><div class='cq'></div>";
    root.lastChild.innerHTML = shopHtml(d, cat);
    wire(root, d, cat);
    var style = document.createElement("style");
    style.id = "es-dt-css"; style.textContent = HIDE;
    function mount() {
      if (location.pathname.replace(/\/+$/, "").toLowerCase() !== P) { host.remove(); document.documentElement.classList.remove("es-dt-page"); return; }
      var sp = document.querySelector("#SITE_PAGES") || document.querySelector("#PAGES_CONTAINER");
      if (!sp) return;
      if (!style.isConnected) document.head.appendChild(style);
      if (!document.documentElement.classList.contains("es-dt-page")) document.documentElement.classList.add("es-dt-page");
      if (!host.isConnected) sp.appendChild(host);
      unhide();
    }
    new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
  }).catch(unhide); /* the native Wix category page stays usable */
}

/* ---------- product pages: buying facts, more designs from the same occasion, no unrelated app promo ---------- */
var PCSS = BASECSS +
  ".facts{margin:18px 0;padding:16px 18px;background:var(--tint);border-radius:12px;display:grid;gap:7px;font-size:15px}" +
  ".facts li::before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--wax);margin-right:10px;vertical-align:2px}" +
  ".rel{max-width:980px;margin:36px auto 48px;padding:0 16px}.rel h2{font-size:28px;margin-bottom:16px}" +
  ".grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.card a{display:block;text-decoration:none}" +
  ".ph{aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--line)}.ph img{width:100%;height:100%;object-fit:cover}" +
  ".card h3{font:500 14px/1.4 var(--body);margin-top:8px}.card .tag{display:block;font-size:13px;line-height:1.35;color:var(--muted)}.card p{font-weight:700;font-size:15px}" +
  ".all{display:inline-block;margin-top:18px;font-weight:600;color:var(--wax);text-underline-offset:4px;padding:10px 0}" +
  "@media(max-width:700px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}";
function block(id, html) {
  var h = document.createElement("div");
  h.id = id;
  h.style.cssText = "display:block;width:100%;grid-column:1/-1";
  h.attachShadow({ mode: "open" }).innerHTML = "<style>" + PCSS + "</style>" + html;
  return h;
}
function product(slug) {
  font();
  load().then(function (d) {
    var me = d.items.filter(function (i) { return i[1] === slug; })[0];
    if (!me) return;
    var css = document.createElement("style");
    css.textContent = "html.es-dt-product #comp-mjg51sco,html.es-dt-product [data-es-promo],html.es-dt-product reviewly-reviews{display:none!important}";
    document.head.appendChild(css);
    var same = d.items.filter(function (i) { return i[2] === me[2] && i[1] !== slug; });
    var at = d.items.indexOf(me) % Math.max(1, same.length - 3);
    var rel = same.slice(at, at + 4), c = d.cats[me[2]];
    var facts = block("es-dt-facts", '<ul class="facts"><li>Instant download after checkout</li><li>Canva editable with a free account</li><li>Change the wording, colors and photos</li><li>Digital file, nothing is shipped</li></ul>');
    var more = block("es-dt-rel", '<section class="rel" aria-labelledby="rel-h"><h2 id="rel-h">More designs like this</h2><ul class="grid">' + rel.map(card).join("") + '</ul><a class="all" href="/category/' + esc(c.slug) + '">See all designs in ' + esc(c.name) + "</a></section>");
    var timer = 0;
    function tick() {
      timer = 0;
      var de = document.documentElement;
      if (location.pathname.replace(/\/+$/, "").toLowerCase() !== P) { facts.remove(); more.remove(); de.classList.remove("es-dt-product"); return; }
      if (!de.classList.contains("es-dt-product")) de.classList.add("es-dt-product");
      [].forEach.call(document.querySelectorAll("#PAGES_CONTAINER section:not([data-es-promo])"), function (s) {
        if (/Want to Boost Sales/.test(s.textContent) && !s.querySelector('[data-hook="product-page"]')) s.setAttribute("data-es-promo", "1");
      });
      var desc = document.querySelector('[data-hook="description-wrapper"]') || document.querySelector('[data-hook="description"]');
      var price = document.querySelector('[data-hook="product-prices-wrapper"]') || document.querySelector('[data-hook="product-title"]');
      if (!desc || !price) return;
      var right = price.closest("section") || price.parentNode;
      if (!facts.isConnected) right.appendChild(facts);
      if (!more.isConnected) {
        var box = desc.closest('section[id^="comp-"]') || document.querySelector("#PAGES_CONTAINER");
        if (box) box.appendChild(more);
      }
    }
    new MutationObserver(function () { if (!timer) timer = setTimeout(tick, 100); }).observe(document.documentElement, { childList: true, subtree: true });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tick); else tick();
  }).catch(function () { /* the native product page is complete without this */ });
}

var m = PRODUCT.exec(P);
if (m) product(m[1]);
else if (P.indexOf("/category/") === 0) shop();
})();
