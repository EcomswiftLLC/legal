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
 /* short, honest reassurance where people hesitate */
 H+h('CustomerDetails.customerDetailsForm')+' div:has(> '+h('form-field-email')+')::after{content:"Your receipt and access are sent to this email.";grid-column:1/-1;display:block;margin-top:6px;font-size:12px;line-height:1.45;color:#5c5c5c}',
 H+h('CustomerDetailsStep.open')+'::after{content:"You are not charged yet. Payment is the next step.";display:block;text-align:center;font-size:12px;line-height:1.45;color:#5c5c5c;padding:10px 20px 0}',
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
 'html.es-co body:not(.device-mobile-optimized) #es-co-foot{margin-top:-16px}',
 '@media(pointer:coarse){html.es-co #es-co-foot a{min-height:44px}}'
].join('\n');
var NT='<span class="sr"> (opens in a new tab)</span>';
function link(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+NT+'</a>'}
var FOOT=link('https://wa.me/16312511767','Questions before you pay? Chat with us on WhatsApp')+'<div class="p"><span>© Ecom Swift LLC</span>'+link('/privacy-policy','Privacy')+link('/refund-policy','Refunds')+link('/terms-of-service','Terms')+'</div>';
function on(){return /^\/checkout(\/|$)/i.test(location.pathname)}
function tick(){
 var d=document.documentElement,y=on();
 d.classList.toggle('es-co',y);d.classList.toggle('es-co-nopromo',y);
 var f=document.getElementById('es-co-foot');
 if(!y){if(f)f.remove();return}
 if(!document.getElementById('es-co-style')){var s=document.createElement('style');s.id='es-co-style';s.textContent=CSS;(document.head||d).appendChild(s)}
 var x=document.querySelector(h('CheckoutAppDataHook.footer'));
 if(x&&(!f||f.parentNode!==x)){if(f)f.remove();f=document.createElement('div');f.id='es-co-foot';f.innerHTML=FOOT;x.appendChild(f)}
}
var t=0;function later(){if(!t)t=setTimeout(function(){t=0;tick()},100)}
try{new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
addEventListener('popstate',later);
tick();
})();
