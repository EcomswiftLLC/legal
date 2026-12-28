/* Blog post design: reading typography, contents list, product card, and the software download layout for
   /post/download-* pages. Loaded by glass-nav.js; acts on /post/ pages and on blog category pages. */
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
  // Software download pages: the header panel is built from the post's own icon, button and details table.
  var DL = /^\/post\/download-/, O = 'html.es-dl-on ', OB = O + B + ' ';
  var dlCss = [
    O + '[data-hook="post-hero-image"],' + O + '.es-dl-meta{display:none!important}',
    OB + '#viewer-dlicon,' + OB + '#viewer-dllead,' + OB + '#viewer-dlbtn,' + OB + '#viewer-dlnote,' + OB + '#viewer-dlshot1,' + OB + '#viewer-dlshot2,' + OB + '#viewer-dlshot3{display:none!important}',
    OB + '.es-dl-gone{display:none!important}',
    '.es-dl,.es-dl *{box-sizing:border-box}',
    '.es-dl{width:100%;max-width:740px;margin:22px auto 8px;font-family:' + font + ';color:#14193A}',
    '.es-dl-panel{border:1px solid #DDE0F2;border-radius:22px;background:#fff;overflow:hidden}',
    '.es-dl-top{display:grid;grid-template-columns:112px minmax(0,1fr);gap:6px 24px;padding:28px 28px 24px;align-items:start}',
    '.es-dl-icon{grid-row:span 2;width:112px;height:112px;border-radius:24px;display:block}',
    '.es-dl-name{margin:0;font-size:23px;line-height:1.3;font-weight:800;letter-spacing:-.015em}',
    '.es-dl-pub{margin:4px 0 0;font-size:15px;color:#3345C9;font-weight:600}',
    '.es-dl-lead{margin:10px 0 0;font-size:16.5px;line-height:1.6;color:#454C72;grid-column:2}',
    '.es-dl-act{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin-top:18px}',
    'html body .es-dl-btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:58px;padding:0 30px;border-radius:14px;background:#3345C9;color:#fff!important;font-family:' + font + ';font-size:18px;font-weight:700;text-decoration:none!important;transition:background .15s}',
    'html body .es-dl-btn:hover{background:#26359F}',
    '.es-dl-btn:focus-visible,.es-dl-thumb:focus-visible{outline:3px solid #8FA0FF;outline-offset:3px}',
    '.es-dl-btn svg{width:22px;height:22px;flex:none}',
    '.es-dl-note{font-size:14.5px;line-height:1.5;color:#545B7F;margin:0;flex:1 1 200px}',
    '.es-dl-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:0;border-top:1px solid #E6E8F5;background:#F8F9FE}',
    '.es-dl-facts div{padding:14px 18px;border-left:1px solid #E6E8F5}', '.es-dl-facts div:first-child{border-left:0}',
    '.es-dl-facts dt{font-size:13px;color:#545B7F;margin:0 0 3px}', '.es-dl-facts dd{margin:0;font-size:15.5px;font-weight:700;line-height:1.35}',
    '.es-dl-main{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;margin:22px 0 0;border-radius:18px;border:1px solid #E6E8F5;background:#F3F4FC}',
    '.es-dl-thumbs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 0}',
    '.es-dl-thumb{padding:0;border:2px solid #E6E8F5;border-radius:12px;background:#fff;cursor:pointer;overflow:hidden;line-height:0;min-height:44px}',
    '.es-dl-thumb img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}', '.es-dl-thumb[aria-pressed="true"]{border-color:#3345C9}',
    OB + '#viewer-dlfacts table{width:100%!important}',
    OB + '#viewer-dlfacts td{padding:11px 16px!important;border-color:#E6E8F5!important;vertical-align:middle}',
    OB + '#viewer-dlfacts td *{font-size:15.5px!important;line-height:1.45!important;margin:0!important}',
    OB + '#viewer-dlfacts tr td:first-child{background:#F8F9FE}',
    'html.es-dl-on body ' + B + ' #viewer-dlbtn2 a{display:inline-flex!important;align-items:center;justify-content:center;min-height:56px;padding:0 30px!important;font-size:17px!important}',
    '.es-dl-bar{display:none}',
    '@media(max-width:700px){.es-dl{margin-top:16px;padding:0 16px}.es-dl-top{grid-template-columns:76px minmax(0,1fr);gap:4px 16px;padding:20px 18px}.es-dl-icon{grid-row:auto;width:76px;height:76px;border-radius:18px}.es-dl-name{font-size:19px}.es-dl-lead{grid-column:1/-1;font-size:16px}.es-dl-act{margin-top:14px}html body .es-dl-btn{width:100%;padding:0 16px;font-size:17px}.es-dl-note{flex:1 1 100%;text-align:center}.es-dl-facts{grid-template-columns:repeat(2,minmax(0,1fr))}.es-dl-facts div:nth-child(3){border-left:0}.es-dl-facts div:nth-child(n+3){border-top:1px solid #E6E8F5}.es-dl-thumbs{gap:8px}' +
      '.es-dl-bar.es-on{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:99998;align-items:center;gap:10px;padding:10px 82px 10px 12px;padding-bottom:calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #DDE0F2}.es-dl-bar img{width:44px;height:44px;border-radius:11px;flex:none}html.es-dl-on #BACK_TO_TOP_BUTTON{margin-bottom:64px}html body .es-dl-bar .es-dl-btn{flex:1;width:auto;white-space:nowrap;gap:8px;min-height:46px;padding:0 10px;font-size:16px;border-radius:12px}}' +
    '@media(max-width:700px){' + OB + '#viewer-dlfacts td{padding:9px 6px!important}' + OB + '#viewer-dlfacts td *{font-size:14px!important;word-break:normal!important;overflow-wrap:normal!important}}',
    '@media(max-width:360px){.es-dl{padding:0 10px}.es-dl-top{padding:18px 14px}html body .es-dl-act .es-dl-btn{font-size:15px;gap:8px;padding:0 4px;white-space:nowrap}.es-dl-act .es-dl-btn svg{width:20px;height:20px}}'
  ].join('\n');
  function media(node) {
    var w = node && node.querySelector('wow-image'), img = node && node.querySelector('img');
    var id = w && w.id && /\.(png|jpe?g|webp)$/i.test(w.id) ? w.id : '';
    if (!id && img) { var m = /\/media\/([^\/?]+)/.exec(img.src || ''); if (m) id = m[1]; }
    return id;
  }
  function pic(id, how, w, h) { return 'https://static.wixstatic.com/media/' + id + '/v1/' + how + '/w_' + w + ',h_' + h + ',q_85,enc_auto/' + id; }
  function image(src, alt, cls, w, h) { var i = el('img', cls); i.src = src; i.alt = alt; i.width = w; i.height = h; return i; }
  function arrow() {
    var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false');
    p.setAttribute('d', 'M12 3v12m0 0-5-5m5 5 5-5M4 20h16'); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '2.2'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
    s.appendChild(p); return s;
  }
  function button(href, text, label) {
    var a = el('a', 'es-dl-btn'); a.href = href; a.target = '_blank'; a.rel = 'noopener';
    if (label) a.setAttribute('aria-label', label);
    a.appendChild(arrow()); a.appendChild(el('span', '', text)); return a;
  }
  var seen;
  function dlClear() {
    document.querySelectorAll('.es-dl,.es-dl-bar').forEach(function (n) { n.remove(); });
    document.documentElement.classList.remove('es-dl-on');
    if (seen) { seen.disconnect(); seen = null; }
  }
  // The author row and the empty gaps around the source blocks are hidden again after every redraw.
  function dlTidy(body) {
    var user = document.querySelector('[data-hook="post-page"] [data-hook="user-name"]'), title = document.querySelector('[data-hook="post-title"]');
    if (user && title) { var n = user; while (n.parentElement && !n.parentElement.contains(title)) n = n.parentElement; if (!n.classList.contains('es-dl-meta')) n.classList.add('es-dl-meta'); }
    var first = body.querySelector('#viewer-dlicon'); if (!first) return;
    var holder = first; while (holder.parentElement && !holder.parentElement.querySelector('#viewer-dlfacts')) holder = holder.parentElement;
    var kids = holder.parentElement.children, on = false;
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i];
      if (k === holder) on = true;
      if (on && k.querySelector('h2')) break;
      if (on && !k.classList.contains('es-dl-gone')) k.classList.add('es-dl-gone');
    }
  }
  function download(body, path) {
    var link = body.querySelector('#viewer-dlbtn a'), facts = body.querySelector('#viewer-dlfacts table');
    var icon = media(body.querySelector('#viewer-dlicon')), lead = body.querySelector('#viewer-dllead');
    if (!link || !facts || !icon || !lead) return;
    var have = document.querySelector('.es-dl');
    if (have && have.dataset.p === path) { dlTidy(body); return; }
    var shots = [1, 2, 3].map(function (n) { return media(body.querySelector('#viewer-dlshot' + n)); }).filter(Boolean);
    var f = {};
    facts.querySelectorAll('tr').forEach(function (tr) { var c = tr.querySelectorAll('td'); if (c.length > 1) f[c[0].textContent.trim()] = c[1].textContent.trim(); });
    var name = f['App name'] || document.title, href = link.href;
    dlClear();
    var box = el('section', 'es-dl'); box.dataset.p = path; box.setAttribute('aria-label', 'Download ' + name);
    var panel = el('div', 'es-dl-panel'), top = el('div', 'es-dl-top'), id = el('div'), act = el('div', 'es-dl-act');
    top.appendChild(image(pic(icon, 'fill', 224, 224), name + ' icon', 'es-dl-icon', 112, 112));
    id.appendChild(el('p', 'es-dl-name', name)); id.appendChild(el('p', 'es-dl-pub', f.Publisher || 'Ecom Swift LLC'));
    top.appendChild(id); top.appendChild(el('p', 'es-dl-lead', lead.textContent.trim()));
    var main = button(href, 'Download from Microsoft Store');
    act.appendChild(main); act.appendChild(el('p', 'es-dl-note', 'Free download with optional in-app purchases. Opens Microsoft Store.'));
    top.appendChild(act); panel.appendChild(top);
    var dl = el('dl', 'es-dl-facts');
    [['Version', f.Version], ['Size', (f['Download size'] || '').replace('About ', '')], ['Updated', f['Last updated']], ['System', /Windows 10/.test(f['Works on'] || '') ? 'Windows 10 and 11' : f['Works on']]].forEach(function (x) {
      if (!x[1]) return; var d = el('div'); d.appendChild(el('dt', '', x[0])); d.appendChild(el('dd', '', x[1])); dl.appendChild(d);
    });
    panel.appendChild(dl); box.appendChild(panel);
    if (shots.length) {
      var big = image(pic(shots[0], 'fill', 1480, 833), name + ' screenshot 1', 'es-dl-main', 740, 416);
      box.appendChild(big);
      if (shots.length > 1) {
        var row = el('div', 'es-dl-thumbs');
        shots.forEach(function (s, i) {
          var t = el('button', 'es-dl-thumb'); t.type = 'button'; t.setAttribute('aria-pressed', i ? 'false' : 'true'); t.setAttribute('aria-label', 'Show screenshot ' + (i + 1));
          t.appendChild(image(pic(s, 'fill', 460, 259), '', '', 230, 130));
          t.addEventListener('click', function () {
            big.src = pic(s, 'fill', 1480, 833); big.alt = name + ' screenshot ' + (i + 1);
            row.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === t ? 'true' : 'false'); });
          });
          row.appendChild(t);
        });
        box.appendChild(row);
      }
    }
    document.documentElement.classList.add('es-dl-on');
    body.parentNode.insertBefore(box, body);
    var bar = el('div', 'es-dl-bar');
    bar.appendChild(image(pic(icon, 'fill', 88, 88), '', '', 44, 44));
    bar.appendChild(button(href, 'Download free', 'Download ' + name + ' free from Microsoft Store'));
    document.body.appendChild(bar);
    if (window.IntersectionObserver) {
      seen = new IntersectionObserver(function (e) { bar.classList.toggle('es-on', !e[0].isIntersecting && e[0].boundingClientRect.top < 0); });
      seen.observe(main);
    }
    dlTidy(body);
  }
  // The Software Downloads category is drawn as a download list from downloads.json.
  var LIB = /^\/blog\/categories\/software-downloads/, libData;
  var libCss = [
    'html.es-lib-on .es-lib-hide{display:none!important}',
    '.es-lib,.es-lib *{box-sizing:border-box}',
    '.es-lib{width:100%;max-width:980px;margin:0 auto;padding:4px 0 40px;font-family:' + font + ';color:#14193A;text-align:left}',
    '.es-lib-note{margin:0 0 14px;font-size:15.5px;line-height:1.55;color:#545B7F}',
    '.es-lib-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}',
    '.es-lib-nav a{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid #DDE0F2;border-radius:999px;font-size:15px;font-weight:600;color:#14193A;text-decoration:none}',
    '.es-lib-nav a:hover{border-color:#3345C9;color:#3345C9}',
    '.es-lib h2{margin:36px 0 14px;font-size:23px;line-height:1.3;font-weight:800;letter-spacing:-.015em;color:#14193A;scroll-margin-top:110px}',
    '.es-lib ul.es-lib-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0;padding:0;list-style:none}',
    '.es-lib-item{display:flex;align-items:center;gap:14px;padding:14px;border:1px solid #E6E8F5;border-radius:16px;background:#fff}',
    '.es-lib-info{display:flex;align-items:center;gap:14px;flex:1;min-width:0;color:#14193A;text-decoration:none;border-radius:10px}',
    '.es-lib-info img{width:56px;height:56px;border-radius:13px;flex:none}',
    '.es-lib-info span{display:block;min-width:0}',
    '.es-lib-title{font-size:16.5px;line-height:1.35;font-weight:700}',
    '.es-lib-app{margin-top:2px;font-size:13.5px;line-height:1.4;color:#545B7F}',
    '.es-lib-info:hover .es-lib-title{color:#3345C9;text-decoration:underline;text-underline-offset:3px}',
    'html body .es-lib .es-dl-btn{flex:none;min-height:44px;padding:0 16px;gap:8px;font-size:15px;border-radius:11px}',
    '.es-lib .es-dl-btn svg{width:18px;height:18px}',
    '.es-lib a:focus-visible{outline:3px solid #8FA0FF;outline-offset:3px}',
    '@media(max-width:860px){.es-lib ul.es-lib-grid{grid-template-columns:minmax(0,1fr)}}',
    '@media(max-width:700px){.es-lib{padding:4px 14px 32px}.es-lib-item{gap:10px;padding:12px}.es-lib-info{gap:12px}.es-lib-info img{width:48px;height:48px;border-radius:11px}.es-lib-title{font-size:15.5px}}',
    '@media(max-width:400px){html body .es-lib .es-dl-btn{width:44px;padding:0;gap:0}.es-lib .es-dl-btn span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.es-lib .es-dl-btn svg{width:22px;height:22px}}'
  ].join('\n');
  function libClear() {
    document.querySelectorAll('.es-lib').forEach(function (n) { n.remove(); });
    document.documentElement.classList.remove('es-lib-on');
  }
  function libFeed() {
    var g = document.querySelector('[data-hook="post-list-pro-gallery-container"]');
    if (g) return g.parentElement;
    var i = document.querySelector('[data-hook="post-list-item"]');
    if (!i) return null;
    var n = i, root = document.querySelector('[data-hook="feed-page-root"]');
    while (n.parentElement && n.parentElement !== root && !n.parentElement.querySelector('[data-hook^="header-navigation"],h1')) n = n.parentElement;
    return n;
  }
  function libBuild(groups) {
    var box = el('div', 'es-lib'), nav = el('ul', 'es-lib-nav');
    box.appendChild(el('p', 'es-lib-note', 'Free downloads from Microsoft Store, with optional in-app purchases. Publisher: Ecom Swift LLC.'));
    box.appendChild(nav);
    groups.forEach(function (g) {
      var h = el('h2', '', g.name), ul = el('ul', 'es-lib-grid'), li = el('li'), j = el('a', '', g.name);
      h.id = 'es-lib-' + g.id; j.href = '#' + h.id;
      j.addEventListener('click', function (e) { e.preventDefault(); h.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); });
      li.appendChild(j); nav.appendChild(li);
      g.apps.forEach(function (a) {
        var item = el('li', 'es-lib-item'), info = el('a', 'es-lib-info'), text = el('span');
        info.href = '/post/' + a[0];
        info.appendChild(image(pic(a[4], 'fill', 128, 128), '', '', 56, 56)); info.lastChild.loading = 'lazy';
        text.appendChild(el('span', 'es-lib-title', a[2])); text.appendChild(el('span', 'es-lib-app', a[3]));
        info.appendChild(text); item.appendChild(info);
        item.appendChild(button('https://apps.microsoft.com/detail/' + a[1], 'Download', 'Download ' + a[3] + ' from Microsoft Store'));
        ul.appendChild(item);
      });
      box.appendChild(h); box.appendChild(ul);
    });
    return box;
  }
  function library() {
    if (!LIB.test(location.pathname)) { libClear(); return; }
    var feed = libFeed();
    if (!feed) return;
    if (!libData) {
      libData = fetch('https://ecomswiftllc.github.io/legal/home/downloads.json?v=1').then(function (r) { if (!r.ok) throw r.status; return r.json(); });
      libData.catch(function () {});
    }
    libData.then(function (groups) {
      var now = libFeed();
      if (!now || !LIB.test(location.pathname)) return;
      if (!now.classList.contains('es-lib-hide')) now.classList.add('es-lib-hide');
      if (!document.querySelector('.es-lib')) now.parentNode.insertBefore(libBuild(groups), now);
      document.documentElement.classList.add('es-lib-on');
    }, function () {});
  }
  // The blog header's service link sits at a fixed spot, so a long category name runs into it.
  function headerLink() {
    var link = document.getElementById('comp-msnaf5dz'), h = link && document.querySelector('h1');
    if (!h || !/^\/blog\/categories\//.test(location.pathname)) return;
    var range = document.createRange(); range.selectNodeContents(h);
    var t = range.getBoundingClientRect(), l = link.getBoundingClientRect(), moved = +link.dataset.x || 0, left = l.left - moved;
    var x = t.width && left < t.right + 24 && l.top < t.bottom && l.bottom > t.top ? Math.ceil(t.right + 24 - left) : 0;
    if (x !== moved) { link.dataset.x = x; link.style.transform = x ? 'translateX(' + x + 'px)' : ''; }
  }
  function style() { if (document.getElementById('es-blog-css')) return; var s = document.createElement('style'); s.id = 'es-blog-css'; s.textContent = css + '\n' + dlCss + '\n' + libCss; document.head.appendChild(s); }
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
    var url = /^\/post\//.test(location.pathname) && !DL.test(location.pathname) && meta && meta.content;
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
    if (!/^\/post\//.test(path) || !body) { old.forEach(function (n) { n.remove(); }); dlClear(); return; }
    if (DL.test(path)) { old.forEach(function (n) { n.remove(); }); download(body, path); return; }
    dlClear();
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
  function later() { if (wait) return; wait = setTimeout(function () { wait = 0; cover(); enhance(); library(); headerLink(); }, 120); }
  cover(); enhance(); library(); headerLink();
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('popstate', later);
})();
