/* Lean checkout for ecomswiftllc.com: no site menu or floating buttons, our own logo in the native
   checkout header, only the fields needed to pay, and a tighter layout on every screen size.
   Payment fields and buttons are Wix's own and are never touched. Everything is scoped to html.es-co. */
(function(){"use strict";
if(window.__esCo)return;window.__esCo=1;
var M='https://ecomswiftllc.github.io/legal/home/assets/es-mark3.png?v=3';
var H='html.es-co ';
function h(n){return '[data-hook="'+n+'"]'}
var CSS=[
 /* our menu, the site footer and floating buttons give way to the checkout */
 H+'#es-nav-host,'+H+'#ecs-fi,'+H+'#ecomswift-whatsapp-btn,'+H+'#QUICK_ACTION_BAR,'+H+'#BACK_TO_TOP_BUTTON{display:none!important}',
 H+'#PAGES_CONTAINER{padding-top:0!important}',
 H+'#SITE_HEADER{display:none!important}',
 /* native checkout header, shown again, with our mark */
 H+h('CheckoutAppDataHook.header')+','+H+h('CheckoutAppDataHook.header')+' *,'+H+'[data-hook^="StoreNameAndLogoDataHooks"],'+H+'[data-hook^="StoreNameAndLogoDataHooks"] *{visibility:visible!important}',
 H+h('StoreNameAndLogoDataHooks.storeName')+'{display:inline-flex!important;align-items:center;gap:10px;min-height:44px;text-decoration:none!important;color:#0a0a0a!important;font-weight:700}',
 H+h('StoreNameAndLogoDataHooks.storeName')+'::before{content:"";width:32px;height:32px;border-radius:8px;background:url('+M+') center/cover no-repeat;flex:none}',
 H+h('StoreNameAndLogoDataHooks.storeName')+' span{text-transform:none!important;letter-spacing:0!important}',
 H+h('StoreNameAndLogoDataHooks.root')+'{display:flex!important;align-items:center;width:100%;gap:12px}',
 H+h('StoreNameAndLogoDataHooks.title')+'{margin:0 0 0 auto!important;font-size:12px!important;font-weight:500!important;letter-spacing:.08em!important;color:#5c5c5c!important}',
 H+h('StoreNameAndLogoDataHooks.storeName')+':focus-visible{outline:2px solid #0a0a0a;outline-offset:3px;border-radius:6px}',
 /* only what is needed to pay: the optional phone number and the promo code link go */
 H+'div:has(> '+h('form-field-phone')+'){display:none!important}',
 'html.es-co.es-co-nopromo '+h('SummaryDataHooks.couponSectionInput')+',html.es-co.es-co-nopromo div:has(> '+h('SummaryDataHooks.couponSectionInput')+'){display:none!important}',
 /* sign-in becomes one quiet line */
 H+h('MemberInfoBox.root')+','+H+h('MemberInfoBox.root')+' '+h('card-container')+'{background:transparent!important;border:0!important;box-shadow:none!important;padding-left:0!important;padding-right:0!important}',
 H+h('MemberInfoBox.root')+'{padding-top:0!important;padding-bottom:0!important;min-height:0!important;font-size:13px}',
 /* short, useful note where people hesitate */
 H+h('CustomerDetails.customerDetailsForm')+' div:has(> '+h('form-field-email')+')::after{content:"Your receipt and access are sent to this email.";grid-column:1/-1;display:block;margin-top:6px;font-size:12px;line-height:1.45;color:#5c5c5c}',
 'html.es-co.es-co-gt '+h('CustomerDetails.customerDetailsForm')+' div:has(> '+h('form-field-email')+')::after{content:"Your receipt is sent to this email."}',
 /* one flow: no greyed-out next heading, no repeated footer badge */
 H+h('PaymentAndPlaceOrderDataHook.root')+':not(:has('+h('PaymentAndPlaceOrderDataHook.open')+')) '+h('PaymentAndPlaceOrderDataHook.header')+'{display:none!important}',
 H+h('InnerFooterDataHooks.secureCheckout')+'{display:none!important}',
 H+'div:has(> '+h('PlaceOrderTitleDataHook.subtitle')+'),'+H+h('PlaceOrderTitleDataHook.subtitle')+'{display:none!important}',
 /* trust points */
 H+'#es-co-trust{list-style:none;margin:22px 0 0;padding:16px 0 0;border-top:1px solid #e2e2e2;display:flex;flex-direction:column;gap:12px;width:100%;box-sizing:border-box;text-align:left}',
 'html.es-co body.device-mobile-optimized #es-co-trust{width:auto;margin:8px 20px 20px}',
 H+'#es-co-trust>li{display:grid;grid-template-columns:20px 1fr;column-gap:12px;align-items:start}',
 /* slim row of accepted payment brands, above the trust points */
 H+'#es-co-trust>li.es-co-pay{display:block;margin-bottom:4px}',
 H+'#es-co-pay{list-style:none;margin:0;padding:0;display:flex;gap:6px}',
 H+'#es-co-pay li{flex:0 1 40px;min-width:0;height:26px;box-sizing:border-box;border:1px solid #dcdcdc;border-radius:4px;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden}',
 H+'#es-co-pay img{display:block;width:100%;height:100%;object-fit:contain}',
 H+'#es-co-pay img[alt="Apple Pay"]{box-sizing:border-box;padding:3px 4px}',
 H+'#es-co-trust svg{width:20px;height:20px;color:#0a0a0a;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
 H+'#es-co-trust b{display:block;font-size:13px;line-height:1.45;font-weight:700;color:#0a0a0a}',
 H+'#es-co-trust span{display:block;font-size:12px;line-height:1.5;color:#5c5c5c}',
 H+'#es-co-trust a{color:#2b2b2b;text-decoration:underline;text-underline-offset:3px}',
 H+'#es-co-trust a:focus-visible{outline:2px solid #0a0a0a;outline-offset:2px;border-radius:2px}',
 H+'#es-co-trust .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}',
 /* express wallets: tighter, and two per row where there is room */
 H+h('ecw-payment-method-list')+'{row-gap:8px!important}',
 '@media(min-width:900px){html.es-co:not(.es-co-narrow) '+h('ecw-payment-method-list')+'{display:grid!important;grid-template-columns:1fr 1fr;column-gap:8px!important}html.es-co:not(.es-co-narrow) '+h('ecw-payment-method-list')+'>:first-child:nth-last-child(odd){grid-column:1/-1}}',
 /* billing address: pair the short fields */
 'html.es-co body.device-mobile-optimized '+h('BillingDetails.root')+' '+h('form-field-full_name')+' fieldset>div{flex-direction:row!important;flex-wrap:nowrap;align-items:flex-start;column-gap:12px}',
 'html.es-co body.device-mobile-optimized '+h('BillingDetails.root')+' '+h('form-field-full_name')+' fieldset>div>*{flex:1 1 0!important;min-width:0;column-gap:0!important}',
 H+h('BillingDetails.root')+' '+h('form-field-address')+' fieldset>div{flex-direction:row!important;flex-wrap:wrap;align-items:flex-start;column-gap:12px}',
 H+h('BillingDetails.root')+' '+h('form-field-address')+' fieldset>div>*{flex:1 1 100%!important;min-width:0;column-gap:0!important}',
 H+h('BillingDetails.root')+' '+h('form-field-address')+' fieldset>div>:has(> '+h('form-field-subdivision')+'),'+H+h('BillingDetails.root')+' '+h('form-field-address')+' fieldset>div>:has(> '+h('form-field-postalCode')+'){flex:1 1 calc(50% - 6px)!important}',
 /* narrow desktop windows: Wix keeps a 980px page here, so let it shrink and stack the two columns */
 '@media(max-width:979px){html.es-co body:not(.device-mobile-optimized) #site-root,html.es-co body:not(.device-mobile-optimized) #masterPage,html.es-co body:not(.device-mobile-optimized) #SITE_PAGES,html.es-co body:not(.device-mobile-optimized) #PAGES_CONTAINER,html.es-co body:not(.device-mobile-optimized) [id^="pageBackground_"],html.es-co body:not(.device-mobile-optimized) [id^="pageBackground_"] *,html.es-co body:not(.device-mobile-optimized) .wixui-page{min-width:0!important;width:100%!important}}',
 '@media(max-width:819px){html.es-co body:not(.device-mobile-optimized) div:has(> div > '+h('CheckoutAppDataHook.mainSection')+'){flex-direction:column!important;align-items:stretch!important}html.es-co body:not(.device-mobile-optimized) div:has(> div > '+h('CheckoutAppDataHook.mainSection')+')>div{width:100%!important;max-width:560px;margin-left:auto!important;margin-right:auto!important;flex:0 0 auto!important;box-sizing:border-box;border:0!important}html.es-co body:not(.device-mobile-optimized) div:has(> div > '+h('CheckoutAppDataHook.mainSection')+')>div:has('+h('CheckoutAppDataHook.summary')+'){order:-1}html.es-co body:not(.device-mobile-optimized) '+h('CheckoutAppDataHook.summary')+'{position:static!important}html.es-co body:not(.device-mobile-optimized) '+h('CheckoutAppDataHook.twoColumnViewSummary')+'{padding-left:0!important;padding-right:0!important;margin:0!important;width:100%!important;max-width:100%!important;box-sizing:border-box}}',
 /* footer: help and policies inside the checkout */
 H+'#es-co-foot{width:100%;box-sizing:border-box;padding:4px 20px calc(14px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;line-height:1.5;color:#5c5c5c;text-align:center}',
 H+'#es-co-foot a{display:inline-flex;align-items:center;min-height:36px;padding:0 6px;color:#2b2b2b;text-decoration:underline;text-underline-offset:3px}',
 H+'#es-co-foot a:focus-visible{outline:2px solid #0a0a0a;outline-offset:2px;border-radius:4px}',
 H+'#es-co-foot .p{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;column-gap:4px}',
 H+'#es-co-foot .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}',
 'html.es-co body:not(.device-mobile-optimized) #es-co-foot{margin-top:0;padding-top:14px}',
 '@media(pointer:coarse){html.es-co #es-co-foot a{min-height:44px}}'
].join('\n');
var NT='<span class="sr"> (opens in a new tab)</span>';
function link(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+NT+'</a>'}
var ADDON_REFUND='https://ecomswiftllc.github.io/legal/adobe-express/terms.html#refunds';
var FOOT='<div class="p"><span>© Ecom Swift LLC</span>'+link('/privacy-policy','Privacy')+link('/refund-policy','Refunds')+link('/terms-of-service','Terms')+'</div>';
function on(){return /^\/checkout(\/|$)/i.test(location.pathname)}
function ic(d){return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+d+'</svg>'}
var I={lock:ic('<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),
 down:ic('<path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14"/>'),
 store:ic('<path d="M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-5h4v5"/>'),
 loop:ic('<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v4.5h-4.500"/>'),
 mail:ic('<rect x="3.5" y="5.500" width="17" height="13" rx="2"/><path d="m4.500 7.500 7.500 6 7.500-6"/>'),
 shield:ic('<path d="M12 3.500 19 6v5.500c0 4.300-2.900 7.600-7 9-4.100-1.400-7-4.700-7-9V6z"/><path d="m9 12 2.200 2.200L15.500 10"/>')};
var WHAT={theme:[I.down,'Download right after payment','Free upgrades and lifetime support.'],
 setup:[I.store,'Your store is ready in 2–3 days','Our team contacts you by email or WhatsApp.'],
 sub:[I.loop,'Cancel anytime','Pro unlocks with the email you enter here.'],
 life:[I.mail,'One payment, no renewals','Pro unlocks with the email you enter here.'],
 other:[I.mail,'Confirmation by email','Your receipt arrives after you pay.']};
/* What is being bought: the order itself first, then the page the buyer came from. */
function kind(){
 var r=document.querySelector(h('CheckoutAppDataHook.root')),t=r?r.textContent:'';
 if(/until canceled/i.test(t))return 'sub';
 if(/one-time payment/i.test(t))return 'life';
 var n=[].map.call(document.querySelectorAll(h('LineItemDataHooks.Name')),function(e){return e.textContent}).join(' | ');
 if(/store setup|new store|build.{0,12}store from/i.test(n))return 'setup';
 if(/(shopify|wordpress) theme/i.test(n))return 'theme';
 if(n)return 'other';
 var k='';try{k=sessionStorage.getItem('es-kind')||''}catch(e){}
 return WHAT[k]?k:'other';
}
/* InvoiceOak, QuoteOak, ContractOak, MailOak and DocOak Pro have their own, longer refund window than the rest of the site. */
/* Phones keep the item names folded away, so the add-on also marks the checkout address. */
function oak(){var m=/[?&]esapp=(invoiceoak|quoteoak|contractoak|mailoak|docoak)(&|$)/.exec(location.search);if(m)return m[1];var r=document.querySelector(h('CheckoutAppDataHook.root'));var n=r&&/(InvoiceOak|QuoteOak|ContractOak|MailOak|DocOak)/i.exec(r.textContent);return n?n[1].toLowerCase():''}
/* These apps unlock by themselves where the buyer came from: Grammar Pro and Browser Tools Pro in the browser, the Adobe Express add-ons
   in their panel, Reviewly Pro, ReviewsFlow Pro and the Framer plugins in the app or plugin. The email is only the fallback. Answers where, or nothing for every other product. */
function unlocks(){
 var m=/[?&]esapp=(grammartool|toolspro|reviewlysq|reviewlyfr|reviewsflow|bundlesfr|badgesfr|sizefr|announcefr|chatfr|[a-z]+lark)(&|$)/.exec(location.search),r=document.querySelector(h('CheckoutAppDataHook.root')),t=r?r.textContent:'';
 if(m?/lark$/.test(m[1]):/(Menu|Code|Tag|Seat|Stub|Ink|Clip|Dot|Grid|Scrib)lark/.test(t))return 'in the add-on';
 if(m?m[1]==='reviewlysq':/Reviewly Pro for Squarespace/.test(t))return 'in the app';
 if(m?/^(reviewsflow|[a-z]+fr)$/.test(m[1]):/(ReviewsFlow Pro for WordPress|(Reviewly|Product Bundles|Trust Badges|Size Guide|Announcement Bar|Chat Button) Pro for Framer)/.test(t))return 'in the plugin';
 return m||/GrammarTool|Grammar Pro|Browser Tools Pro/.test(t)?'in your browser':'';
}
function row(i,b,sp){return '<li>'+i+'<div><b>'+b+'</b><span>'+sp+'</span></div></li>'}
/* Brands Wix reports as accepted here, with Wix's own icons. The third value marks wallets that
   only take one-time payments, so a subscription checkout leaves them out. */
var PB='https://wixmp-6613fa290e8c1ac70a0297b6.wixmp.com/payment-method-types/buyer/';
var PAY=[
 ['Visa','96061c72-767b-49b1-b4ad-5df65cb2b691_33_logo_large_rectangle_light_.svg'],
 ['Mastercard','9880a85b-48ec-4ae0-8526-5c6e4877ed57_38_logo_large_rectangle_light_.svg'],
 ['American Express','723423ab-3b29-4684-883f-e8cef2d68293_41_logo_large_rectangle_light_.svg'],
 ['Discover','b1fd2313-82d4-48b0-9721-920cbf504fa4_36_logo_large_rectangle_light_.svg'],
 ['PayPal','850b8046-dfd5-4a49-a88f-22509da560b3_65_logo_large_rectangle_light__.svg'],
 ['Apple Pay','b6489285-3606-4e03-b569-497d8591f6aa_48__.svg',1],
 ['Google Pay','3e591b16-b494-40a5-93a2-58e685f6f1cf_36_logo_large_rectangle_light_.svg',1]
];
function pay(k){return '<li class="es-co-pay"><ul id="es-co-pay" role="list" aria-label="Accepted payment methods">'+PAY.filter(function(p){return !(k==='sub'&&p[2])}).map(function(p){return '<li><img src="'+PB+p[1]+'" alt="'+p[0]+'" width="38" height="24"></li>'}).join('')+'</ul></li>'}
function trust(){
 /* A lifetime plan also reads "until canceled" in Wix, but it is a single payment with nothing to cancel. */
 var r=document.querySelector(h('CheckoutAppDataHook.root')),once=!!r&&/one-time payment of/i.test(r.textContent);
 var k=kind(),n=once&&k==='sub'?'life':k,w=WHAT[n],io=oak(),gt=io?'':unlocks(),one=gt&&n!=='sub'&&(n==='life'||/lifetime|, 90 days/i.test(r?r.textContent:'')),key=k+(once?'-once':'')+(io?'-'+io:'')+(gt?'-'+gt:'')+(one?'-one':'');
 document.documentElement.classList.toggle('es-co-gt',!!gt);
 if(io&&(n==='sub'||n==='life'))w=[w[0],w[1],'Use your Google account email: Pro unlocks with it.'];
 /* Phones hide what is being bought, so there the line promises neither a renewal nor a single payment. */
 if(gt)w=[n==='sub'?I.loop:I.mail,n==='sub'?'Cancel anytime':one?'One payment, no renewals':'Ready right after you pay','Pro unlocks by itself '+gt+'. Keep this email as your backup.'];
 /* on two columns they live inside Wix's sticky summary, so they stay put under the total while the form scrolls */
 var col=document.querySelector(h('CheckoutAppDataHook.twoColumnViewSummary'));
 var box=col?(col.querySelector(h('CheckoutAppDataHook.summary'))||col):document.querySelector(h('CheckoutAppDataHook.mainSection'));
 var u=document.getElementById('es-co-trust');
 if(!box){return}
 if(!u){u=document.createElement('ul');u.id='es-co-trust';u.setAttribute('aria-label','Before you pay')}
 if(u.getAttribute('data-k')!==key){u.setAttribute('data-k',key);u.innerHTML=pay(k)+row(I.lock,'Encrypted payment','Card details go straight to the payment provider.')+row(w[0],w[1],w[2])+(io?row(I.shield,'14-day full refund','Ask within 14 days of any charge. '+link('/'+io+'/terms#'+(io==='invoiceoak'||io==='mailoak'||io==='docoak'?'cancel':'plans'),'Refund terms')):gt==='in the add-on'?row(I.shield,'14-day refund cover','If Pro did not turn on or did not work as described. '+link(ADDON_REFUND,'Refund terms')):row(I.shield,'10-day refund cover','If your order is not delivered or you cannot access it. '+link('/refund-policy','Refund policy')));[].forEach.call(u.querySelectorAll('img'),function(m){m.onerror=function(){var l=m.parentNode;if(l)l.remove()}})}
 if(u.parentNode!==box||box.lastElementChild!==u)box.appendChild(u);
}
/* One flow: once the three details are in and the buyer has left the fields, open payment for them. */
var moved=false,wait=0;
function val(n){var e=document.querySelector(h('form-field-'+n)+' input');return e}
function advance(){
 wait=0;
 if(moved||!on()||!document.querySelector(h('CustomerDetailsStep.open')))return;
 var e=val('email'),f=val('first_name'),l=val('last_name'),b=document.querySelector(h('FormDetailsButtons.continue'));
 if(!e||!f||!l||!b||b.disabled)return;
 var a=document.activeElement;
 if(a===e||a===f||a===l||a===b||(a&&a.tagName==='IFRAME')||(a&&a.closest&&a.closest(h('FullFlow.expressCheckout')+','+h('MemberInfoBox.root'))))return;
 if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(e.value.trim())||!f.value.trim()||!l.value.trim())return;
 moved=true;b.click();
}
function soon(ev){
 var t=ev.target;if(!on()||!t||!t.closest||!t.closest(h('CustomerDetails.customerDetailsForm')))return;
 clearTimeout(wait);wait=setTimeout(advance,600);
}
document.addEventListener('focusout',soon,true);
document.addEventListener('change',soon,true);
/* Thank-you page: whoever bought Browser Tools Pro learns that nothing has to be typed anywhere. Every other order keeps Wix's own text. */
function thanks(){
 if(!/^\/thank-you-page(\/|$)/i.test(location.pathname)||document.getElementById('es-ty'))return;
 var r=document.querySelector(h('ThankYouPageAppDataHook.root')),s=r&&r.querySelector(h('HeaderDataHook.subtitle'));
 if(!s||!/Browser Tools Pro/.test(r.textContent))return;
 var p=s.cloneNode(false);p.removeAttribute('data-hook');p.id='es-ty';p.style.cssText='margin-top:8px;font-weight:600';
 p.textContent='Go back to the extension. Pro turns on there by itself.';s.parentNode.insertBefore(p,s.nextSibling);
}
function tick(){
 var d=document.documentElement,y=on();
 d.classList.toggle('es-co',y);d.classList.toggle('es-co-nopromo',y);
 var f=document.getElementById('es-co-foot');
 if(!y){if(f)f.remove();var u=document.getElementById('es-co-trust');if(u)u.remove();moved=false;thanks();return}
 if(!document.getElementById('es-co-style')){var s=document.createElement('style');s.id='es-co-style';s.textContent=CSS;(document.head||d).appendChild(s)}
 var x=document.querySelector(h('CheckoutAppDataHook.footer'));
 if(x&&(!f||f.parentNode!==x)){if(f)f.remove();f=document.createElement('div');f.id='es-co-foot';f.innerHTML=FOOT;x.appendChild(f)}
 /* The Adobe Express add-ons have their own refund terms, so the bottom link opens those too. */
 var rl=f&&f.querySelectorAll('a')[1],ru=!oak()&&unlocks()==='in the add-on'?ADDON_REFUND:'/refund-policy';
 if(rl&&rl.getAttribute('href')!==ru)rl.setAttribute('href',ru);
 trust();
}
var t=0;function later(){if(!t)t=setTimeout(function(){t=0;tick()},100)}
try{new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
addEventListener('popstate',later);
tick();
})();
