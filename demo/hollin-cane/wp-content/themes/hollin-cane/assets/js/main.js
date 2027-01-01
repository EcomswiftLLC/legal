/* Hollin & Cane: menu, room tabs, materials, filters, saved pieces, estimator, set offer, finishes. */
(function () {
	'use strict';
	var D = window.hcData || {};
	var $ = function (s, c) { return (c || document).querySelector(s); };
	var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
	function press(group, current) {
		group.forEach(function (b) {
			var on = b === current;
			b.classList.toggle('on', on);
			b.setAttribute('aria-pressed', on ? 'true' : 'false');
		});
	}

	/* menu */
	var bar = $('#bar'), burger = $('.burger');
	if (bar && burger) {
		var setMenu = function (open) { bar.classList.toggle('open', open); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); };
		burger.addEventListener('click', function () { setMenu(!bar.classList.contains('open')); });
		document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && bar.classList.contains('open')) { setMenu(false); burger.focus(); } });
		document.addEventListener('click', function (e) { if (bar.classList.contains('open') && !bar.contains(e.target)) { setMenu(false); } });
	}

	/* rooms: the chosen picture opens and its pieces show underneath */
	var tabs = $$('.rooms button[data-room]');
	tabs.forEach(function (tab) {
		tab.addEventListener('click', function () {
			var n = tab.getAttribute('data-room');
			press(tabs, tab);
			tabs.forEach(function (t) { t.parentNode.classList.toggle('on', t === tab); });
			var rows = $$('.living .lg[data-room]');
			if (rows.some(function (el) { return el.getAttribute('data-room') === n; })) {
				rows.forEach(function (el) { el.hidden = el.getAttribute('data-room') !== n; });
			}
		});
	});

	/* materials */
	var samples = $$('.sw[data-mat]');
	samples.forEach(function (s) {
		s.addEventListener('click', function () {
			press(samples, s);
			$$('.mpanel[data-mat]').forEach(function (p) { p.hidden = p.getAttribute('data-mat') !== s.getAttribute('data-mat'); });
		});
	});

	/* filters and sorting */
	$$('[data-collection]').forEach(function (box) {
		var grid = $('[data-grid]', box);
		if (!grid) { return; }
		var cards = $$('.card', grid);
		var isShop = box.classList.contains('shop');
		var instant = !isShop || box.hasAttribute('data-instant');
		var chips = $$('.chip[data-cat]', box);
		var sort = $('[data-sort]', box);
		var filters = $$('[data-filter]', box);
		var cat = '';
		cards.forEach(function (c, i) { c.dataset.pos = i; });
		function apply() {
			var shown = 0;
			cards.forEach(function (c) {
				var ok = !cat || (' ' + c.getAttribute('data-cats') + ' ').indexOf(' ' + cat + ' ') > -1;
				filters.forEach(function (f) {
					if (f.value && (' ' + c.getAttribute('data-tags') + ' ').indexOf(' ' + f.value + ' ') < 0) { ok = false; }
				});
				/* pieces outside the featured set join in once a type is picked */
				if (!cat && c.hasAttribute('data-extra')) { ok = false; }
				var li = c.parentNode === grid ? c : c.parentNode;
				li.hidden = !ok;
				if (ok) { shown++; }
			});
			if (sort) {
				var by = sort.value;
				cards.slice().sort(function (a, b) {
					if (by === 'price' || by === 'price-up') { return a.dataset.price - b.dataset.price; }
					if (by === 'price-desc' || by === 'price-down') { return b.dataset.price - a.dataset.price; }
					if (by === 'rating') { return b.dataset.rating - a.dataset.rating; }
					if (by === 'name') { return a.dataset.name.localeCompare(b.dataset.name); }
					return a.dataset.pos - b.dataset.pos;
				}).forEach(function (c) { grid.appendChild(c); });
			}
			grid.classList.toggle('all', !cat && !(sort && sort.value));
			var found = $('[data-found]', box), none = $('[data-none]', box);
			if (found) { found.textContent = shown + ' ' + (shown === 1 ? found.dataset.one : found.dataset.many); }
			if (none) { none.hidden = shown > 0; }
		}
		if (instant) {
			chips.forEach(function (chip) {
				chip.addEventListener('click', function (e) {
					e.preventDefault();
					cat = chip.getAttribute('data-cat');
					chips.forEach(function (c) {
						c.classList.toggle('on', c === chip);
						if (c.tagName === 'BUTTON') { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); }
						else if (c === chip) { c.setAttribute('aria-current', 'true'); } else { c.removeAttribute('aria-current'); }
					});
					apply();
				});
			});
			filters.forEach(function (f) { f.addEventListener('change', apply); });
			/* "Newest" needs the server, everything else sorts here */
			if (sort) { sort.addEventListener('change', function () { if (sort.value === 'date') { sort.form.submit(); } else { apply(); } }); }
		} else {
			filters.concat(sort ? [sort] : []).forEach(function (f) { f.addEventListener('change', function () { f.form.submit(); }); });
		}
	});

	/* toast */
	var toast = $('.toast'), timer;
	function say(text, link, label) {
		if (!toast) { return; }
		toast.textContent = text;
		if (link) { var a = document.createElement('a'); a.href = link; a.textContent = label; toast.appendChild(a); }
		toast.classList.add('show');
		clearTimeout(timer);
		timer = setTimeout(function () { toast.classList.remove('show'); }, 4500);
	}
	if (window.jQuery) {
		window.jQuery(document.body).on('added_to_cart', function () { say(D.added, D.cart, D.view); });
	}

	/* saved pieces, kept in this browser only */
	function read() { try { return JSON.parse(localStorage.getItem('hc_saved')) || []; } catch (e) { return []; } }
	function write(list) { try { localStorage.setItem('hc_saved', JSON.stringify(list)); } catch (e) {} }
	function markSaved() {
		var ids = read().map(function (x) { return String(x.id); });
		$$('.fav[data-id]').forEach(function (b) { b.setAttribute('aria-pressed', ids.indexOf(b.dataset.id) > -1 ? 'true' : 'false'); });
	}
	document.addEventListener('click', function (e) {
		var b = e.target.closest ? e.target.closest('.fav[data-id]') : null;
		if (!b) { return; }
		var list = read(), has = list.some(function (x) { return String(x.id) === b.dataset.id; });
		list = has ? list.filter(function (x) { return String(x.id) !== b.dataset.id; }) : list.concat([{ id: b.dataset.id, name: b.dataset.name, url: b.dataset.url, img: b.dataset.img, price: b.dataset.price }]);
		write(list);
		markSaved();
		say(has ? D.removed : D.saved);
	});
	var savedBox = $('[data-saved]');
	function drawSaved() {
		var list = read();
		savedBox.textContent = '';
		if (!list.length) { var p = document.createElement('p'); p.textContent = D.empty; p.style.gridColumn = '1/-1'; savedBox.appendChild(p); return; }
		list.forEach(function (x) {
			var card = document.createElement('article'); card.className = 'card';
			var ph = document.createElement('div'); ph.className = 'cph';
			var img = document.createElement('img'); img.className = 'ph'; img.src = x.img; img.alt = '';
			ph.appendChild(img);
			var cb = document.createElement('div'); cb.className = 'cb';
			var h = document.createElement('h3'); var a = document.createElement('a'); a.href = x.url; a.textContent = x.name; h.appendChild(a);
			var pr = document.createElement('div'); pr.className = 'pr'; var s = document.createElement('strong'); s.textContent = x.price; pr.appendChild(s);
			var rm = document.createElement('button'); rm.type = 'button'; rm.className = 'add'; rm.textContent = D.remove;
			rm.setAttribute('aria-label', D.remove + ' ' + x.name);
			rm.addEventListener('click', function () { write(read().filter(function (y) { return y.id !== x.id; })); drawSaved(); });
			cb.appendChild(h); cb.appendChild(pr); cb.appendChild(rm);
			card.appendChild(ph); card.appendChild(cb); savedBox.appendChild(card);
		});
	}
	if (savedBox) { drawSaved(); }
	markSaved();

	/* estimator */
	var calc = $('[data-calc]');
	if (calc) {
		var area = $('input[type=range]', calc), out = $('output', calc), result = $('[data-estimate]', calc);
		var money = function (v) { return calc.dataset.symbol + (Math.round(v / 1000) * 1000).toLocaleString('en-US'); };
		var picked = function (name) { return $('[data-pick=' + name + ']', calc); };
		var words = function (name) { var s = picked(name); return s.options[s.selectedIndex].text; };
		var update = function () {
			var m = Number(area.value), f = Number(picked('type').value) * Number(picked('package').value);
			out.textContent = m.toLocaleString('en-US') + ' m²';
			area.setAttribute('aria-valuetext', out.textContent);
			result.textContent = money(m * calc.dataset.low * f) + ' to ' + money(m * calc.dataset.high * f);
		};
		$$('[data-pick]', calc).forEach(function (s) { s.addEventListener('change', update); });
		area.addEventListener('input', update);
		var opener = $('[data-open]', calc);
		var dlg = opener && document.getElementById(opener.dataset.open);
		if (dlg) {
			opener.addEventListener('click', function () {
				var field = $('[data-estimate-field]', dlg);
				if (field) { field.value = words('type') + ', ' + area.value + ' m², ' + words('package') + ': ' + result.textContent; }
				if (dlg.showModal) { dlg.showModal(); } else { dlg.setAttribute('open', ''); }
			});
			$('[data-close]', dlg).addEventListener('click', function () { dlg.close ? dlg.close() : dlg.removeAttribute('open'); });
		}
		if (/[?&]hc_sent=/.test(location.search) && dlg && dlg.showModal) { dlg.showModal(); }
	}

	/* set offer totals */
	$$('[data-bundle]').forEach(function (form) {
		var boxes = $$('input[type=checkbox]', form), btn = $('button[type=submit]', form);
		var was = $('[data-was]', form), now = $('[data-now]', form), save = $('[data-save]', form);
		var saveWords = save.textContent.replace(/[^\s]*\d.*$/, '');
		var money = function (v) { var s = v.toFixed(2).replace(/\.00$/, ''); return form.dataset.symbol + Number(s).toLocaleString('en-US', { minimumFractionDigits: s.indexOf('.') > -1 ? 2 : 0 }); };
		function update() {
			var total = 0, count = 0;
			boxes.forEach(function (b) { if (b.checked) { total += Number(b.dataset.price); count++; } });
			var full = count === boxes.length;
			var price = full ? total * (100 - Number(form.dataset.pct)) / 100 : total;
			was.hidden = !full; save.hidden = !full;
			was.textContent = form.dataset.symbol + total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); now.textContent = money(price); save.textContent = saveWords + money(total - price);
			btn.textContent = full ? btn.dataset.full : btn.dataset.part;
			btn.disabled = !count;
		}
		boxes.forEach(function (b) { b.addEventListener('change', update); });
		update();
	});

	/* finishes as colored buttons; the real select stays in the form */
	$$('form.variations_form').forEach(function (form) {
		var colors = (($('[data-swatches]', form) || {}).dataset || {}).swatches;
		var select = $('select', form);
		if (!colors || !select) { return; }
		colors = colors.split(',');
		var wrap = document.createElement('div'); wrap.className = 'swbtns'; wrap.setAttribute('role', 'group');
		var lab = form.querySelector('label[for="' + select.id + '"]'); wrap.setAttribute('aria-label', lab ? lab.textContent : '');
		var buttons = $$('option', select).filter(function (o) { return o.value; }).map(function (o, i) {
			var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
			var dot = document.createElement('i'); dot.style.background = (colors[i] || '').trim();
			b.appendChild(dot); b.appendChild(document.createTextNode(o.textContent));
			b.addEventListener('click', function () {
				select.value = o.value;
				if (window.jQuery) { window.jQuery(select).trigger('change'); } else { select.dispatchEvent(new Event('change', { bubbles: true })); }
				buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
			});
			wrap.appendChild(b);
			return b;
		});
		select.parentNode.insertBefore(wrap, select);
		select.tabIndex = -1; select.setAttribute('aria-hidden', 'true');
		var current = $$('option', select).filter(function (o) { return o.value; }).findIndex(function (o) { return o.value === select.value; });
		if (buttons[current]) { buttons[current].setAttribute('aria-pressed', 'true'); }
	});
})();
