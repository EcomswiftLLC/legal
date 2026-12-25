/* Blog post design: reading typography, contents list, product card. Loaded by glass-nav.js; acts on /post/ pages only. */
(function () {
  if (window.__esBlog) return; window.__esBlog = 1;
  var B = '[data-hook="post-description"]', P = 'html body ' + B + ' ';
  var font = "'Schibsted Grotesk','Helvetica Neue',Arial,system-ui,sans-serif";
  var css = [
    '[data-hook="post-page"] [data-hook="post-title"],[data-hook="post-page"] [data-hook="post-title"] *{font-family:' + font + '!important;color:#14193A!important;font-weight:800!important;letter-spacing:-.022em!important;line-height:1.14!important}',
    P + 'p,' + P + 'li,' + P + 'li span,' + P + 'p span{font-family:' + font + '!important;font-size:18px!important;line-height:1.75!important;color:#2B3154!important}',
    P + '[data-ricos-paragraph]{margin:0 0 20px!important}',
    P + '[data-hook="rcv-block-first"]~p:first-of-type,' + P + '.es-lead,' + P + '.es-lead span{font-size:20.5px!important;line-height:1.7!important;color:#1B2342!important}',
    P + 'h2,' + P + 'h2 span{font-family:' + font + '!important;font-size:27px!important;line-height:1.28!important;font-weight:800!important;color:#14193A!important;letter-spacing:-.015em!important}',
    P + 'h2{margin:52px 0 18px!important;padding-top:30px!important;border-top:1px solid #E6E8F5!important;scroll-margin-top:110px}',
    P + 'h3,' + P + 'h3 span{font-family:' + font + '!important;font-size:20px!important;line-height:1.4!important;font-weight:700!important;color:#14193A!important}',
    P + 'h3{margin:30px 0 10px!important;padding-left:14px!important;border-left:3px solid #4355E0!important;scroll-margin-top:110px}',
    P + 'ul,' + P + 'ol{margin:6px 0 24px!important;padding:18px 22px 6px!important;background:#F6F7FD!important;border:1px solid #E6E8F5!important;border-radius:16px!important}',
    P + 'li{margin-bottom:8px!important}', P + 'li [data-ricos-paragraph]{margin:0 0 4px!important}',
    P + 'li::marker{color:#4355E0;font-weight:700}',
    P + 'blockquote{margin:6px 0 24px!important;padding:16px 22px!important;background:#fff!important;border:1px solid #E6E8F5!important;border-left:3px solid #4355E0!important;border-radius:0 16px 16px 0!important}', P + 'blockquote,' + P + 'blockquote *{font-family:' + font + '!important;font-size:18px!important;line-height:1.7!important;color:#14193A!important}', P + 'blockquote [data-ricos-paragraph],' + P + 'blockquote p{margin:0!important}',
    P + 'a,' + P + 'a span{color:#3345C9!important;font-weight:600!important;text-decoration:underline!important;text-underline-offset:3px;text-decoration-thickness:1px!important}',
    P + 'a[data-hook^="button-viewer"],' + P + 'a[data-hook^="button-viewer"] span{color:#fff!important;text-decoration:none!important;font-weight:700!important}',
    '.es-toc{width:100%;box-sizing:border-box;margin:6px 0 28px;border:1px solid #E6E8F5;border-radius:16px;background:#fff;font-family:' + font + '}',
    '.es-toc summary{cursor:pointer;padding:15px 20px;font-weight:700;font-size:16px;color:#14193A;min-height:44px;box-sizing:border-box}',
    '.es-toc ol{margin:0;padding:0 20px 14px 40px;columns:2;column-gap:28px}', '.es-toc li{font-size:15px;line-height:1.45;margin:0 0 9px;break-inside:avoid;color:#4355E0}',
    '.es-toc a{color:#2B3154;text-decoration:none}', '.es-toc a:hover,.es-toc a:focus-visible{color:#3345C9;text-decoration:underline}',
    '.es-cta{margin:36px 0 8px;padding:26px 28px;border-radius:20px;background:#14193A;display:flex;gap:18px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-family:' + font + '}',
    '.es-cta strong{color:#fff;font-size:20px;line-height:1.35;flex:1 1 260px}',
    '.es-cta a{display:inline-flex;align-items:center;min-height:48px;padding:0 24px;border-radius:999px;background:#fff;color:#14193A!important;font-weight:700;font-size:16px;text-decoration:none}',
    '.es-cta a:focus-visible{outline:3px solid #8FA0FF;outline-offset:3px}',
    '.es-toc,.es-cta{max-width:740px!important;margin-left:auto!important;margin-right:auto!important}',
    '@media(max-width:700px){.es-toc,.es-cta{margin-left:18px!important;margin-right:18px!important;width:auto!important}}',
    '@media(max-width:700px){' + P + 'p,' + P + 'li,' + P + 'li span,' + P + 'p span{font-size:17px!important}' + P + 'h2,' + P + 'h2 span{font-size:23px!important}.es-toc ol{columns:1}.es-cta a{width:100%;justify-content:center;box-sizing:border-box}}'
  ].join('\n');
  function style() { if (document.getElementById('es-blog-css')) return; var s = document.createElement('style'); s.id = 'es-blog-css'; s.textContent = css; document.head.appendChild(s); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  // Where the article's product lives: the first link that leaves the blog.
  function product(body) {
    var links = body.querySelectorAll('a[href^="http"]');
    for (var i = 0; i < links.length; i++) if (!/\/(post|blog)\//.test(links[i].href)) return links[i];
    return null;
  }
  function label(href) {
    if (/play\.google\.com/.test(href)) return 'Get it on Google Play';
    if (/microsoftedge\.microsoft/.test(href)) return 'Add it to Edge';
    if (/chromewebstore|chrome\.google/.test(href)) return 'Add it to Chrome';
    if (/apps\.microsoft/.test(href)) return 'Get it from Microsoft';
    if (/wix\.com\/app-market/.test(href)) return 'View in the Wix App Market';
    if (/apps\.shopify/.test(href)) return 'View in the Shopify App Store';
    if (/online-tools|pdf-tools/.test(href)) return 'Open the tool';
    if (/fanvue\.com/.test(href)) return 'Create your free Fanvue account';
    return 'View details';
  }
  // The cover is drawn by CSS, so its space is reserved early and survives the page redrawing itself.
  function cover() {
    var old = document.getElementById('es-cover-css'), meta = document.querySelector('meta[property="og:image"]');
    var url = /^\/post\//.test(location.pathname) && meta && meta.content;
    if (!url) { if (old) old.remove(); return; }
    if (old && old.dataset.u === url) return;
    if (!old) { old = el('style'); old.id = 'es-cover-css'; document.head.appendChild(old); }
    old.dataset.u = url;
    var T = '[data-hook="post-page"]:not(:has([data-hook="post-hero-image"] img)) h1[data-hook="post-title"]';
    old.textContent = T + '::after{content:"";display:block;width:100%;margin:22px 0 6px;aspect-ratio:1200/630;border-radius:16px;background:#F3F4FC url("' + url.replace(/["\\\n]/g, '') + '") center/cover no-repeat}';
  }
  function enhance() {
    var old = document.querySelectorAll('.es-toc,.es-cta'), body = document.querySelector(B);
    var path = location.pathname;
    if (!/^\/post\//.test(path) || !body) { old.forEach(function (n) { n.remove(); }); return; }
    var heads = body.querySelectorAll('h2'), link = product(body);
    if (old.length && old[0].dataset.p === path) return;
    if (!heads.length) return;
    old.forEach(function (n) { n.remove(); });
    var d = el('details', 'es-toc'), ol = el('ol'); d.dataset.p = path; d.open = window.innerWidth > 700;
    d.appendChild(el('summary', '', 'In this article'));
    heads.forEach(function (h) {
      var li = el('li'), a = el('a', '', h.textContent.trim()); a.href = '#';
      a.addEventListener('click', function (e) { e.preventDefault(); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      li.appendChild(a); ol.appendChild(li);
    });
    d.appendChild(ol); body.parentNode.insertBefore(d, body);
    if (link) {
      var c = el('div', 'es-cta'), go = el('a', '', label(link.href)); c.dataset.p = path;
      var title = document.querySelector('[data-hook="post-title"]');
      var isFv = /fanvue\.com/.test(link.href);
      c.appendChild(el('strong', '', isFv ? 'Ready to start earning from AI content?' : ('Try it: ' + ((title && title.textContent) || document.title).split(':')[0].trim())));
      go.href = link.href; go.rel = 'noopener'; go.target = '_blank'; c.appendChild(go);
      body.parentNode.insertBefore(c, body.nextSibling);
    }
  }
  style();
  var wait;
  function later() { if (wait) return; wait = setTimeout(function () { wait = 0; cover(); enhance(); }, 120); }
  cover(); enhance();
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('popstate', later);
})();
