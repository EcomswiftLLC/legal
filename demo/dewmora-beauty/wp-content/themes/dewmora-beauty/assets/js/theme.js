/**
 * Dewmora front-end behaviour. No dependencies; jQuery is only used if WooCommerce already loaded it.
 */
( function () {
	'use strict';

	var doc = document;
	var l10n = window.dewmoraL10n || { openSubmenu: 'Show submenu', less: 'Decrease quantity', more: 'Increase quantity' };
	var reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	function $( sel, root ) { return ( root || doc ).querySelector( sel ); }
	function $$( sel, root ) { return Array.prototype.slice.call( ( root || doc ).querySelectorAll( sel ) ); }

	/* Announcement bar */
	var announce = $( '#dewmora-announce' );
	if ( announce ) {
		var key = 'dewmora-announce-' + announce.getAttribute( 'data-key' );
		try {
			if ( window.sessionStorage.getItem( key ) ) { announce.hidden = true; }
		} catch ( e ) {}
		$( '.announce-close', announce ).addEventListener( 'click', function () {
			announce.hidden = true;
			try { window.sessionStorage.setItem( key, '1' ); } catch ( e ) {}
			var main = $( '.skip-link' );
			if ( main ) { main.focus( { preventScroll: true } ); main.blur(); }
		} );
	}

	/* Menu */
	var nav = $( '#site-navigation' );
	var toggle = $( '.menu-toggle' );
	if ( nav ) {
		$$( '.menu-item-has-children, .page_item_has_children', nav ).forEach( function ( item, i ) {
			var sub = $( ':scope > ul', item );
			var link = $( ':scope > a', item );
			if ( ! sub || ! link ) { return; }
			sub.id = sub.id || 'dewmora-sub-' + i;
			var button = doc.createElement( 'button' );
			button.type = 'button';
			button.className = 'submenu-toggle';
			button.setAttribute( 'aria-expanded', 'false' );
			button.setAttribute( 'aria-controls', sub.id );
			button.setAttribute( 'aria-label', l10n.openSubmenu + ': ' + link.textContent.trim() );
			button.innerHTML = '<svg class="dewmora-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
			link.after( button );
			button.addEventListener( 'click', function () {
				var open = item.classList.toggle( 'is-open' );
				button.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
			} );
			item.addEventListener( 'focusout', function ( event ) {
				if ( window.innerWidth >= 1024 && ! item.contains( event.relatedTarget ) ) {
					item.classList.remove( 'is-open' );
					button.setAttribute( 'aria-expanded', 'false' );
				}
			} );
		} );
	}
	function closeMenu() {
		if ( ! nav || ! toggle ) { return; }
		nav.classList.remove( 'is-open' );
		toggle.setAttribute( 'aria-expanded', 'false' );
	}
	if ( nav && toggle ) {
		toggle.addEventListener( 'click', function () {
			var open = nav.classList.toggle( 'is-open' );
			toggle.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
		} );
	}

	/* Search */
	var search = $( '#dewmora-search' );
	var searchToggle = $( '.search-toggle' );
	function closeSearch() {
		if ( ! search || search.hidden ) { return false; }
		search.hidden = true;
		searchToggle.setAttribute( 'aria-expanded', 'false' );
		return true;
	}
	if ( search && searchToggle ) {
		searchToggle.addEventListener( 'click', function () {
			if ( closeSearch() ) { return; }
			closeMenu();
			search.hidden = false;
			searchToggle.setAttribute( 'aria-expanded', 'true' );
			var input = $( 'input[type="search"]', search );
			if ( input ) { input.focus(); }
		} );
	}

	/* Side cart */
	var drawer = $( '.cart-drawer' );
	var lastFocus = null;
	var held = [];
	function openDrawer() {
		if ( ! drawer || ! drawer.hidden ) { return; }
		lastFocus = doc.activeElement;
		drawer.hidden = false;
		doc.documentElement.classList.add( 'drawer-open' );
		// Everything beside the drawer is switched off while it is open.
		held = Array.prototype.filter.call( drawer.parentNode.children, function ( el ) { return el !== drawer && ! el.inert; } );
		held.forEach( function ( el ) { el.inert = true; } );
		$( '.drawer-panel', drawer ).focus();
	}
	function closeDrawer() {
		if ( ! drawer || drawer.hidden ) { return false; }
		drawer.hidden = true;
		doc.documentElement.classList.remove( 'drawer-open' );
		held.forEach( function ( el ) { el.inert = false; } );
		if ( lastFocus && lastFocus.focus ) { lastFocus.focus( { preventScroll: true } ); }
		return true;
	}
	if ( drawer ) {
		$( '.drawer-close', drawer ).addEventListener( 'click', closeDrawer );
		$( '.drawer-shade', drawer ).addEventListener( 'click', closeDrawer );
		$$( '.cart-link' ).forEach( function ( link ) {
			link.addEventListener( 'click', function ( event ) {
				if ( event.ctrlKey || event.metaKey || event.shiftKey ) { return; }
				event.preventDefault();
				openDrawer();
			} );
		} );
		if ( drawer.getAttribute( 'data-auto' ) === '1' ) {
			if ( window.jQuery ) {
				window.jQuery( doc.body ).on( 'added_to_cart', openDrawer );
			}
			if ( doc.body.classList.contains( 'single-product' ) && $( '.woocommerce-message .wc-forward' ) ) {
				openDrawer();
			}
		}
	}

	doc.addEventListener( 'keydown', function ( event ) {
		if ( event.key !== 'Escape' ) { return; }
		if ( closeDrawer() ) { return; }
		if ( closeSearch() ) { searchToggle.focus(); return; }
		var openItem = nav && $( 'li.is-open', nav );
		if ( openItem && window.innerWidth >= 1024 ) {
			openItem.classList.remove( 'is-open' );
			var b = $( ':scope > .submenu-toggle', openItem );
			if ( b ) { b.setAttribute( 'aria-expanded', 'false' ); b.focus(); }
			return;
		}
		if ( nav && nav.classList.contains( 'is-open' ) ) { closeMenu(); toggle.focus(); }
	} );

	/* Before and after */
	$$( '.compare' ).forEach( function ( box ) {
		var range = $( '.compare-range', box );
		if ( ! range ) { return; }
		range.addEventListener( 'input', function () {
			box.style.setProperty( '--pos', range.value + '%' );
		} );
	} );

	/* Testimonials */
	$$( '.testimonials' ).forEach( function ( section ) {
		var track = $( '.carousel-track', section );
		var slides = $$( '.testimonial', section );
		var dots = $$( '.carousel-dots button', section );
		var index = 0;
		function go( next ) {
			index = ( next + slides.length ) % slides.length;
			track.scrollTo( { left: slides[ index ].offsetLeft - slides[ 0 ].offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' } );
			mark();
		}
		function mark() {
			dots.forEach( function ( dot, i ) {
				if ( i === index ) { dot.setAttribute( 'aria-current', 'true' ); } else { dot.removeAttribute( 'aria-current' ); }
			} );
		}
		if ( slides.length < 2 ) {
			$$( '.carousel-arrow, .carousel-dots', section ).forEach( function ( el ) { el.hidden = true; } );
			return;
		}
		$( '.carousel-prev', section ).addEventListener( 'click', function () { go( index - 1 ); } );
		$( '.carousel-next', section ).addEventListener( 'click', function () { go( index + 1 ); } );
		dots.forEach( function ( dot, i ) { dot.addEventListener( 'click', function () { go( i ); } ); } );
		var timer;
		track.addEventListener( 'scroll', function () {
			window.clearTimeout( timer );
			timer = window.setTimeout( function () {
				index = Math.round( track.scrollLeft / track.clientWidth );
				mark();
			}, 90 );
		}, { passive: true } );
	} );

	/* Quantity steppers */
	function addSteppers( root ) {
		$$( '.single-product form.cart .quantity, .woocommerce-cart-form .quantity', root ).forEach( function ( wrap ) {
			var input = $( 'input.qty', wrap );
			if ( ! input || input.type === 'hidden' || $( '.qty-step', wrap ) ) { return; }
			[ -1, 1 ].forEach( function ( dir ) {
				var b = doc.createElement( 'button' );
				b.type = 'button';
				b.className = 'qty-step';
				b.textContent = dir < 0 ? '−' : '+';
				b.setAttribute( 'aria-label', dir < 0 ? l10n.less : l10n.more );
				if ( dir < 0 ) { wrap.insertBefore( b, input ); } else { wrap.appendChild( b ); }
				b.addEventListener( 'click', function () {
					if ( dir < 0 ) { input.stepDown(); } else { input.stepUp(); }
					input.dispatchEvent( new Event( 'input', { bubbles: true } ) );
					input.dispatchEvent( new Event( 'change', { bubbles: true } ) );
				} );
			} );
		} );
	}
	addSteppers( doc );
	if ( window.jQuery ) {
		window.jQuery( doc.body ).on( 'updated_wc_div', function () { addSteppers( doc ); } );
	}

	/* Sticky buy bar and back to top */
	var sticky = $( '.sticky-buy' );
	var buyForm = $( '.single-product div.product .summary form.cart' );
	var backTop = $( '.back-to-top' );
	if ( sticky && buyForm ) {
		var button = $( '.sticky-add', sticky );
		button.addEventListener( 'click', function () {
			var submit = $( '.single_add_to_cart_button', buyForm );
			var simple = ! buyForm.classList.contains( 'variations_form' ) && ! buyForm.classList.contains( 'grouped_form' );
			if ( simple && submit ) {
				submit.click();
			} else {
				buyForm.scrollIntoView( { behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' } );
			}
		} );
	}
	function onScroll() {
		var y = window.scrollY;
		if ( backTop ) { backTop.classList.toggle( 'is-visible', y > 600 ); }
		if ( sticky && buyForm ) {
			var past = buyForm.getBoundingClientRect().bottom < 0;
			sticky.hidden = ! past;
			doc.body.classList.toggle( 'has-sticky-buy', past );
		}
	}
	window.addEventListener( 'scroll', onScroll, { passive: true } );
	onScroll();
}() );
