/* Ecom Swift LLC: browser extensions hub (/extensions) and detail pages (/extensions/<slug>).
   Data: home/ext/catalog.json. Draws into a shadow root inside the Wix page, like themes.js. */
(function () {
  "use strict";
  if (window.__esExt) return;
  window.__esExt = 1;
  var BASE = window.__ES_EXT_BASE || "https://ecomswiftllc.github.io/legal/";
  var DATA = BASE + "home/ext/", VER = "2", SITE = "https://www.ecomswiftllc.com";
  var CATS = ["Privacy and focus", "AI assistants", "Productivity", "Shopify and ecommerce", "SEO and marketing", "Developer and design tools"];
  var DOCS = {
    "ad-blocker-extension": ["ad-blocker", "adblocker"], "video-ad-blocker-extension": ["", "video-adblocker"], "ai-content-blocker": ["", "blockai"],
    "ai-sidebar-extension": ["ai-sidebar-agent", "ai-sidebar-agent"], "youtube-summarizer-extension": ["youtube-summarizer", "youtube-summarizer"],
    "image-video-downloader": ["", "snag"], "screen-recorder-screenshot-extension": ["hd-capture", ""], "pdf-editor-extension": ["", "professional-pdf-editor"],
    "pomodoro-timer-website-blocker": ["workzen", "workzen"], "shopify-store-audit-extension": ["", "auditify"], "shopify-seo-checker-extension": ["", "shopify-ai-teacher"],
    "seo-checker-extension": ["seo-inspector", "seo-inspector"], "serp-snippet-preview": ["serp-preview", "serp-preview"], "schema-validator-extension": ["schema-validator", "schema-validator"],
    "open-graph-preview-extension": ["og-preview", "og-preview"], "broken-link-checker-extension": ["broken-links", "broken-links"], "redirect-checker-extension": ["redirect-checker", "redirect-checker"],
    "hreflang-checker-extension": ["hreflang-checker", "hreflang-checker"], "robots-txt-checker-extension": ["robots-inspector", "robots-inspector"], "sitemap-finder-extension": ["sitemap-viewer", "sitemap-viewer"],
    "heading-checker-extension": ["heading-outliner", "heading-outliner"], "image-alt-text-checker": ["image-alt-audit", "image-alt-audit"], "keyword-density-checker": ["keyword-density", "keyword-density"],
    "duplicate-title-canonical-checker": ["canonical-finder", "canonical-finder"], "internal-link-checker-extension": ["internal-link-analyzer", "internal-link-analyzer"], "meta-tag-generator-extension": ["meta-generator", "meta-generator"],
    "utm-builder-extension": ["utm-builder", "utm-builder"], "website-technology-detector": ["tech-detector", "tech-detector"], "core-web-vitals-extension": ["web-vitals", "web-vitals"],
    "full-page-screenshot-extension": ["full-page-screenshot", "full-page-screenshot"], "responsive-design-tester": ["responsive-tester", "responsive-tester"], "favicon-checker-extension": ["favicon-checker", "favicon-checker"],
    "security-headers-checker": ["http-headers-security", "http-headers-security"], "color-picker-eyedropper-extension": ["color-picker", "color-picker"], "css-selector-extension": ["css-inspector", "css-inspector"],
    "font-finder-extension": ["font-identifier", "font-identifier"], "json-formatter-extension": ["json-formatter", "json-formatter"], "jwt-decoder-extension": ["jwt-decoder", "jwt-decoder"],
    "base64-encoder-hash-generator": ["base64-hash", "base64-hash"], "url-encoder-decoder-extension": ["url-tools", "url-tools"], "regex-tester-extension": ["regex-tester", "regex-tester"],
    "cookie-editor-extension": ["cookie-editor", "cookie-editor"]
  };
  var PINS = ["ad-blocker-extension", "video-ad-blocker-extension", "ai-content-blocker", "ai-sidebar-extension", "image-video-downloader", "pdf-editor-extension", "shopify-seo-checker-extension", "seo-checker-extension"];
  var HUBFAQ = [
    ["Are these browser extensions free?", "Every extension is free to install. Many have an optional Pro upgrade for extra features, and the detail page shows what is free and what is Pro."],
    ["How do I install an extension?", "Open the extension, choose Add to Chrome or Get for Edge, and confirm in the official store. It then appears next to your address bar."],
    ["Why do some extensions show only one browser?", "We show a button only where the extension is listed today. Some are on Microsoft Edge only and some on Chrome only."],
    ["Who makes these extensions?", "Ecom Swift LLC builds and supports them. For help, email support@ecomswiftllc.com."]
  ];
  var CATTEXT = {
    "Privacy and focus": "Ad blocker, video ad blocker, AI content blocker and a website blocker with a Pomodoro timer, for calmer pages and longer stretches of focused work.",
    "AI assistants": "AI sidebar and YouTube summarizer extensions that read the page or video you are on and answer next to it.",
    "Productivity": "Image and video downloader, screen recorder, screenshot and PDF editor extensions for the small jobs that interrupt a working day.",
    "Shopify and ecommerce": "Store audit and SEO checker extensions for merchants who want to find what is holding a product page back.",
    "SEO and marketing": "SEO checker, SERP preview, schema, redirect, hreflang, sitemap and link extensions that show what search engines see on any page.",
    "Developer and design tools": "Color picker, font finder, CSS inspector, JSON formatter, regex tester and more, one click away while you build."
  };
  var LIST = null, BY = {}, host = null, R = null, drawn = "";
  var state = { q: "", cat: "All", br: "all", pin: 0 };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; }); }
  function path() { return (window.__ES_EXT_PATH || location.pathname).replace(/\/+$/, ""); }
  function route() { var m = /^\/extensions(?:\/([a-z0-9-]+))?$/.exec(path()); return m ? (m[1] || "") : null; }
  function img(dir, s) { return DATA + dir + "/" + s + ".webp?v=" + VER; }
  function icon(x, n) { return '<img class="ic" src="' + img("icon", x.slug) + '" width="' + n + '" height="' + n + '" alt="" loading="lazy">'; }
  function btn(x, store, small) {
    var chrome = store === "chrome", url = x.stores[store];
    if (!url) return "";
    var label = chrome ? "Add to Chrome" : "Get for Edge";
    return '<a class="store ' + store + (small ? " sm" : "") + '" href="' + esc(url) + '" target="_blank" rel="noopener" aria-label="' + label + ": " + esc(x.name) + ' (opens the store in a new tab)">' +
      '<img src="' + DATA + store + '.webp?v=' + VER + '" width="' + (small ? 18 : 24) + '" height="' + (small ? 18 : 24) + '" alt="">' +
      "<span>" + (small ? (chrome ? "Chrome" : "Edge") : label) + "</span></a>";
  }
  function buttons(x, small) { return '<div class="stores">' + btn(x, "chrome", small) + btn(x, "edge", small) + "</div>"; }
  function faqHtml(list) { return '<div class="faq">' + list.map(function (f) { return "<details><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("") + "</div>"; }
  function href(x) { return "/extensions/" + x.slug; }

  /* ---------- hub ---------- */
  function popup() {
    var x = BY[PINS[state.pin]];
    return '<div class="pop" role="region" aria-live="polite" aria-label="Selected extension" style="--at:' + state.pin + '">' +
      '<div class="pop-h">' + icon(x, 44) + '<div><b>' + esc(x.name) + '</b><a href="' + href(x) + '">See details</a></div></div>' +
      "<p>" + esc(x.lead) + "</p>" + buttons(x, true) + "</div>";
  }
  function hub() {
    var pins = PINS.map(function (s, i) {
      return '<button type="button" class="pin" data-pin="' + i + '" aria-pressed="' + (i === state.pin) + '" aria-label="' + esc(BY[s].name) + '">' + icon(BY[s], 28) + "</button>";
    }).join("");
    var chips = ["All"].concat(CATS).map(function (c) { return '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (c === state.cat) + '">' + esc(c) + "</button>"; }).join("");
    var seg = [["all", "All browsers"], ["chrome", "Chrome"], ["edge", "Edge"]].map(function (b) { return '<button type="button" data-br="' + b[0] + '" aria-pressed="' + (b[0] === state.br) + '">' + b[1] + "</button>"; }).join("");
    var groups = CATS.map(function (c) {
      var items = LIST.filter(function (x) { return x.category === c; });
      return '<section class="group" data-group="' + esc(c) + '"><div class="group-h"><h2>' + esc(c) + "</h2><p>" + esc(CATTEXT[c]) + '</p></div><ul class="grid">' + items.map(function (x) {
        return '<li class="card" data-slug="' + x.slug + '">' + icon(x, 56) + '<div class="card-t"><h3><a href="' + href(x) + '">' + esc(x.name) + "</a></h3><p>" + esc(x.h1) + "</p></div>" + buttons(x, true) + "</li>";
      }).join("") + "</ul></section>";
    }).join("");
    return '<main class="wrap"><header class="hero"><div class="hero-t"><h1>Browser extensions for Chrome and Edge</h1>' +
      "<p>" + LIST.length + " extensions from Ecom Swift LLC to block ads, audit Shopify stores, check SEO and speed up everyday web work.</p>" +
      '<a class="go" href="#all">Browse all extensions</a></div>' +
      '<div class="window"><div class="bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="url">ecomswiftllc.com/extensions</span></div>' +
      '<div class="tools" role="group" aria-label="Featured extensions">' + pins + "</div>" +
      '<div class="page"><span class="hint">Pick an icon in the toolbar</span>' + popup() + "</div></div></header>" +
      '<div id="all" class="filters"><label class="search"><span>Search extensions</span><input type="search" value="' + esc(state.q) + '" placeholder="Try SEO, screenshot or PDF" autocomplete="off"></label>' +
      '<div class="seg" role="group" aria-label="Filter by browser">' + seg + "</div></div>" +
      '<div class="chips" role="group" aria-label="Filter by category">' + chips + "</div>" +
      '<p class="count" role="status"></p>' + groups +
      '<div class="empty" hidden><p>No extension matches that search. Try a shorter word, or show all browsers.</p><button type="button" class="reset">Show all extensions</button></div>' +
      '<section class="qa"><h2>Questions about our browser extensions</h2>' + faqHtml(HUBFAQ) + "</section>" + legal() + "</main>";
  }
  /* Free online tools that sit next to an extension (owner order 12-17). Keyed by extension slug. */
  var TOOLS = "https://www.ecomswiftllc.com/online-tools/";
  var ONLINE = {
    "website-technology-detector": { h: "Free online detectors from Ecom Swift LLC", items: [
      ["website-cms-detector", "Website platform and CMS detector", "No install needed. Enter any address to see the platform behind it, from more than 50 platforms."],
      ["shopify-theme-detector", "Shopify theme detector", "Find out which theme a Shopify store uses and which version."],
      ["shopify-app-detector", "Shopify app detector", "See the apps, widgets and tracking tools a Shopify store loads."],
      ["wordpress-theme-detector", "WordPress theme detector", "Find the theme, version and parent theme behind any WordPress site."],
      ["wordpress-plugin-detector", "WordPress plugin detector", "List the plugins a WordPress site loads, with versions and update status."]
    ] }
  };
  function legal() { return '<p class="legal">Google Chrome is a trademark of Google LLC. Microsoft Edge is a trademark of Microsoft Corporation. These extensions are made by Ecom Swift LLC and are not endorsed by Google or Microsoft.</p>'; }
  function apply() {
    var q = state.q.trim().toLowerCase(), n = 0;
    [].forEach.call(R.querySelectorAll(".card"), function (el) {
      var x = BY[el.getAttribute("data-slug")];
      var ok = (state.cat === "All" || x.category === state.cat) && (state.br === "all" || !!x.stores[state.br]) &&
        (!q || (x.name + " " + x.h1 + " " + x.lead + " " + x.seoTitle + " " + x.category).toLowerCase().indexOf(q) > -1);
      el.hidden = !ok; if (ok) n++;
    });
    [].forEach.call(R.querySelectorAll(".group"), function (g) { g.hidden = !g.querySelector(".card:not([hidden])"); });
    R.querySelector(".count").textContent = n + (n === 1 ? " extension" : " extensions");
    R.querySelector(".empty").hidden = n > 0;
  }

  /* ---------- detail ---------- */
  function paras(p) { return p.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join(""); }
  function card(y) { return '<li class="card">' + icon(y, 48) + '<div class="card-t"><h3><a href="' + href(y) + '">' + esc(y.name) + "</a></h3><p>" + esc(y.h1) + "</p></div>" + buttons(y, true) + "</li>"; }
  function allFaq(x) { return x.faq.concat((x.more && x.more.faq) || []); }
  function detail(x) {
    var shots = x.shots.map(function (s, i) { return { u: DATA + "shot/" + x.slug + "-" + (i + 1) + ".webp?v=" + VER, w: s[0], h: s[1] }; });
    var gallery = shots.length ? '<div class="gallery"><img class="big" src="' + shots[0].u + '" width="' + shots[0].w + '" height="' + shots[0].h + '" alt="' + esc(x.name) + ' screenshot 1">' +
      (shots.length > 1 ? '<div class="thumbs" role="group" aria-label="Screenshots">' + shots.map(function (s, i) {
        return '<button type="button" data-shot="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="Show screenshot ' + (i + 1) + '"><img src="' + s.u + '" width="' + s.w + '" height="' + s.h + '" alt="" loading="lazy"></button>';
      }).join("") + "</div>" : "") + "</div>" : "";
    var where = x.stores.chrome && x.stores.edge ? "Chrome and Edge" : (x.stores.chrome ? "Chrome" : "Microsoft Edge");
    var hasPro = /\b(pro|premium)\b/i.test(JSON.stringify([x.groups, x.faq]));
    var price = hasPro ? "Free, paid upgrade optional" : "Free to install";
    var facts = '<dl class="facts"><div><dt>Works on</dt><dd>' + where + "</dd></div><div><dt>Price</dt><dd>" + price + "</dd></div><div><dt>Category</dt><dd>" + esc(x.category) + "</dd></div></dl>";
    var groups = x.groups.map(function (g) { return '<div class="feat' + (/\bpro\b|premium/i.test(g.h) && !/free/i.test(g.h) ? " pro" : "") + '"><h3>' + esc(g.h) + "</h3><ul>" + g.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></div>"; }).join("");
    var docs = DOCS[x.slug] || ["", ""], links = [];
    if (docs[0]) links.push('<a href="' + BASE + docs[0] + '-pro.html">Pro plans</a>');
    if (docs[1]) links.push('<a href="' + BASE + docs[1] + '-privacy.html">Privacy policy</a>');
    links.push('<a href="mailto:support@ecomswiftllc.com">Email support</a>');
    var same = LIST.filter(function (y) { return y.category === x.category && y !== x; });
    var i = LIST.filter(function (y) { return y.category === x.category; }).indexOf(x);
    var rel = same.slice(i % Math.max(same.length, 1)).concat(same).slice(0, Math.min(3, same.length));
    var m = x.more, nav = [], body = "";
    function sec(id, label, h, inner) { nav.push('<button type="button" data-jump="' + id + '">' + label + "</button>"); body += '<section id="' + id + '"><h2>' + esc(h) + "</h2>" + inner + "</section>"; }
    if (m) sec("overview", "Overview", m.about.h, '<div class="prose">' + paras(m.about.p) + "</div>");
    sec("features", "Features", x.name + " features", '<div class="feats">' + groups + "</div>");
    if (m) {
      sec("how", "How to use", m.steps.h, '<ol class="steps">' + m.steps.items.map(function (s) { return "<li><h3>" + esc(s.t) + "</h3><p>" + esc(s.d) + "</p></li>"; }).join("") + "</ol>");
      sec("uses", "Who it is for", m.uses.h, '<div class="uses">' + m.uses.items.map(function (s) { return "<div><h3>" + esc(s.t) + "</h3><p>" + esc(s.d) + "</p></div>"; }).join("") + "</div>");
      var on = ONLINE[x.slug];
      if (on) sec("tools", "Online tools", on.h, '<div class="uses">' + on.items.map(function (t) { return '<div><h3><a href="' + TOOLS + t[0] + '">' + esc(t[1]) + "</a></h3><p>" + esc(t[2]) + "</p></div>"; }).join("") + "</div>");
      sec("privacy", "Privacy", m.privacy.h, '<div class="prose">' + paras(m.privacy.p) + "</div>");
    }
    sec("faq", "FAQ", x.name + " questions", faqHtml(allFaq(x).map(function (f) { return [f.q, f.a]; })));
    return '<main class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><a href="/extensions">Extensions</a><span aria-current="page">' + esc(x.name) + "</span></nav>" +
      '<header class="top' + (shots.length ? "" : " solo") + '"><div class="top-t"><div class="id">' + icon(x, 64) + "<b>" + esc(x.name) + "</b></div><h1>" + esc(x.h1) + "</h1><p>" + esc(x.lead) + "</p>" + buttons(x) + facts +
      "</div>" + gallery + "</header>" +
      '<nav class="jump" aria-label="On this page">' + nav.join("") + "</nav>" +
      '<div class="layout"><article>' + body + "</article>" +
      '<aside aria-label="Install ' + esc(x.name) + '"><div class="install">' + icon(x, 48) + "<h2>Add " + esc(x.name) + "</h2><p>" + price + ". Listed for " + where + ".</p>" + buttons(x) + '<p class="docs">' + links.join("") + "</p></div></aside></div>" +
      (rel.length ? '<section class="rel"><h2>More ' + esc(x.category.toLowerCase().replace("shopify", "Shopify").replace(/\bseo\b/, "SEO").replace(/\bai\b/, "AI")) + ' extensions</h2><ul class="grid">' + rel.map(card).join("") + '</ul><p><a class="back" href="/extensions">See all ' + LIST.length + " extensions</a></p></section>" : "") + legal() + "</main>";
  }

  /* ---------- structured data and head ---------- */
  function meta(x) {
    var old = document.getElementById("es-ext-ld"); if (old) old.remove();
    var url = SITE + (x ? href(x) : "/extensions");
    var faq = x ? allFaq(x) : HUBFAQ.map(function (f) { return { q: f[0], a: f[1] }; });
    var graph = [
      { "@type": "BreadcrumbList", itemListElement: [{ n: "Home", u: SITE }, { n: "Extensions", u: SITE + "/extensions" }].concat(x ? [{ n: x.name, u: url }] : []).map(function (b, i) { return { "@type": "ListItem", position: i + 1, name: b.n, item: b.u }; }) },
      { "@type": "FAQPage", mainEntity: faq.map(function (f) { return { "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }; }) }
    ];
    if (x) graph.push({ "@type": "SoftwareApplication", name: x.name, description: x.metaDescription, applicationCategory: "BrowserApplication", operatingSystem: "Chrome, Microsoft Edge".split(", ").filter(function (b, i) { return i ? x.stores.edge : x.stores.chrome; }).join(", "), url: url, image: img("icon", x.slug), offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: "Ecom Swift LLC", url: SITE }, installUrl: Object.keys(x.stores).map(function (k) { return x.stores[k]; }) });
    else graph.push({ "@type": "ItemList", itemListElement: LIST.map(function (y, i) { return { "@type": "ListItem", position: i + 1, name: y.name, url: SITE + href(y) }; }) });
    var s = document.createElement("script"); s.type = "application/ld+json"; s.id = "es-ext-ld";
    s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
    document.head.appendChild(s);
    var title = x ? x.seoTitle : "Browser Extensions for Chrome & Edge: Ad Blocker, SEO Tools";
    var desc = x ? x.metaDescription : "Free browser extensions for Chrome and Edge: ad blocker, AI sidebar, PDF editor, screen recorder, Shopify audit and SEO tools.";
    if (document.title !== title) document.title = title;
    var d = document.querySelector('meta[name="description"]');
    if (!d) { d = document.createElement("meta"); d.name = "description"; document.head.appendChild(d); }
    if (d.content !== desc) d.content = desc;
  }

  var CSS = ':host{display:block;position:relative;z-index:1;width:100%;min-width:0;--bg:#FBFAF7;--paper:#FFF;--ink:#14120E;--ink2:#3A362D;--muted:#5E584B;--line:#E7E3D9;--line2:#D6D0C1;--gold:#B8923A;--gold-ink:#7A5A12;--gold-soft:#F5EDDA;--head:"Schibsted Grotesk","Segoe UI",system-ui,sans-serif;--body:"Hanken Grotesk","Segoe UI",system-ui,sans-serif;color-scheme:light}' +
    "*{box-sizing:border-box;margin:0;padding:0}[hidden]{display:none!important}" +
    ".wrap{max-width:1200px;margin:0 auto;padding:28px 24px 56px;font:400 16px/1.6 var(--body);color:var(--ink);background:var(--bg);text-align:left}" +
    "h1,h2,h3{font-family:var(--head);line-height:1.15;letter-spacing:-.015em;text-wrap:balance}h1{font-size:clamp(32px,4.4vw,52px);font-weight:700}h2{font-size:clamp(22px,2.4vw,30px);font-weight:650;margin-bottom:20px}h3{font-size:18px;font-weight:650}" +
    "a{color:inherit}a:focus-visible,button:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid #2C5BD8;outline-offset:2px}button{font:inherit;color:inherit;cursor:pointer;background:none;border:0}" +
    ".hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:56px;align-items:center}.hero-t p{font-size:18px;color:var(--muted);margin:18px 0 28px;max-width:46ch}" +
    ".go{display:inline-flex;align-items:center;min-height:48px;padding:0 24px;border-radius:999px;background:var(--ink);color:#fff;text-decoration:none;font-weight:600}" +
    ".window{background:var(--paper);border:1px solid var(--line2);border-radius:16px;box-shadow:0 30px 60px -36px rgba(20,18,14,.45)}" +
    ".bar{display:flex;align-items:center;gap:14px;padding:12px 16px;border-bottom:1px solid var(--line);background:#F4F2EC;border-radius:15px 15px 0 0}.dots{display:flex;gap:6px}.dots i{width:10px;height:10px;border-radius:50%;background:var(--line2)}.url{flex:1;background:#fff;border:1px solid var(--line);border-radius:999px;padding:3px 14px;font-size:13px;color:var(--muted)}" +
    ".tools{display:grid;grid-template-columns:repeat(8,1fr);justify-items:center;padding:8px 10px;border-bottom:1px solid var(--line)}.pin{width:44px;height:44px;border-radius:10px;display:grid;place-items:center}.pin:hover{background:#F4F2EC}.pin[aria-pressed=true]{background:var(--gold-soft);box-shadow:inset 0 0 0 2px var(--gold)}.pin .ic{width:28px;height:28px}" +
    ".page{position:relative;min-height:290px;padding:18px 16px}.hint{position:absolute;left:16px;right:16px;bottom:10px;text-align:center;font-size:13px;color:var(--muted)}" +
    ".pop{width:min(340px,100%);margin-left:calc((100% - min(340px,100%)) * var(--at) / 7);background:#fff;border:1px solid var(--line2);border-radius:14px;padding:16px;box-shadow:0 18px 36px -24px rgba(20,18,14,.5)}.pop-h{display:flex;gap:12px;align-items:center}.pop-h b{display:block;font:650 17px var(--head)}.pop-h a{color:var(--gold-ink);font-size:14px;font-weight:600;display:inline-block;padding:3px 0}.pop p{font-size:14px;color:var(--ink2);margin:10px 0 14px;min-height:68px}" +
    ".ic{display:block;flex:none;object-fit:contain}" +
    ".stores{display:flex;flex-wrap:wrap;gap:10px}.store{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 22px;border-radius:999px;border:1px solid var(--line2);background:#fff;text-decoration:none;font-weight:650;white-space:nowrap}.store:hover{border-color:var(--ink)}.store.sm{min-height:44px;padding:0 14px;gap:8px;font-size:14px}" +
    ".filters{display:flex;gap:16px;align-items:flex-end;flex-wrap:wrap;margin-top:44px;scroll-margin-top:110px}.search{flex:1;min-width:240px}.search span{display:block;font-weight:600;font-size:14px;margin-bottom:6px}.search input{width:100%;min-height:48px;border:1px solid #8C8574;border-radius:12px;padding:0 16px;font:400 16px var(--body);background:#fff;color:var(--ink)}" +
    ".seg{display:flex;border:1px solid var(--line2);border-radius:12px;background:#fff;padding:3px}.seg button{min-height:42px;padding:0 16px;border-radius:9px;font-weight:600;font-size:14px}.seg button[aria-pressed=true]{background:var(--ink);color:#fff}" +
    ".chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 6px}.chip{min-height:44px;padding:0 16px;border:1px solid var(--line2);border-radius:999px;background:#fff;font-size:14px;font-weight:600}.chip[aria-pressed=true]{background:var(--gold-soft);border-color:var(--gold);color:var(--gold-ink)}" +
    ".count{font-size:14px;color:var(--muted)}" +
    ".grid{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:12px}.card{position:relative;display:grid;grid-template-columns:48px 1fr;gap:12px 14px;align-content:start;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:16px}.card:hover{border-color:var(--line2);box-shadow:0 16px 30px -24px rgba(20,18,14,.5)}.card-t p{font-size:14px;color:var(--muted);line-height:1.5;margin-top:4px}.card h3 a{text-decoration:none}.card h3 a::after{content:\"\";position:absolute;inset:0;border-radius:16px}.card .stores{grid-column:1/-1;position:relative;z-index:1;align-self:end;justify-self:start}" +
    ".empty{margin:32px 0;padding:32px;border:1px dashed var(--line2);border-radius:16px}.reset,.back{display:inline-flex;align-items:center;min-height:44px;font-weight:600;color:var(--gold-ink);text-decoration:underline}" +
    "section{margin-top:44px}.group{margin-top:36px}.group-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 24px;margin-bottom:14px}.group-h h2{margin:0}.group-h p{flex:1;min-width:260px;font-size:14px;color:var(--muted);max-width:74ch}" +
    ".faq{border-top:1px solid var(--line)}.faq details{border-bottom:1px solid var(--line)}.faq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px;padding:18px 0;font:600 17px var(--head)}.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:\"+\";font:400 22px/1 var(--body);color:var(--gold-ink)}.faq details[open] summary::after{content:\"\\2212\"}.faq p{padding:0 0 18px;color:var(--ink2);max-width:70ch}" +
    ".legal{margin-top:48px;font-size:12px;color:var(--muted);max-width:80ch}" +
    ".crumbs{display:flex;flex-wrap:wrap;gap:8px;font-size:14px;color:var(--muted);margin-bottom:14px}.crumbs a{display:inline-block;padding:4px 0}.crumbs a::after{content:\"/\";margin-left:8px;display:inline-block;text-decoration:none;color:var(--line2)}.crumbs span{padding:4px 0}" +
    ".top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:44px;align-items:center}.top.solo{grid-template-columns:minmax(0,760px)}.id{display:flex;align-items:center;gap:14px}.id b{font:650 18px var(--head)}.top h1{font-size:clamp(28px,3.2vw,40px);margin-top:16px}.top-t>p{font-size:17px;color:var(--ink2);margin:12px 0 20px;max-width:52ch}" +
    ".facts{display:grid;grid-template-columns:repeat(3,minmax(0,auto));justify-content:start;gap:8px 32px;margin-top:22px;padding-top:16px;border-top:1px solid var(--line)}.facts dt{font-size:12px;color:var(--muted)}.facts dd{font-size:14px;font-weight:650;line-height:1.35}" +
    ".big{display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:14px;box-shadow:0 30px 60px -40px rgba(20,18,14,.55)}.thumbs{display:flex;gap:8px;margin-top:10px}.thumbs button{width:92px;border-radius:9px;overflow:hidden;border:2px solid transparent;line-height:0;min-height:44px}.thumbs button[aria-pressed=true]{border-color:var(--ink)}.thumbs img{width:100%;height:auto}" +
    ".jump{display:flex;gap:4px;overflow-x:auto;margin-top:32px;border-block:1px solid var(--line);scrollbar-width:none}.jump button{flex:none;min-height:46px;padding:0 14px;font-weight:600;font-size:14px;color:var(--ink2)}.jump button:first-child{padding-left:2px}.jump button:hover{color:var(--gold-ink)}" +
    ".layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:48px;align-items:start}.uses h3 a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--line2);text-underline-offset:4px}.uses h3 a:hover{text-decoration-color:currentColor}article section{margin-top:36px;scroll-margin-top:110px}article h2,.rel h2{font-size:clamp(21px,2vw,25px);margin-bottom:14px}.prose p{color:var(--ink2);max-width:72ch}.prose p+p{margin-top:12px}" +
    "aside{position:sticky;top:104px;margin-top:36px}.install{background:var(--paper);border:1px solid var(--line2);border-radius:16px;padding:22px;box-shadow:0 24px 40px -34px rgba(20,18,14,.5)}.install h2{font-size:19px;margin:12px 0 4px}.install>p{font-size:14px;color:var(--muted);margin-bottom:16px}.install .stores{flex-direction:column}.install .store{justify-content:center;min-height:48px}.install .store:first-child,.top .store:first-child{background:var(--ink);border-color:var(--ink);color:#fff}.install .docs{display:flex;flex-direction:column;margin:14px 0 0;padding-top:6px;border-top:1px solid var(--line)}.docs a{display:inline-flex;align-items:center;min-height:44px;font-weight:600;color:var(--gold-ink)}" +
    ".feats{columns:2 280px;column-gap:12px}.feat{break-inside:avoid;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:18px;margin-bottom:12px}.feat.pro{background:var(--gold-soft);border-color:#E5D7B2}.feat h3{font-size:16px}.feat ul{list-style:none;margin-top:8px}.feat li{position:relative;padding:5px 0 5px 18px;color:var(--ink2);font-size:14px;line-height:1.5}.feat li::before{content:\"\";position:absolute;left:1px;top:13px;width:6px;height:6px;border-radius:2px;background:var(--gold)}" +
    ".steps{list-style:none;counter-reset:s;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 28px}.steps li{counter-increment:s;position:relative;padding-left:46px}.steps li::before{content:counter(s);position:absolute;left:0;top:0;width:32px;height:32px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font:650 14px var(--head)}.steps h3,.uses h3{font-size:16px}.steps p,.uses p{font-size:14px;color:var(--ink2);margin-top:4px}" +
    ".uses{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px}.uses>div{border-top:2px solid var(--line);padding:12px 0 18px}" +
    ".faq summary{padding:14px 0;font-size:16px}.faq p{padding-bottom:14px}" +
    "@media(max-width:980px){.layout{grid-template-columns:minmax(0,1fr);gap:0}aside{position:static}}" +
    "@media(max-width:900px){.hero,.top{grid-template-columns:minmax(0,1fr);gap:28px}}" +
    "@media(max-width:600px){.wrap{padding:20px 16px 96px}.filters{margin-top:36px}.tools{grid-template-columns:repeat(4,1fr)}.pop{margin-left:0;width:100%}.grid,.steps,.uses{grid-template-columns:minmax(0,1fr)}.seg{width:100%}.seg button{flex:1;padding:0 6px}.top .stores{width:100%}.top .store,.install .store{width:100%;justify-content:center}.facts{grid-template-columns:repeat(2,minmax(0,1fr))}}" +
    "@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}";

  function bind() {
    R.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-pin],[data-cat],[data-br],[data-shot],[data-jump],.reset,.go") : null;
      if (!t) return;
      if (t.hasAttribute("data-jump")) { R.querySelector("#" + t.getAttribute("data-jump")).scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (t.className === "go") { e.preventDefault(); R.querySelector("#all").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      function press(sel) { [].forEach.call(R.querySelectorAll(sel), function (b) { b.setAttribute("aria-pressed", String(b === t)); }); }
      if (t.hasAttribute("data-pin")) { state.pin = +t.getAttribute("data-pin"); press("[data-pin]"); R.querySelector(".pop").outerHTML = popup(); }
      else if (t.hasAttribute("data-cat")) { state.cat = t.getAttribute("data-cat"); press("[data-cat]"); apply(); }
      else if (t.hasAttribute("data-br")) { state.br = t.getAttribute("data-br"); press("[data-br]"); apply(); }
      else if (t.hasAttribute("data-shot")) { var big = R.querySelector(".big"); big.src = t.querySelector("img").src; big.alt = big.alt.replace(/\d+$/, +t.getAttribute("data-shot") + 1); press("[data-shot]"); }
      else { state.q = ""; state.cat = "All"; state.br = "all"; draw(true); }
    });
    R.addEventListener("input", function (e) { if (e.target.type === "search") { state.q = e.target.value; apply(); } });
  }

  function draw(force) {
    var slug = route();
    if (slug === null) { if (host && host.isConnected) location.reload(); return; }
    var sp = document.querySelector("#SITE_PAGES") || document.querySelector("#PAGES_CONTAINER") || document.querySelector("main");
    if (!sp || !LIST) return;
    if (slug && !BY[slug]) return;
    if (!host) {
      host = document.createElement("div"); host.id = "es-ext-host";
      R = host.attachShadow({ mode: "open" }); bind();
    }
    if (force || drawn !== "/" + slug) {
      drawn = "/" + slug; state.pin = 0;
      R.innerHTML = "<style>" + CSS + "</style>" + (slug ? detail(BY[slug]) : hub());
      if (!slug) apply();
      meta(slug ? BY[slug] : null);
      if (!force) window.scrollTo(0, 0);
    }
    [].forEach.call(sp.children, function (c) {
      if (c === host || c.getAttribute("data-es-hidden")) return;
      c.setAttribute("data-es-hidden", "1"); c.setAttribute("aria-hidden", "true"); c.inert = true;
      c.style.cssText += ";position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;opacity:0!important;pointer-events:none!important";
    });
    if (!host.isConnected) sp.appendChild(host);
  }

  function assets() {
    if (!document.getElementById("es-ext-css")) { var s = document.createElement("style"); s.id = "es-ext-css"; s.textContent = "html,html body{background:#FBFAF7!important}#es-ext-host{grid-area:1/1/2/2;width:100%}"; document.head.appendChild(s); }
    if (!document.getElementById("es-ext-font")) { var l = document.createElement("link"); l.id = "es-ext-font"; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&family=Hanken+Grotesk:wght@400;500;600;700&display=swap"; document.head.appendChild(l); }
  }

  assets();
  fetch(DATA + "catalog.json?v=" + VER).then(function (r) { return r.json(); }).then(function (j) {
    LIST = j; j.forEach(function (x) { BY[x.slug] = x; });
    var tries = 0;
    (function tick() { draw(); if (++tries < 40) setTimeout(tick, 250); else setInterval(draw, 1500); })();
  }).catch(function () { var p = document.getElementById("es-pre"); if (p) p.remove(); });
})();
