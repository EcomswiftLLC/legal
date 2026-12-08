/* Static live demo: keeps browsing working and switches off everything that would order, send or store data. */
(function () {
  "use strict";
  var C = window.ES_DEMO;
  if (!C) return;
  /* ?preview=1 is the link for marketplace listings: nothing on the page sells the theme elsewhere */
  var PREVIEW = /[?&]preview=1\b/.test(location.search);
  try {
    if (PREVIEW) sessionStorage.setItem("es-preview", "1");
    PREVIEW = sessionStorage.getItem("es-preview") === "1";
  } catch (x) {}
  if (PREVIEW) {
    var hide = document.createElement("style");
    hide.textContent = ".esd-bar nav,a.esd-pill{display:none!important}";
    document.head.appendChild(hide);
  }
  var BLOCK = /\/wp-json\b|[?&]rest_route=|admin-ajax\.php|[?&]wc-ajax=|wp-comments-post|wp-login|xmlrpc/i;

  /* network: nothing leaves the page except reading the demo's own files */
  var realFetch = window.fetch;
  function fake(url, method) {
    var cart = /wc\/store\/v1\/cart(?![\w-])/.test(url) && method === "GET";
    var body = cart && C.cart ? JSON.stringify(C.cart) : "{}";
    return Promise.resolve(new Response(body, { status: cart ? 200 : 403, headers: { "Content-Type": "application/json" } }));
  }
  if (realFetch) {
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : (input && input.url) || String(input);
      var method = ((init && init.method) || (input && input.method) || "GET").toUpperCase();
      if (BLOCK.test(url) || method !== "GET") return fake(url, method);
      return realFetch.apply(this, arguments);
    };
  }
  var open = XMLHttpRequest.prototype.open, send = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (m, u) {
    this.__off = BLOCK.test(String(u)) || String(m).toUpperCase() !== "GET";
    return open.apply(this, arguments);
  };
  XMLHttpRequest.prototype.send = function () {
    if (!this.__off) return send.apply(this, arguments);
    var x = this;
    setTimeout(function () { x.dispatchEvent(new Event("error")); x.dispatchEvent(new Event("loadend")); }, 0);
  };
  navigator.sendBeacon = function () { return true; };

  /* one notice for every switched-off action */
  var dlg, lastFocus;
  var TEXT = {
    cart: ["Nothing was added to a cart", "This is a live demo, so ordering is switched off. You can open a sample cart to see how it looks."],
    form: ["Nothing was sent", "This is a live demo, so forms are switched off. No details are collected or sent."],
    search: ["Search is switched off", "This is a live demo, so search does not run. Use the menu to browse the sample store."],
    filter: ["Sorting and filters are switched off", "This is a live demo with fixed pages. In your store they work with your own products."],
    account: ["Accounts are switched off", "This is a live demo, so signing in and registering are not available."],
    checkout: ["Checkout is a sample", "This is a live demo. No order can be placed and no payment is taken."]
  };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function link(cls, href, text) { var a = el("a", cls, text); a.href = href; return a; }
  function notice(kind) {
    var t = TEXT[kind] || TEXT.form;
    if (dlg) dlg.remove();
    lastFocus = document.activeElement;
    dlg = el("dialog", "esd-dlg");
    dlg.setAttribute("aria-labelledby", "esd-h");
    var h = el("h2", "", t[0]); h.id = "esd-h";
    var row = el("div", "esd-row");
    if (!PREVIEW) row.appendChild(link("esd-buy", C.buy, "Buy " + C.name + ", $" + C.price));
    if (kind === "cart" && !/\/cart\/$/.test(location.pathname)) row.appendChild(link("esd-alt", C.base + "/cart/", "See a sample cart"));
    var close = el("button", "esd-close", "Keep browsing"); close.type = "button";
    close.addEventListener("click", function () { dlg.close(); });
    row.appendChild(close);
    dlg.appendChild(h); dlg.appendChild(el("p", "", t[1])); dlg.appendChild(row);
    var mine = dlg;
    mine.addEventListener("close", function () { mine.remove(); if (lastFocus && lastFocus.focus) lastFocus.focus(); });
    document.body.appendChild(dlg);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    close.focus();
  }
  function stop(e) { e.preventDefault(); e.stopImmediatePropagation(); }

  var ADD = C.add;
  window.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t || t.closest(".esd-dlg,.esd-bar,.esd-pill")) return;
    var add = t.closest(ADD);
    /* "Select options" is only a way to the product page */
    if (add && !add.matches("a.product_type_variable, a.product_type_grouped")) { stop(e); notice("cart"); return; }
    if (C.sample && t.closest("main button, main input[type=submit], .wc-block-cart__submit-button, .checkout-button")) {
      stop(e); notice("checkout"); return;
    }
    var a = t.closest("a[href]");
    if (!a) return;
    var u;
    try { u = new URL(a.getAttribute("href"), location.href); } catch (x) { return; }
    if (u.origin !== location.origin) return;
    if (/[?&](add-to-cart|remove_item|undo_item)=/.test(u.search)) { stop(e); notice("cart"); }
    else if (/wp-login|customer-logout|lost-password/.test(u.href)) { stop(e); notice("account"); }
    else if (/[?&]s=/.test(u.search)) { stop(e); notice("search"); }
    else if (/[?&](orderby|min_price|max_price|filter_[\w-]+|rating_filter|query-\d+-page)=/.test(u.search)) { stop(e); notice("filter"); }
    else if (C.sample && /\/(checkout)\/?$/.test(u.pathname) && /\/checkout\/$/.test(location.pathname)) { stop(e); }
  }, true);

  window.addEventListener("submit", function (e) {
    var f = e.target;
    if (f.closest && f.closest(".esd-dlg")) return;
    stop(e);
    var kind = "form";
    if (f.matches(".cart, form[action*='add-to-cart']") || f.querySelector("[name=add-to-cart]")) kind = "cart";
    else if (f.getAttribute("role") === "search" || f.querySelector("input[type=search], input[name=s]")) kind = "search";
    else if (f.matches(".woocommerce-ordering") || f.querySelector("[name=orderby]")) kind = "filter";
    else if (f.querySelector("input[type=password]")) kind = "account";
    notice(kind);
  }, true);
  /* sort menus submit from script, which skips the submit event */
  window.addEventListener("change", function (e) {
    if (e.target.matches && e.target.matches("select.orderby, select[name=orderby], .wc-block-sort-select__select")) { stop(e); notice("filter"); }
  }, true);
  HTMLFormElement.prototype.submit = function () { notice("form"); };

  document.addEventListener("DOMContentLoaded", function () {
    if (PREVIEW) {
      var nav = document.querySelector(".esd-bar nav");
      if (nav) nav.remove();
      return;
    }
    var pill = link("esd-pill", C.buy, "Buy theme, $" + C.price);
    pill.setAttribute("aria-label", "Buy " + C.name + " theme, $" + C.price);
    document.body.appendChild(pill);
    var bar = document.querySelector(".esd-bar");
    function sync() { pill.classList.toggle("on", !!bar && bar.getBoundingClientRect().bottom < 0); }
    window.addEventListener("scroll", sync, { passive: true });
    sync();
  });
})();
