/**
 * AURELLE theme behaviour. No dependencies, no network requests except the
 * visitor's own store (WooCommerce wc-ajax and public Store API).
 */
( function () {
	'use strict';

	var data = window.aurelleData || { i18n: {}, ajaxAdd: '' };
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
		var header = document.querySelector( '.au-header' );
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
		var bar = document.querySelector( '.au-announcement' );
		if ( ! bar ) {
			return;
		}
		var key = 'aurelle-announcement';
		try {
			if ( window.sessionStorage.getItem( key ) === '1' ) {
				bar.classList.add( 'is-dismissed' );
				return;
			}
		} catch ( e ) {}
		var btn = document.createElement( 'button' );
		btn.type = 'button';
		btn.className = 'au-announcement__close';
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
		document.querySelectorAll( '.au-search' ).forEach( function ( form ) {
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
		var form = document.querySelector( '.au-pdp form.cart' );
		var title = document.querySelector( '.au-pdp .wp-block-post-title' );
		if ( ! form || ! title || ! ( 'IntersectionObserver' in window ) ) {
			return;
		}
		var price = document.querySelector( '.au-pdp .wc-block-components-product-price' );
		var bar = document.createElement( 'div' );
		bar.className = 'au-sticky-atc';
		bar.setAttribute( 'role', 'region' );
		bar.setAttribute( 'aria-label', t.addToCart || 'Add to cart' );
		var info = document.createElement( 'div' );
		var name = document.createElement( 'div' );
		name.className = 'au-sticky-atc__name';
		name.textContent = title.textContent;
		var cost = document.createElement( 'div' );
		cost.className = 'au-sticky-atc__price';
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

	/* Complete the look: add the ticked products one by one using the standard wc-ajax endpoint. */
	function completeTheLook() {
		document.querySelectorAll( '[data-au-look]' ).forEach( function ( root ) {
			var cfg;
			try {
				cfg = JSON.parse( root.getAttribute( 'data-currency' ) );
			} catch ( e ) {
				return;
			}
			var totalEl = root.querySelector( '[data-au-total]' );
			var addBtn = root.querySelector( '[data-au-add]' );
			var status = root.querySelector( '[data-au-status]' );
			var boxes = root.querySelectorAll( 'input[type="checkbox"][data-product-id]' );
			if ( ! addBtn || ! boxes.length ) {
				if ( addBtn ) {
					addBtn.hidden = true;
				}
				return;
			}
			function recalc() {
				var sum = 0;
				var count = 0;
				boxes.forEach( function ( box ) {
					if ( box.checked ) {
						sum += parseFloat( box.getAttribute( 'data-price' ) ) || 0;
						count++;
					}
				} );
				if ( totalEl ) {
					totalEl.textContent = formatMoney( sum, cfg );
				}
				addBtn.disabled = count === 0;
			}
			boxes.forEach( function ( box ) {
				box.addEventListener( 'change', recalc );
			} );
			recalc();
			addBtn.addEventListener( 'click', function () {
				var ids = [];
				boxes.forEach( function ( box ) {
					if ( box.checked ) {
						ids.push( box.getAttribute( 'data-product-id' ) );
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
						addBtn.textContent = t.addSelected || 'Add selected to cart';
						recalc();
					}, 2200 );
				} );
			} );
		} );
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
		var key = 'aurelle-recent';
		var root = document.querySelector( '[data-au-recent]' );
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
		var limit = parseInt( root.getAttribute( 'data-au-recent' ), 10 ) || 4;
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
			var ul = root.querySelector( '[data-au-recent-list]' );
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
				li.className = 'au-recent__item';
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
				name.className = 'au-recent__name';
				name.textContent = p.name;
				a.appendChild( name );
				li.appendChild( a );
				var price = document.createElement( 'span' );
				price.className = 'au-recent__price';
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

	/* Bundle (bought together): current product plus companions, own prices, one click. */
	function bundle() {
		document.querySelectorAll( '[data-au-bundle]' ).forEach( function ( root ) {
			var cfg;
			try {
				cfg = JSON.parse( root.getAttribute( 'data-currency' ) );
			} catch ( e ) {
				return;
			}
			var totalEl = root.querySelector( '[data-au-total]' );
			var hintEl = root.querySelector( '[data-au-hint]' );
			var addBtn = root.querySelector( '[data-au-add]' );
			var status = root.querySelector( '[data-au-status]' );
			var items = [];
			root.querySelectorAll( '[data-au-item]' ).forEach( function ( li, index ) {
				var info;
				try {
					info = JSON.parse( li.getAttribute( 'data-au-item' ) );
				} catch ( e ) {
					return;
				}
				items.push( {
					el: li,
					info: info,
					main: index === 0,
					box: li.querySelector( '[data-au-include]' ),
					selects: li.querySelectorAll( '[data-au-attr]' ),
					priceEl: li.querySelector( '[data-au-price]' ),
					priceHtml: li.querySelector( '[data-au-price]' ) ? li.querySelector( '[data-au-price]' ).innerHTML : ''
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
					picked[ sel.getAttribute( 'data-au-attr' ) ] = sel.value;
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
					hintEl.textContent = pending ? ( t.chooseSizes || 'Choose an option for each piece to see the total.' ) : '';
				}
				addBtn.disabled = pending > 0 || count === 0;
			}

			/* Keep the first card in step with the main product form, both ways. */
			items[ 0 ].selects.forEach( function ( sel ) {
				sel.addEventListener( 'change', function () {
					if ( ! mainForm ) {
						return;
					}
					var target = mainForm.querySelector( 'select[name="' + sel.getAttribute( 'data-au-attr' ) + '"]' );
					if ( target && target.value !== sel.value ) {
						target.value = sel.value;
						target.dispatchEvent( new Event( 'change', { bubbles: true } ) );
					}
				} );
				if ( mainForm ) {
					var target = mainForm.querySelector( 'select[name="' + sel.getAttribute( 'data-au-attr' ) + '"]' );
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
						addBtn.textContent = t.addSet || 'Add the set to cart';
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

	/* Split a heading into masked words that rise one after another. */
	function splitWords( el ) {
		if ( ! el || el.dataset.auSplit ) {
			return;
		}
		el.dataset.auSplit = '1';
		var text = el.textContent.trim().replace( /\s+/g, ' ' );
		var sr = document.createElement( 'span' );
		sr.className = 'screen-reader-text';
		sr.textContent = text;
		var vis = document.createElement( 'span' );
		vis.className = 'au-words';
		vis.setAttribute( 'aria-hidden', 'true' );
		text.split( ' ' ).forEach( function ( word, i ) {
			var mask = document.createElement( 'span' );
			mask.className = 'au-word';
			var inner = document.createElement( 'span' );
			inner.className = 'au-word__in';
			inner.style.setProperty( '--au-i', i );
			inner.textContent = word;
			mask.appendChild( inner );
			vis.appendChild( mask );
			vis.appendChild( document.createTextNode( ' ' ) );
		} );
		el.textContent = '';
		el.appendChild( sr );
		el.appendChild( vis );
	}

	function motion() {
		if ( reduced ) {
			return;
		}
		var root = document.documentElement;
		root.classList.add( 'au-motion' );

		/* Hero: headline rises word by word on load. */
		document.querySelectorAll( '.au-hero h1, .au-hero h2' ).forEach( function ( h ) {
			splitWords( h );
			requestAnimationFrame( function () {
				h.classList.add( 'is-in' );
			} );
		} );
		var hero = document.querySelector( '.au-hero' );
		if ( hero ) {
			requestAnimationFrame( function () {
				hero.classList.add( 'is-in' );
			} );
		}

		/* Section headings and big display lines rise on scroll. */
		var headings = document.querySelectorAll( 'main h2.wp-block-heading:not(.au-hero h2), .au-film h2, .au-split h2' );
		headings.forEach( function ( h ) {
			if ( h.closest( '.au-hero' ) || h.closest( '.wp-block-woocommerce-product-collection' ) ) {
				return;
			}
			splitWords( h );
			h.classList.add( 'au-rv-words' );
		} );

		/* Items that fade up, images that open like a shutter. */
		var up = document.querySelectorAll( '.au-split p, .au-split .wp-block-buttons, .au-tile, .au-trust > *, .wp-block-woocommerce-product-template > li, .au-look__item, .au-press, .au-invite p, .au-invite .wp-block-buttons, .wp-block-query .wp-block-post' );
		up.forEach( function ( el, i ) {
			el.classList.add( 'au-rv' );
			var sib = Array.prototype.indexOf.call( el.parentNode.children, el );
			el.style.setProperty( '--au-d', Math.min( sib, 5 ) * 90 + 'ms' );
		} );
		var shutters = document.querySelectorAll( '.au-split .wp-block-image, .au-split figure, .au-gallery figure, .wp-block-gallery figure' );
		shutters.forEach( function ( el ) {
			el.classList.add( 'au-shutter' );
		} );

		if ( 'IntersectionObserver' in window ) {
			var io = new IntersectionObserver( function ( entries ) {
				entries.forEach( function ( e ) {
					if ( e.isIntersecting ) {
						e.target.classList.add( 'is-in' );
						io.unobserve( e.target );
					}
				} );
			}, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 } );
			document.querySelectorAll( '.au-rv, .au-rv-words, .au-shutter' ).forEach( function ( el ) {
				io.observe( el );
			} );
		} else {
			document.querySelectorAll( '.au-rv, .au-rv-words, .au-shutter' ).forEach( function ( el ) {
				el.classList.add( 'is-in' );
			} );
		}

		/* Press strip becomes a slow marquee. */
		document.querySelectorAll( '.au-press' ).forEach( function ( strip ) {
			if ( strip.dataset.auMarquee ) {
				return;
			}
			strip.dataset.auMarquee = '1';
			var track = document.createElement( 'div' );
			track.className = 'au-press__track';
			var kids = Array.prototype.slice.call( strip.children );
			var a = document.createElement( 'div' );
			a.className = 'au-press__set';
			kids.forEach( function ( k ) {
				a.appendChild( k );
			} );
			var b = a.cloneNode( true );
			b.setAttribute( 'aria-hidden', 'true' );
			track.appendChild( a );
			track.appendChild( b );
			strip.appendChild( track );
			strip.classList.add( 'is-marquee' );
		} );
	}

	ready( function () {
		headerShadow();
		announcement();
		searchToggle();
		stickyAddToCart();
		completeTheLook();
		bundle();
		drawerInert();
		recentlyViewed();
		motion();
	} );
}() );
