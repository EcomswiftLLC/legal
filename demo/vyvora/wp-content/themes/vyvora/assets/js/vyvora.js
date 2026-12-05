/**
 * VYVORA theme behaviour. No dependencies, no network requests except the
 * visitor's own store (WooCommerce wc-ajax and public Store API).
 */
( function () {
	'use strict';

	var data = window.vyvoraData || { i18n: {}, ajaxAdd: '' };
	var t = data.i18n || {};

	function ready( fn ) {
		if ( document.readyState !== 'loading' ) {
			fn();
		} else {
			document.addEventListener( 'DOMContentLoaded', fn );
		}
	}

	/* Sticky header shadow. */
	function headerShadow() {
		var header = document.querySelector( '.vy-header' );
		if ( ! header ) {
			return;
		}
		var update = function () {
			header.classList.toggle( 'is-stuck', window.scrollY > 8 );
		};
		update();
		window.addEventListener( 'scroll', update, { passive: true } );
	}

	/* Dismissible announcement bar, remembered in sessionStorage only. */
	function announcement() {
		var bar = document.querySelector( '.vy-announcement' );
		if ( ! bar ) {
			return;
		}
		var key = 'vyvora-announcement';
		try {
			if ( window.sessionStorage.getItem( key ) === '1' ) {
				bar.classList.add( 'is-dismissed' );
				return;
			}
		} catch ( e ) {}
		var btn = document.createElement( 'button' );
		btn.type = 'button';
		btn.className = 'vy-announcement__close';
		btn.setAttribute( 'aria-label', t.dismiss || 'Dismiss announcement' );
		btn.textContent = '×';
		btn.addEventListener( 'click', function () {
			bar.classList.add( 'is-dismissed' );
			try {
				window.sessionStorage.setItem( key, '1' );
			} catch ( e ) {}
		} );
		bar.appendChild( btn );
	}

	/* Search field toggle for the icon search. */
	function searchToggle() {
		document.querySelectorAll( '.vy-search' ).forEach( function ( form ) {
			var button = form.querySelector( '.wp-block-search__button' );
			var input = form.querySelector( '.wp-block-search__input' );
			if ( ! button || ! input ) {
				return;
			}
			button.addEventListener( 'click', function ( event ) {
				if ( ! form.classList.contains( 'is-open' ) && input.value === '' ) {
					event.preventDefault();
					form.classList.add( 'is-open' );
					input.focus();
				}
			} );
			input.addEventListener( 'blur', function () {
				if ( input.value === '' ) {
					form.classList.remove( 'is-open' );
				}
			} );
		} );
	}

	/* Sticky add to cart on product pages. */
	function stickyAddToCart() {
		var form = document.querySelector( '.vy-pdp form.cart' );
		var title = document.querySelector( '.vy-pdp .wp-block-post-title' );
		if ( ! form || ! title || ! ( 'IntersectionObserver' in window ) ) {
			return;
		}
		var price = document.querySelector( '.vy-pdp .wc-block-components-product-price' );
		var bar = document.createElement( 'div' );
		bar.className = 'vy-sticky-atc';
		bar.setAttribute( 'role', 'region' );
		bar.setAttribute( 'aria-label', t.addToCart || 'Add to cart' );
		var info = document.createElement( 'div' );
		var name = document.createElement( 'div' );
		name.className = 'vy-sticky-atc__name';
		name.textContent = title.textContent;
		var cost = document.createElement( 'div' );
		cost.className = 'vy-sticky-atc__price';
		cost.textContent = price ? price.textContent.replace( /\s+/g, ' ' ).trim() : '';
		info.appendChild( name );
		info.appendChild( cost );
		var go = document.createElement( 'button' );
		go.type = 'button';
		go.className = 'wp-element-button';
		go.textContent = t.addToCart || 'Add to cart';
		go.addEventListener( 'click', function () {
			form.scrollIntoView( { behavior: 'smooth', block: 'center' } );
			var submit = form.querySelector( '.single_add_to_cart_button' );
			if ( submit && ! submit.disabled && ! submit.classList.contains( 'disabled' ) ) {
				submit.click();
			}
		} );
		bar.appendChild( info );
		bar.appendChild( go );
		document.body.appendChild( bar );
		var target = form.querySelector( '.single_add_to_cart_button' ) || form;
		var io = new IntersectionObserver( function ( entries ) {
			entries.forEach( function ( entry ) {
				bar.classList.toggle( 'is-visible', ! entry.isIntersecting && entry.boundingClientRect.top < 0 );
			} );
		} );
		io.observe( target );
	}

	/* Money formatting from the store's own settings. */
	function formatMoney( amount, cfg ) {
		var fixed = amount.toFixed( cfg.decimals );
		var parts = fixed.split( '.' );
		parts[ 0 ] = parts[ 0 ].replace( /\B(?=(\d{3})+(?!\d))/g, cfg.thousand );
		var number = parts.join( cfg.decimals > 0 ? cfg.decimal : '' );
		return cfg.format.replace( '%1$s', cfg.symbol ).replace( '%2$s', number );
	}

	function refreshCart() {
		try {
			if ( window.wp && window.wp.data ) {
				var dispatch = window.wp.data.dispatch( 'wc/store/cart' );
				if ( dispatch && dispatch.invalidateResolutionForStore ) {
					dispatch.invalidateResolutionForStore();
				}
			}
		} catch ( e ) {}
		document.body.dispatchEvent( new CustomEvent( 'wc-blocks_added_to_cart', { bubbles: true } ) );
	}

	/* Recently viewed: the list stays in this browser; products load from the public Store API. */
	function recentlyViewed() {
		var key = 'vyvora-recent';
		var root = document.querySelector( '[data-vy-recent]' );
		var current = root ? parseInt( root.getAttribute( 'data-current' ), 10 ) : 0;
		var list = [];
		try {
			list = JSON.parse( window.localStorage.getItem( key ) || '[]' ).filter( Number.isInteger );
		} catch ( e ) {
			list = [];
		}
		if ( current ) {
			list = [ current ].concat( list.filter( function ( id ) {
				return id !== current;
			} ) ).slice( 0, 12 );
			try {
				window.localStorage.setItem( key, JSON.stringify( list ) );
			} catch ( e ) {}
		}
		if ( ! root ) {
			return;
		}
		var limit = parseInt( root.getAttribute( 'data-vy-recent' ), 10 ) || 4;
		var ids = list.filter( function ( id ) {
			return id !== current;
		} ).slice( 0, limit );
		if ( ! ids.length ) {
			return;
		}
		var url = root.getAttribute( 'data-api' ) + ( root.getAttribute( 'data-api' ).indexOf( '?' ) > -1 ? '&' : '?' ) + 'include=' + ids.join( ',' ) + '&per_page=' + ids.length;
		window.fetch( url, { credentials: 'same-origin' } ).then( function ( res ) {
			return res.ok ? res.json() : [];
		} ).then( function ( products ) {
			var ul = root.querySelector( '[data-vy-recent-list]' );
			if ( ! ul || ! products.length ) {
				return;
			}
			var byId = {};
			products.forEach( function ( p ) {
				byId[ p.id ] = p;
			} );
			ids.forEach( function ( id ) {
				var p = byId[ id ];
				if ( ! p ) {
					return;
				}
				var li = document.createElement( 'li' );
				li.className = 'vy-recent__item';
				var a = document.createElement( 'a' );
				a.href = p.permalink;
				if ( p.images && p.images[ 0 ] ) {
					var img = document.createElement( 'img' );
					img.src = p.images[ 0 ].thumbnail || p.images[ 0 ].src;
					img.alt = p.images[ 0 ].alt || '';
					img.loading = 'lazy';
					a.appendChild( img );
				}
				var name = document.createElement( 'span' );
				name.className = 'vy-recent__name';
				name.textContent = p.name;
				a.appendChild( name );
				li.appendChild( a );
				var price = document.createElement( 'span' );
				price.className = 'vy-recent__price';
				var doc = new DOMParser().parseFromString( p.price_html || '', 'text/html' );
				price.textContent = doc.body.textContent.replace( /\s+/g, ' ' ).trim();
				li.appendChild( price );
				ul.appendChild( li );
			} );
			if ( ul.children.length ) {
				root.hidden = false;
			}
		} ).catch( function () {} );
	}

	/* WooCommerce keeps the closed mini cart drawer focusable while it is hidden from assistive tech: make it inert until it opens. */
	function drawerInert() {
		var drawer = document.querySelector( '.wc-block-mini-cart__drawer' );
		if ( ! drawer || ! window.MutationObserver ) {
			return;
		}
		var sync = function () {
			if ( drawer.getAttribute( 'aria-hidden' ) === 'true' ) {
				drawer.setAttribute( 'inert', '' );
			} else {
				drawer.removeAttribute( 'inert' );
			}
		};
		sync();
		new MutationObserver( sync ).observe( drawer, { attributes: true, attributeFilter: [ 'aria-hidden' ] } );
	}

	/* Size pills: the product's own selects stay in the page (WooCommerce keeps using them), pills drive them.
	   Sizes with no stock are crossed out from the variation data WooCommerce prints on the form. */
	function pills() {
		var form = document.querySelector( 'form.variations_form' );
		if ( ! form ) {
			return;
		}
		var variations = [];
		try {
			variations = JSON.parse( form.getAttribute( 'data-product_variations' ) || '[]' ) || [];
		} catch ( e ) {
			variations = [];
		}
		form.querySelectorAll( '.variations select' ).forEach( function ( select ) {
			if ( select.dataset.vyPills ) {
				return;
			}
			select.dataset.vyPills = '1';
			var name = select.getAttribute( 'name' );
			var group = document.createElement( 'div' );
			group.className = 'vy-pills';
			group.setAttribute( 'role', 'radiogroup' );
			var label = select.id ? form.querySelector( 'label[for="' + select.id + '"]' ) : null;
			if ( label ) {
				if ( ! label.id ) {
					label.id = select.id + '-label';
				}
				group.setAttribute( 'aria-labelledby', label.id );
			}
			function soldOut( value ) {
				if ( ! variations.length ) {
					return false;
				}
				var stocked = false;
				variations.forEach( function ( v ) {
					var a = v.attributes ? v.attributes[ name ] : undefined;
					if ( ( a === '' || a === undefined || a === value ) && v.is_in_stock ) {
						stocked = true;
					}
				} );
				return ! stocked;
			}
			var buttons = [];
			Array.prototype.forEach.call( select.options, function ( opt ) {
				if ( ! opt.value ) {
					return;
				}
				var b = document.createElement( 'button' );
				b.type = 'button';
				b.className = 'vy-pill';
				b.setAttribute( 'role', 'radio' );
				b.setAttribute( 'aria-checked', 'false' );
				b.dataset.value = opt.value;
				b.textContent = opt.textContent;
				buttons.push( b );
				group.appendChild( b );
			} );
			if ( ! buttons.length ) {
				return;
			}
			function sync() {
				var current = select.value;
				var firstOn = null;
				buttons.forEach( function ( b ) {
					var opt = null;
					Array.prototype.forEach.call( select.options, function ( o ) {
						if ( o.value === b.dataset.value ) {
							opt = o;
						}
					} );
					var off = ! opt || opt.disabled || soldOut( b.dataset.value );
					b.disabled = off;
					if ( off ) {
						b.title = ( t.soldOut || 'Sold out' );
					} else {
						b.removeAttribute( 'title' );
					}
					var on = ! off && b.dataset.value === current;
					b.setAttribute( 'aria-checked', on ? 'true' : 'false' );
					if ( ! off && ! firstOn ) {
						firstOn = b;
					}
					b.tabIndex = -1;
				} );
				var checked = group.querySelector( '[aria-checked="true"]' );
				( checked || firstOn || buttons[ 0 ] ).tabIndex = 0;
			}
			function pick( b ) {
				if ( b.disabled ) {
					return;
				}
				select.value = b.dataset.value;
				select.dispatchEvent( new Event( 'change', { bubbles: true } ) );
				sync();
			}
			group.addEventListener( 'click', function ( e ) {
				var b = e.target.closest ? e.target.closest( '.vy-pill' ) : null;
				if ( b ) {
					pick( b );
				}
			} );
			group.addEventListener( 'keydown', function ( e ) {
				var keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
				if ( ! keys[ e.key ] ) {
					return;
				}
				var enabled = buttons.filter( function ( b ) {
					return ! b.disabled;
				} );
				var at = enabled.indexOf( document.activeElement );
				if ( at < 0 || ! enabled.length ) {
					return;
				}
				e.preventDefault();
				var next = enabled[ ( at + keys[ e.key ] + enabled.length ) % enabled.length ];
				next.focus();
				pick( next );
			} );
			select.parentNode.classList.add( 'vy-select-wrap' );
			select.parentNode.appendChild( group );
			form.classList.add( 'vy-pills-ready' );
			select.setAttribute( 'tabindex', '-1' );
			select.setAttribute( 'aria-hidden', 'true' );
			select.addEventListener( 'change', sync );
			if ( window.jQuery ) {
				window.jQuery( form ).on( 'woocommerce_update_variation_values woocommerce_variation_has_changed reset_data', function () {
					window.setTimeout( sync, 0 );
				} );
			}
			var reset = form.querySelector( '.reset_variations' );
			if ( reset ) {
				reset.addEventListener( 'click', function () {
					window.setTimeout( sync, 30 );
				} );
			}
			sync();
		} );
	}

	/* Fit builder (bundle): current product plus companions, own prices, one tap. */
	function bundle() {
		document.querySelectorAll( '[data-vy-bundle]' ).forEach( function ( root ) {
			var cfg;
			try {
				cfg = JSON.parse( root.getAttribute( 'data-currency' ) );
			} catch ( e ) {
				return;
			}
			var totalEl = root.querySelector( '[data-vy-total]' );
			var hintEl = root.querySelector( '[data-vy-hint]' );
			var addBtn = root.querySelector( '[data-vy-add]' );
			var status = root.querySelector( '[data-vy-status]' );
			var items = [];
			root.querySelectorAll( '[data-vy-item]' ).forEach( function ( li, index ) {
				var info;
				try {
					info = JSON.parse( li.getAttribute( 'data-vy-item' ) );
				} catch ( e ) {
					return;
				}
				items.push( {
					el: li,
					info: info,
					main: index === 0,
					box: li.querySelector( '[data-vy-include]' ),
					selects: li.querySelectorAll( '[data-vy-attr]' ),
					priceEl: li.querySelector( '[data-vy-price]' ),
					priceHtml: li.querySelector( '[data-vy-price]' ) ? li.querySelector( '[data-vy-price]' ).innerHTML : ''
				} );
			} );
			if ( ! items.length || ! addBtn ) {
				return;
			}
			var mainForm = document.querySelector( 'form.variations_form' );

			function chosen( item ) {
				var picked = {};
				var complete = true;
				item.selects.forEach( function ( sel ) {
					picked[ sel.getAttribute( 'data-vy-attr' ) ] = sel.value;
					if ( ! sel.value ) {
						complete = false;
					}
				} );
				return { picked: picked, complete: complete };
			}

			function match( item ) {
				var c = chosen( item );
				if ( ! c.complete ) {
					return null;
				}
				var found = null;
				item.info.variations.forEach( function ( v ) {
					if ( found || ! v.stock ) {
						return;
					}
					var ok = true;
					Object.keys( c.picked ).forEach( function ( key ) {
						var want = v.attrs[ key ];
						if ( want && want !== c.picked[ key ] ) {
							ok = false;
						}
					} );
					if ( ok ) {
						found = v;
					}
				} );
				return found;
			}

			function recalc() {
				var sum = 0;
				var pending = 0;
				var count = 0;
				items.forEach( function ( item ) {
					var included = item.box ? item.box.checked : true;
					item.el.classList.toggle( 'is-off', ! included );
					if ( ! included ) {
						return;
					}
					count++;
					if ( item.info.type === 'variable' ) {
						var v = match( item );
						if ( v ) {
							sum += v.price;
							if ( item.priceEl ) {
								item.priceEl.textContent = formatMoney( v.price, cfg );
							}
						} else {
							pending++;
							if ( item.priceEl ) {
								item.priceEl.innerHTML = item.priceHtml;
							}
						}
					} else {
						sum += item.info.price;
					}
				} );
				if ( totalEl ) {
					totalEl.textContent = pending ? '' : formatMoney( sum, cfg );
				}
				if ( hintEl ) {
					hintEl.textContent = pending ? ( t.chooseSizes || 'Pick a size for each piece to see the total.' ) : '';
				}
				addBtn.disabled = pending > 0 || count === 0;
			}

			/* Keep the first card in step with the main product form, both ways. */
			items[ 0 ].selects.forEach( function ( sel ) {
				sel.addEventListener( 'change', function () {
					if ( ! mainForm ) {
						return;
					}
					var target = mainForm.querySelector( 'select[name="' + sel.getAttribute( 'data-vy-attr' ) + '"]' );
					if ( target && target.value !== sel.value ) {
						target.value = sel.value;
						target.dispatchEvent( new Event( 'change', { bubbles: true } ) );
					}
				} );
				if ( mainForm ) {
					var target = mainForm.querySelector( 'select[name="' + sel.getAttribute( 'data-vy-attr' ) + '"]' );
					if ( target ) {
						target.addEventListener( 'change', function () {
							if ( sel.value !== target.value ) {
								sel.value = target.value;
								recalc();
							}
						} );
					}
				}
			} );

			items.forEach( function ( item ) {
				item.selects.forEach( function ( sel ) {
					sel.addEventListener( 'change', recalc );
				} );
				if ( item.box ) {
					item.box.addEventListener( 'change', recalc );
				}
			} );
			recalc();

			addBtn.addEventListener( 'click', function () {
				var ids = [];
				items.forEach( function ( item ) {
					if ( item.box && ! item.box.checked ) {
						return;
					}
					if ( item.info.type === 'variable' ) {
						var v = match( item );
						if ( v ) {
							ids.push( v.id );
						}
					} else {
						ids.push( item.info.id );
					}
				} );
				if ( ! ids.length ) {
					return;
				}
				addBtn.disabled = true;
				addBtn.textContent = t.adding || 'Adding to cart';
				var chain = Promise.resolve();
				ids.forEach( function ( id ) {
					chain = chain.then( function () {
						var body = new URLSearchParams();
						body.set( 'product_id', id );
						body.set( 'quantity', '1' );
						return window.fetch( data.ajaxAdd, { method: 'POST', credentials: 'same-origin', body: body } ).then( function ( res ) {
							return res.json();
						} ).then( function ( json ) {
							if ( json && json.error ) {
								throw new Error( 'add' );
							}
						} );
					} );
				} );
				chain.then( function () {
					refreshCart();
					if ( status ) {
						status.textContent = t.added || 'Added to your cart';
					}
					addBtn.textContent = t.added || 'Added to your cart';
				} ).catch( function () {
					if ( status ) {
						status.textContent = t.error || 'We could not add everything. Check your options and try again.';
					}
					addBtn.textContent = t.error || 'We could not add everything. Check your options and try again.';
				} ).then( function () {
					window.setTimeout( function () {
						addBtn.textContent = t.addSet || 'Add the fit to cart';
						recalc();
					}, 2400 );
				} );
			} );
		} );
	}

	/* ------------------------------------------------------------------
	 * Motion. Everything below is progressive: without JavaScript, or with
	 * "reduce motion" switched on, all content is simply shown.
	 * ---------------------------------------------------------------- */
	var reduced = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	/* Kinetic type: each letter is its own span so its width can react to the pointer. */
	function splitChars( el ) {
		if ( ! el || el.dataset.vySplit ) {
			return [];
		}
		el.dataset.vySplit = '1';
		var text = el.textContent.trim().replace( /\s+/g, ' ' );
		var sr = document.createElement( 'span' );
		sr.className = 'screen-reader-text';
		sr.textContent = text;
		var vis = document.createElement( 'span' );
		vis.className = 'vy-chars';
		vis.setAttribute( 'aria-hidden', 'true' );
		var chars = [];
		text.split( ' ' ).forEach( function ( word, wi, arr ) {
			var w = document.createElement( 'span' );
			w.className = 'vy-word';
			word.split( '' ).forEach( function ( ch, i ) {
				var c = document.createElement( 'span' );
				c.className = 'vy-char';
				c.style.setProperty( '--vy-i', i );
				c.textContent = ch;
				w.appendChild( c );
				chars.push( c );
			} );
			vis.appendChild( w );
			if ( wi < arr.length - 1 ) {
				vis.appendChild( document.createTextNode( ' ' ) );
			}
		} );
		el.textContent = '';
		el.appendChild( sr );
		el.appendChild( vis );
		return chars;
	}

	/* Letters widen as the pointer gets close. Fine pointers only. */
	function kinetic() {
		var finePointer = window.matchMedia && window.matchMedia( '(hover: hover) and (pointer: fine)' ).matches;
		document.querySelectorAll( '.vy-kinetic' ).forEach( function ( el ) {
			var chars = splitChars( el );
			if ( ! chars.length ) {
				return;
			}
			requestAnimationFrame( function () {
				el.classList.add( 'is-in' );
			} );
			if ( ! finePointer ) {
				return;
			}
			var box = el.closest( '.vy-hero' ) || el;
			var frame = 0;
			var px = 0;
			var py = 0;
			var active = false;
			function paint() {
				frame = 0;
				chars.forEach( function ( c ) {
					var r = c.getBoundingClientRect();
					var dx = px - ( r.left + r.width / 2 );
					var dy = py - ( r.top + r.height / 2 );
					var d = Math.sqrt( dx * dx + dy * dy );
					var k = active ? Math.max( 0, 1 - d / 320 ) : 0;
					c.style.setProperty( '--vy-k', k.toFixed( 3 ) );
				} );
			}
			box.addEventListener( 'pointermove', function ( e ) {
				px = e.clientX;
				py = e.clientY;
				active = true;
				if ( ! frame ) {
					frame = requestAnimationFrame( paint );
				}
			} );
			box.addEventListener( 'pointerleave', function () {
				active = false;
				if ( ! frame ) {
					frame = requestAnimationFrame( paint );
				}
			} );
		} );
	}

	/* Ticker bands: duplicate the line once so the loop is seamless. */
	function tickers() {
		document.querySelectorAll( '.vy-ticker' ).forEach( function ( band ) {
			if ( band.dataset.vyTicker ) {
				return;
			}
			band.dataset.vyTicker = '1';
			var kids = Array.prototype.slice.call( band.children );
			if ( ! kids.length ) {
				return;
			}
			var track = document.createElement( 'div' );
			track.className = 'vy-ticker__track';
			var a = document.createElement( 'div' );
			a.className = 'vy-ticker__set';
			kids.forEach( function ( k ) {
				a.appendChild( k );
			} );
			var b = a.cloneNode( true );
			b.setAttribute( 'aria-hidden', 'true' );
			b.querySelectorAll( 'a, button' ).forEach( function ( x ) {
				x.setAttribute( 'tabindex', '-1' );
			} );
			track.appendChild( a );
			track.appendChild( b );
			band.appendChild( track );
			band.classList.add( 'is-running' );
		} );
	}

	/* Drop countdown: shows a clock only for a date the merchant set, then swaps to the live message. */
	function countdowns() {
		document.querySelectorAll( '[data-vy-drop]' ).forEach( function ( root ) {
			var target = parseInt( root.getAttribute( 'data-vy-drop' ), 10 ) * 1000;
			var clock = root.querySelector( '[data-vy-clock]' );
			var status = root.querySelector( '[data-vy-live-status]' );
			if ( ! target || ! clock ) {
				return;
			}
			var units = {};
			clock.querySelectorAll( '[data-vy-unit]' ).forEach( function ( u ) {
				units[ u.getAttribute( 'data-vy-unit' ) ] = u;
			} );
			clock.hidden = false;
			var timer = 0;
			function tick() {
				var left = Math.max( 0, target - Date.now() );
				if ( left === 0 ) {
					window.clearInterval( timer );
					clock.hidden = true;
					var when = root.querySelector( '.vy-countdown__when' );
					var msg = root.getAttribute( 'data-vy-live' ) || t.dropLive || 'The drop is live';
					if ( when ) {
						when.textContent = msg;
					}
					if ( status ) {
						status.textContent = msg;
					}
					return;
				}
				var secs = Math.floor( left / 1000 );
				var d = Math.floor( secs / 86400 );
				var h = Math.floor( ( secs % 86400 ) / 3600 );
				var m = Math.floor( ( secs % 3600 ) / 60 );
				var sec = secs % 60;
				units.days.textContent = d;
				units.hours.textContent = ( '0' + h ).slice( -2 );
				units.minutes.textContent = ( '0' + m ).slice( -2 );
				units.seconds.textContent = ( '0' + sec ).slice( -2 );
			}
			tick();
			timer = window.setInterval( tick, 1000 );
		} );
	}

	/* Bento tiles pop in once on the home page, in order. */
	function tilesIn() {
		var tiles = document.querySelectorAll( '.vy-home .vy-pop' );
		if ( ! tiles.length ) {
			return;
		}
		tiles.forEach( function ( el, i ) {
			el.style.setProperty( '--vy-d', Math.min( i, 6 ) * 70 + 'ms' );
		} );
		if ( ! ( 'IntersectionObserver' in window ) ) {
			tiles.forEach( function ( el ) {
				el.classList.add( 'is-in' );
			} );
			return;
		}
		var io = new IntersectionObserver( function ( entries ) {
			entries.forEach( function ( e ) {
				if ( e.isIntersecting ) {
					e.target.classList.add( 'is-in' );
					io.unobserve( e.target );
				}
			} );
		}, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 } );
		tiles.forEach( function ( el ) {
			io.observe( el );
		} );
	}

	function motion() {
		if ( reduced ) {
			return;
		}
		document.documentElement.classList.add( 'vy-motion' );
		kinetic();
		tickers();
		tilesIn();
	}

	ready( function () {
		headerShadow();
		searchToggle();
		stickyAddToCart();
		pills();
		bundle();
		drawerInert();
		recentlyViewed();
		countdowns();
		motion();
		announcement();
	} );
}() );
