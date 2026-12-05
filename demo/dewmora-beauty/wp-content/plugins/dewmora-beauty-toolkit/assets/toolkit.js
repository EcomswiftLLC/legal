( function () {
	'use strict';

	var doc = document;
	var cfg = window.dewmoraToolkit || {};
	var KEY = 'dewmora-wishlist';
	function $( sel, root ) { return ( root || doc ).querySelector( sel ); }
	function $$( sel, root ) { return Array.prototype.slice.call( ( root || doc ).querySelectorAll( sel ) ); }

	/* ---------- Quantity offers ---------- */
	$$( '.dewmora-offers' ).forEach( function ( box ) {
		var form = box.closest( 'form.cart' );
		if ( ! form ) { return; }
		function input() { return $( 'input.qty', form ); }
		function pick() {
			var chosen = $( 'input[name="dewmora_offer"]:checked', box );
			var qty = input();
			if ( chosen && qty ) { qty.value = chosen.value; }
		}
		function follow() {
			var qty = input();
			if ( ! qty ) { return; }
			var best = null;
			$$( 'input[name="dewmora_offer"]', box ).forEach( function ( radio ) {
				if ( Number( qty.value ) >= Number( radio.value ) ) { best = radio; }
			} );
			if ( best ) { best.checked = true; }
		}
		box.addEventListener( 'change', pick );
		form.addEventListener( 'input', function ( event ) {
			if ( event.target.classList.contains( 'qty' ) ) { follow(); }
		} );
		if ( window.jQuery && form.classList.contains( 'variations_form' ) ) {
			window.jQuery( form ).on( 'found_variation', function ( event, variation ) {
				$( '.offer-list', box ).innerHTML = variation.dewmora_offers || '';
				box.hidden = ! variation.dewmora_offers;
				follow();
			} ).on( 'reset_data', function () { box.hidden = true; } );
		}
		follow();
	} );

	/* ---------- Cookies settings ---------- */
	doc.addEventListener( 'click', function ( event ) {
		var button = event.target.closest( '.dewmora-clear-saved' );
		if ( ! button ) { return; }
		try {
			window.localStorage.removeItem( KEY );
			Object.keys( window.sessionStorage ).forEach( function ( key ) {
				if ( 0 === key.indexOf( 'dewmora-announce-' ) ) { window.sessionStorage.removeItem( key ); }
			} );
		} catch ( e ) {}
		paint();
		var note = button.closest( '.dewmora-cookie-settings' ).querySelector( '.dewmora-cleared' );
		note.textContent = note.getAttribute( 'data-done' );
	} );

	/* ---------- Wishlist ---------- */
	function read() {
		try { return JSON.parse( window.localStorage.getItem( KEY ) ) || []; } catch ( e ) { return []; }
	}
	function write( list ) {
		try { window.localStorage.setItem( KEY, JSON.stringify( list ) ); } catch ( e ) {}
	}
	function paint() {
		var list = read();
		$$( '.wish-button' ).forEach( function ( button ) {
			var on = list.indexOf( Number( button.getAttribute( 'data-wish' ) ) ) > -1;
			var name = button.getAttribute( 'data-name' );
			button.setAttribute( 'aria-pressed', on ? 'true' : 'false' );
			button.setAttribute( 'aria-label', ( on ? cfg.remove : cfg.add ).replace( '%s', name ) );
		} );
		$$( '.wish-count' ).forEach( function ( count ) {
			count.textContent = list.length;
			count.hidden = ! list.length;
		} );
	}
	function toggle( id ) {
		var list = read();
		var at = list.indexOf( id );
		if ( at > -1 ) { list.splice( at, 1 ); } else { list.push( id ); }
		write( list );
		paint();
	}
	doc.addEventListener( 'click', function ( event ) {
		var button = event.target.closest( '.wish-button' );
		if ( button ) {
			event.preventDefault();
			toggle( Number( button.getAttribute( 'data-wish' ) ) );
		}
	} );

	function el( tag, cls, text ) {
		var node = doc.createElement( tag );
		if ( cls ) { node.className = cls; }
		if ( text ) { node.textContent = text; }
		return node;
	}
	function decode( html ) {
		var t = doc.createElement( 'textarea' );
		t.innerHTML = html;
		return t.value;
	}
	function money( prices ) {
		var minor = prices.currency_minor_unit;
		var parts = ( Number( prices.price ) / Math.pow( 10, minor ) ).toFixed( minor ).split( '.' );
		parts[ 0 ] = parts[ 0 ].replace( /\B(?=(\d{3})+(?!\d))/g, prices.currency_thousand_separator );
		return decode( prices.currency_prefix ) + parts.join( prices.currency_decimal_separator ) + decode( prices.currency_suffix );
	}
	var page = $( '.dewmora-wishlist' );
	function render() {
		var items = $( '.wishlist-items', page );
		var empty = $( '.wishlist-empty', page );
		var list = read();
		function none() { items.hidden = true; empty.hidden = false; }
		if ( ! list.length ) { none(); return; }
		var url = new URL( cfg.productsUrl, window.location.href );
		url.searchParams.set( 'include', list.join( ',' ) );
		url.searchParams.set( 'per_page', '100' );
		window.fetch( url ).then( function ( r ) {
			if ( ! r.ok ) { throw new Error( r.status ); }
			return r.json();
		} ).then( function ( products ) {
			items.textContent = '';
			if ( ! products.length ) { none(); return; }
			products.forEach( function ( p ) {
				var li = el( 'li' );
				if ( p.images[ 0 ] ) {
					var img = el( 'img' );
					img.src = p.images[ 0 ].thumbnail;
					img.alt = '';
					li.appendChild( img );
				}
				var info = el( 'div' );
				var link = el( 'a', 'wishlist-name', decode( p.name ) );
				link.href = p.permalink;
				info.appendChild( link );
				info.appendChild( el( 'span', 'wishlist-price', money( p.prices ) ) );
				li.appendChild( info );
				var view = el( 'a', 'button', cfg.view );
				view.href = p.permalink;
				view.setAttribute( 'aria-label', cfg.view + ': ' + decode( p.name ) );
				li.appendChild( view );
				var remove = el( 'button', 'wishlist-remove', cfg.removeShort );
				remove.type = 'button';
				remove.setAttribute( 'aria-label', cfg.remove.replace( '%s', decode( p.name ) ) );
				remove.addEventListener( 'click', function () { toggle( p.id ); render(); } );
				li.appendChild( remove );
				items.appendChild( li );
			} );
			items.hidden = false;
			empty.hidden = true;
		} ).catch( function () {
			items.textContent = '';
			items.appendChild( el( 'li', '', cfg.error ) );
			items.hidden = false;
		} );
	}
	if ( page ) { render(); }
	paint();
	if ( window.jQuery ) { window.jQuery( doc.body ).on( 'wc_fragments_refreshed updated_wc_div', paint ); }
}() );
