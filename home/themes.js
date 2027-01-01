(function () {
"use strict";
/* Ecom Swift LLC - /shopify-themes shop page. The native Wix page holds the same copy as real text for search engines; this script draws the page. */
if (window.__esThemes) return;
var P = location.pathname.replace(/\/+$/, "").toLowerCase();
var PRE = /^\/product-page\/(footlight|ourlet|vyvora|luxora|velora|regent|goldhound|pawelite|vitazen|lumara|rosewood|hearthmere|ironvale)-shopify-theme$/;
var WPRE = /^\/product-page\/(hollin-cane|dewmora-beauty|aurelle|vyvora)-wordpress-theme$/;
var WP = P === "/wordpress-themes" || WPRE.test(P);
if (P !== "/shopify-themes" && !PRE.test(P) && !WP) return;
window.__esThemes = 1;
var VER = 2;
var IMG = "https://ecomswiftllc.github.io/legal/home/themes/";
/*DATA*/
/* Per theme: id, name, font, niche, tagline, forWho, features[], facts[[k,v]], price, buy, docs, demo {url,password} (optional, hides the See demo button when absent),
   stage (dark|paper|volt, the colour behind the screenshots), shots[] (kept for search data), gallery[] {src, th, w, h, label, alt, fit "phone" for phone screenshots}. */
var DATA = {
  title: "Shopify themes: premium themes for online stores | Ecom Swift LLC",
  kicker: "Shopify themes",
  h1: "A Shopify theme made for what you sell",
  sub: "Original Online Store 2.0 themes, each designed around a niche. Pay once and download straight away, or let our team set your store up for you.",
  quick: ["$49.99 per theme, paid once", "Download straight after checkout", "One license covers one store", "Free upgrades & lifetime support"],
  themes: [
    {
      id: "ironvale", name: "Ironvale", font: "ironvale", price: "49.99",
      niche: "For gym gear, supplement and fitness stores",
      title: "Ironvale Shopify theme for gym gear, supplement and fitness stores",
      tagline: "A dark, red and gold theme for stores that sell strength gear and supplements, with mega menus, filterable collections and bundles built in.",
      forWho: "Gym equipment, supplement, activewear and fitness brands that want a bold storefront with a photo hero, category tiles, a Build your stack bundle and product pages that can offer Buy 2 and Buy 3 savings.",
      features: [
        "A home page built to sell: photo hero, category tiles with two offer banners, best sellers, a Build your stack bundle, review cards, a newsletter and a value strip",
        "Mega menus with link columns, picture features and collection tiles, built from your Shopify menu",
        "Collection pages with a photo banner, filters, sorting, quick view and add to cart on every card",
        "Product page with size buttons, built-in quantity breaks (Buy 1, 2 and 3), a bundle block, delivery notes and reviews",
        "Slide-out cart drawer with a free shipping bar, and search suggestions as you type",
        "Blog, article, about, FAQ, contact, gift card, 404 and password pages",
        "Edit images, text, colors and sections in the theme editor. No footer credit, and an install guide PDF is included"
      ],
      facts: [["Version", "1.0.0"], ["Install guide", "PDF"], ["Bundles", "Built in"]],
      buy: "/product-page/ironvale-shopify-theme", docs: "",
      demo: { url: "https://dont-edit16.myshopify.com/", password: "yohcla" },
      stage: "dark",
      shots: [{ label: "Ironvale", desktop: "ironvale-devices.jpg", dw: 1600, dh: 1200, mobile: "ironvale-mobile.jpg", mw: 1600, mh: 1200,
        alt: "Ironvale theme on a laptop, a tablet and a phone.",
        malt: "Ironvale layouts on three phones." }],
      gallery: [
        { src: "ironvale-devices.jpg", th: "t-ironvale-devices.jpg", w: 1600, h: 1200, label: "All devices", alt: "Ironvale theme on a laptop, a tablet and a phone, with a dark gym hero and red accents." },
        { src: "ironvale-full-home.jpg", th: "t-ironvale-full-home.jpg", w: 1600, h: 1200, label: "Full home page", alt: "Ironvale whole home page on desktop, from the header to the footer." },
        { src: "ironvale-menu.jpg", th: "t-ironvale-menu.jpg", w: 1600, h: 1200, label: "Mega menus", alt: "Ironvale Shop and Collections mega menus." },
        { src: "ironvale-product.jpg", th: "t-ironvale-product.jpg", w: 1600, h: 1200, label: "Product page and quantity breaks", alt: "Ironvale product page with Buy 1, 2 and 3 quantity breaks on desktop and phone." },
        { src: "ironvale-pages.jpg", th: "t-ironvale-pages.jpg", w: 1600, h: 1200, label: "Collection page", alt: "Ironvale collection page with a photo banner and filters." },
        { src: "ironvale-cart.jpg", th: "t-ironvale-cart.jpg", w: 1600, h: 1200, label: "Cart drawer", alt: "Ironvale slide-out cart with a free shipping bar." },
        { src: "ironvale-mobile.jpg", th: "t-ironvale-mobile.jpg", w: 1600, h: 1200, label: "Phone layouts", alt: "Ironvale home, collection and product pages on three phones." }
      ]
    },
    {
      id: "hearthmere", name: "Hearthmere", font: "hearthmere", price: "49.99",
      niche: "For grill, outdoor living and holiday stores",
      title: "Hearthmere Shopify theme for grill, fire pit and holiday stores",
      tagline: "A warm navy, cranberry and amber theme for stores that sell grills, fire pits, holiday decor and gifts, with quantity breaks built into the product page.",
      forWho: "Grill, fire pit, outdoor living, holiday decor and gift brands that want a warm evening storefront with arched category tiles, a shop-the-set block and a product page that can offer Buy 2 and Buy 3 savings.",
      features: [
        "A home page built for gathering: photo hero, four arched category tiles, best sellers, a holiday row, a shop-the-set block, an evening banner, a comparison table, photo reviews and a newsletter",
        "Built-in quantity breaks on the product page (Buy 1, 2 and 3), set up with a product metafield and matching Shopify automatic discounts",
        "Product page with a thumbnail gallery, size buttons, delivery and returns notes, care details and suggested products",
        "Slide-out cart drawer with a free shipping bar, predictive search, quick add, collection filters and sorting, and a wishlist page",
        "Blog, article, about, FAQ, contact, gift card, 404 and password pages",
        "Tested at 360, 390, 768 and 1024 pixels wide, theme check clean and accessibility checked",
        "Edit images, text, colors and sections in the theme editor. No footer credit, and an install guide PDF is included"
      ],
      facts: [["Version", "1.0.0"], ["Install guide", "PDF"], ["Quantity breaks", "Built in"]],
      buy: "/product-page/hearthmere-shopify-theme", docs: "",
      demo: { url: "https://dont-edit15.myshopify.com/", password: "gldrow" },
      stage: "dark",
      shots: [{ label: "Hearthmere", desktop: "hearthmere-devices.jpg", dw: 1600, dh: 1200, mobile: "hearthmere-mobile.jpg", mw: 1600, mh: 1200,
        alt: "Hearthmere theme on a laptop, a tablet and a phone.",
        malt: "Hearthmere layouts on three phones." }],
      gallery: [
        { src: "hearthmere-devices.jpg", th: "t-hearthmere-devices.jpg", w: 1600, h: 1200, label: "All devices", alt: "Hearthmere theme on a laptop, a tablet and a phone, with a candlelit dinner hero and arched category tiles." },
        { src: "hearthmere-full-home.jpg", th: "t-hearthmere-full-home.jpg", w: 1600, h: 1200, label: "Full home page", alt: "Hearthmere whole home page on desktop, from the header to the footer." },
        { src: "hearthmere-product.jpg", th: "t-hearthmere-product.jpg", w: 1600, h: 1200, label: "Product page and quantity breaks", alt: "Hearthmere product page with Buy 1, 2 and 3 quantity breaks on desktop and phone." },
        { src: "hearthmere-pages.jpg", th: "t-hearthmere-pages.jpg", w: 1600, h: 1200, label: "Collection page", alt: "Hearthmere collection page with a banner, filters and quick add." },
        { src: "hearthmere-cart.jpg", th: "t-hearthmere-cart.jpg", w: 1600, h: 1200, label: "Cart drawer", alt: "Hearthmere slide-out cart with a free shipping bar and savings." },
        { src: "hearthmere-mobile.jpg", th: "t-hearthmere-mobile.jpg", w: 1600, h: 1200, label: "Phone layouts", alt: "Hearthmere home, collection and product pages on three phones." }
      ]
    },
    {
      id: "rosewood", name: "Rosewood", font: "rosewood", price: "49.99",
      niche: "For beauty and skincare stores",
      title: "Rosewood Shopify theme for beauty and skincare stores",
      tagline: "A soft rose and plum theme for beauty brands, with a portrait hero in a halo, round category tiles and bundle offers on the product page.",
      forWho: "Skincare, makeup, hair care and fragrance brands that want a soft, premium storefront with a portrait hero, category tiles, a promo band and a product page that can show quantity breaks and complete-the-ritual add-ons.",
      features: [
        "Nine ready home and product sections: hero slider with a portrait and halo, category tiles, best sellers, perks row, promo band, care rituals, journal, reviews and newsletter",
        "Product page with a zoom gallery, color swatches shown once, trust notes, a reviews section and a place for bundle offers. Works with the free Sleek Bundles Upsell app for quantity breaks and complete-the-ritual add-ons. The theme also works without it",
        "Slide-out cart drawer, predictive search, collection filters and sorting, and a wishlist page",
        "Blog, article, about, FAQ, contact, gift card, 404 and password pages",
        "Tested at 360, 390, 768 and 1024 pixels wide, theme check clean and accessibility checked",
        "Edit, reorder or remove sections in the theme editor. No footer credit, and an install guide PDF is included"
      ],
      facts: [["Version", "1.0.0"], ["Install guide", "PDF"], ["Bundles", "Sleek Bundles Upsell ready (optional)"]],
      buy: "/product-page/rosewood-shopify-theme", docs: "",
      demo: { url: "https://dont-edit14.myshopify.com/", password: "petals" },
      stage: "paper",
      shots: [{ label: "Rosewood", desktop: "rosewood-devices.jpg", dw: 1600, dh: 1200, mobile: "rosewood-mobile.jpg", mw: 1600, mh: 1200,
        alt: "Rosewood theme on a laptop, a tablet and a phone.",
        malt: "Rosewood layouts on three phones." }],
      gallery: [
        { src: "rosewood-devices.jpg", th: "t-rosewood-devices.jpg", w: 1600, h: 1200, label: "All devices", alt: "Rosewood theme on a laptop, a tablet and a phone, with a portrait hero and round category tiles." },
        { src: "rosewood-full-home.jpg", th: "t-rosewood-full-home.jpg", w: 1600, h: 1200, label: "Full home page", alt: "Rosewood whole home page on desktop, from the header to the footer." },
        { src: "rosewood-product.jpg", th: "t-rosewood-product.jpg", w: 1600, h: 1200, label: "Product page and bundles", alt: "Rosewood product page with quantity break bundle offers and color swatches." },
        { src: "rosewood-pages.jpg", th: "t-rosewood-pages.jpg", w: 1600, h: 1200, label: "Shop pages", alt: "Rosewood collection page and product page on desktop." },
        { src: "rosewood-mobile.jpg", th: "t-rosewood-mobile.jpg", w: 1600, h: 1200, label: "Phone layouts", alt: "Rosewood home, collection and product pages on three phones." }
      ]
    },
    {
      id: "lumara", name: "Lumara", font: "lumara", price: "49.99",
      niche: "For beauty and skincare stores",
      title: "Lumara Shopify theme for beauty and skincare stores",
      tagline: "An orchid and plum theme for beauty brands, with a mega menu, a champagne gold accent and a compact place for bundle offers on the product page.",
      forWho: "Skincare, makeup, hair care and fragrance brands that want a soft, premium storefront with a photo hero, category tiles, a promo banner and a product page that can show bundle deals.",
      features: [
        "Mega menu on every menu item that has sub-links: collection picture tiles or columns and a featured picture panel, built from your normal Shopify menu",
        "Home page sections: transparent header over a hero banner, trust strip, category tiles, featured products with quick add, split promo banner, testimonials carousel and newsletter band, with a soft scroll animation that switches off for visitors who ask for reduced motion",
        "Product page with a 4:5 gallery with hover zoom, option pills, delivery estimate, low-stock text, trust badges, tabs, sticky Add to Cart bar and related products, plus compact one-line bundle tiers when you use the free Sleek Bundles app (our app). The theme works without it",
        "Slide-out cart drawer with a free shipping progress bar and product suggestions, predictive search, collection filters and sorting",
        "Blog, article, contact, gift card, customer account, 404 and password pages",
        "Edit, reorder or remove sections in the theme editor. Every claim, promo text and code is a setting you control"
      ],
      facts: [["Version", "1.1.0"], ["Guide", "Merchant guide with install steps"], ["Bundles", "Sleek Bundles ready (optional)"]],
      buy: "/product-page/lumara-shopify-theme", docs: "",
      demo: { url: "https://dont-edit13-fguwfrbc.myshopify.com/", password: "unewta" },
      stage: "paper",
      shots: [{ label: "Lumara", desktop: "lumara-11-cover.jpg", dw: 1600, dh: 1200, mobile: "lumara-11-mobile.jpg", mw: 1600, mh: 1200,
        alt: "Lumara theme on a laptop and a phone.",
        malt: "Lumara layouts on four phones." }],
      gallery: [
        { src: "lumara-11-cover.jpg", th: "t-lumara-11-cover.jpg", w: 1600, h: 1200, label: "Overview", alt: "Lumara theme on a laptop and a phone, with the home page hero and a row of products." },
        { src: "lumara-11-home.jpg", th: "t-lumara-11-home.jpg", w: 1600, h: 1200, label: "Home page", alt: "Lumara home page on desktop and mobile with a hero banner and featured products." },
        { src: "lumara-11-product.jpg", th: "t-lumara-11-product.jpg", w: 1600, h: 1200, label: "Product page and bundles", alt: "Lumara product page with a zoom gallery and compact bundle offers." },
        { src: "lumara-11-menu.jpg", th: "t-lumara-11-menu.jpg", w: 1600, h: 1200, label: "Mega menu", alt: "Lumara mega menu with collection pictures and a featured panel." },
        { src: "lumara-11-cart.jpg", th: "t-lumara-11-cart.jpg", w: 1600, h: 1200, label: "Cart drawer", alt: "Lumara cart drawer with a free shipping progress bar and product suggestions." },
        { src: "lumara-11-mobile.jpg", th: "t-lumara-11-mobile.jpg", w: 1600, h: 1200, label: "Phone layouts", alt: "Lumara layouts on four phones." }
      ]
    },
    {
      id: "vitazen", name: "VitaZen", font: "vitazen", price: "49.99",
      niche: "For supplement and wellness brands",
      title: "VitaZen Shopify theme for supplement and wellness stores",
      tagline: "A soft sage and cream theme for supplement brands, with a goal quiz and bundle offers on the product page.",
      forWho: "Supplement, vitamin and wellness brands that want a calm, natural storefront that helps shoppers pick by goal and buy more than one bottle.",
      features: [
        "Home page sections: product hero, promise strip, wellness goals with a short quiz, category tiles, brand story, review slider and email signup",
        "Product page with size picker, 1, 2 and 3 bottle packs, frequently bought together, sticky Add to Cart, ingredient and usage rows and questions",
        "Pack savings show once you create the matching automatic discount in Shopify, or use our free Sleek Bundles app",
        "Slide-out cart drawer with a free shipping message, search suggestions, collection filters and sorting",
        "Cart, search, blog and article, about, wellness guide, contact, wishlist, 404, password and gift card pages",
        "Edit, reorder or remove sections in the theme editor. Images, text and colors are settings"
      ],
      facts: [["Version", "1.0.0"], ["Starter catalog", "11 products"], ["Install guide", "PDF"]],
      buy: "/product-page/vitazen-shopify-theme", docs: "",
      demo: { url: "https://dont-edit11.myshopify.com/", password: "leonaw" },
      stage: "paper",
      shots: [{ label: "VitaZen", desktop: "vitazen-devices.jpg", dw: 1600, dh: 1200, mobile: "vitazen-mobile.jpg", mw: 1600, mh: 1200,
        alt: "VitaZen theme on a laptop, a tablet and a phone.",
        malt: "VitaZen layouts on a tablet and phones." }],
      gallery: [
        { src: "vitazen-devices.jpg", th: "t-vitazen-devices.jpg", w: 1600, h: 1200, label: "All devices", alt: "VitaZen theme on a laptop, a tablet and a phone." },
        { src: "vitazen-full-home.jpg", th: "t-vitazen-full-home.jpg", w: 1600, h: 1200, label: "Full home page", alt: "VitaZen whole home page on desktop, from the header to the footer." },
        { src: "vitazen-goals.jpg", th: "t-vitazen-goals.jpg", w: 1600, h: 1200, label: "Goals and brand story", alt: "VitaZen wellness goal cards and brand story section." },
        { src: "vitazen-product.jpg", th: "t-vitazen-product.jpg", w: 1600, h: 1200, label: "Product page", alt: "VitaZen supplement product page with pack options." },
        { src: "vitazen-collection.jpg", th: "t-vitazen-collection.jpg", w: 1600, h: 1200, label: "Collection page", alt: "VitaZen collection page with supplement products." },
        { src: "vitazen-pages.jpg", th: "t-vitazen-pages.jpg", w: 1600, h: 1200, label: "More pages", alt: "VitaZen cart, journal and other store pages." },
        { src: "vitazen-mobile.jpg", th: "t-vitazen-mobile.jpg", w: 1600, h: 1200, label: "Tablet and phone", alt: "VitaZen layouts on a tablet and phones." }
      ]
    },
    {
      id: "pawelite", name: "PawElite", font: "pawelite", price: "49.99",
      niche: "For pet stores",
      title: "PawElite Shopify theme for pet stores",
      tagline: "A dark, warm theme for pet supply brands, with a photo hero, six pet category cards and a boutique product grid.",
      forWho: "Pet supply and pet lifestyle brands that want a premium storefront with a wide photo hero, category cards for each kind of animal, a seasonal offer banner and a featured collection.",
      features: [
        "Home page sections: photo hero with promise blocks, six pet category cards, seasonal offer banner, featured collection with Add to Cart, video feature with service promises and email signup",
        "Product page with size buttons, quantity, trust row, collapsible details, a questions section and related products",
        "A place on the product page for a quantity breaks app such as the free Sleek Bundles app, installed separately",
        "Slide-out cart drawer, search suggestions, collection filters and sorting, and quick add on product cards",
        "Cart, search, blog and article, contact, gift card, 404 and password pages",
        "Edit, reorder or remove sections in the theme editor. Colors, fonts, logo and menus are settings"
      ],
      facts: [["Version", "1.0.0"], ["Online guide", "Documentation page"], ["Platform", "Online Store 2.0"]],
      buy: "/product-page/pawelite-shopify-theme", docs: "/pawelite-documentation",
      demo: { url: "https://dont-edit7-n2ym01zj.myshopify.com/", password: "skeent" },
      stage: "dark",
      shots: [{ label: "PawElite", desktop: "pawelite-devices.jpg?v=2", dw: 1600, dh: 1200, mobile: "pawelite-mobile.jpg", mw: 1600, mh: 1200,
        alt: "PawElite theme on a laptop, a tablet and a phone.",
        malt: "PawElite layouts on a tablet and three phones." }],
      gallery: [
        { src: "pawelite-devices.jpg?v=2", th: "t-pawelite-devices.jpg?v=2", w: 1600, h: 1200, label: "All devices", alt: "PawElite theme on a laptop, a tablet and a phone." },
        { src: "pawelite-full-home.jpg", th: "t-pawelite-full-home.jpg", w: 1600, h: 1200, label: "Full home page", alt: "PawElite whole home page on desktop, from the header to the footer, shown in columns read left to right." },
        { src: "pawelite-featured.jpg", th: "t-pawelite-featured.jpg", w: 1600, h: 1200, label: "Categories and top picks", alt: "PawElite pet category cards and a featured collection of five products." },
        { src: "pawelite-product.jpg", th: "t-pawelite-product.jpg", w: 1600, h: 1200, label: "Product page", alt: "PawElite product page for a pet bed on desktop and phone." },
        { src: "pawelite-bundle.jpg", th: "t-pawelite-bundle.jpg", w: 1600, h: 1200, label: "Quantity breaks (Sleek Bundles app)", alt: "Quantity break tiers in dark and gold on a PawElite product page, added with the free Sleek Bundles app." },
        { src: "pawelite-collection.jpg", th: "t-pawelite-collection.jpg", w: 1600, h: 1200, label: "Collection page", alt: "PawElite collection page with filters, sorting and a grid of pet products." },
        { src: "pawelite-pages.jpg", th: "t-pawelite-pages.jpg", w: 1600, h: 1200, label: "More pages", alt: "PawElite contact page, product details with questions, and the video feature." },
        { src: "pawelite-mobile.jpg", th: "t-pawelite-mobile.jpg", w: 1600, h: 1200, label: "Tablet and phone", alt: "PawElite layouts on a tablet and three phones." }
      ]
    },
    {
      id: "goldhound", name: "Goldhound", font: "goldhound", price: "49.99",
      niche: "For dog and pet stores",
      title: "Goldhound Shopify theme for dog and pet stores",
      tagline: "A black and gold theme for dog brands, with category cards and a boutique product grid.",
      forWho: "Dog and pet brands that want a premium storefront with a wide photo hero, category cards, a featured collection and a brand story.",
      features: [
        "Home page sections: photo hero, category cards, promise strip, featured collection with Add to Cart, brand story banner, customer quote slider and email signup",
        "Product page with size and color picker, size guide, sticky Add to Cart, collapsible description and related products",
        "Slide-out cart drawer with a free shipping message, search suggestions, collection filters and sorting",
        "Quick add and a wishlist heart on product cards, with no extra app",
        "Cart, search, blog and article, contact, wishlist, 404, password and gift card pages",
        "Edit, reorder or remove sections in the theme editor. Images, text and colors are settings"
      ],
      facts: [["Version", "1.0.0"], ["Starter catalog", "8 products"], ["Install guide", "6-page PDF"]],
      buy: "/product-page/goldhound-shopify-theme", docs: "",
      demo: { url: "https://dont-edit10.myshopify.com/", password: "bushaw" },
      stage: "paper",
      shots: [{ label: "Goldhound", desktop: "goldhound-devices.jpg", dw: 1600, dh: 1200, mobile: "goldhound-mobile.jpg", mw: 1600, mh: 1200,
        alt: "Goldhound theme on a laptop, a tablet and a phone.",
        malt: "Goldhound layouts on a tablet and three phones." }],
      gallery: [
        { src: "goldhound-devices.jpg", th: "t-goldhound-devices.jpg", w: 1600, h: 1200, label: "All devices", alt: "Goldhound theme on a laptop, a tablet and a phone." },
        { src: "goldhound-full-home.jpg", th: "t-goldhound-full-home.jpg", w: 1600, h: 1200, label: "Full home page", alt: "Goldhound whole home page on desktop, from the header to the footer." },
        { src: "goldhound-featured.jpg", th: "t-goldhound-featured.jpg", w: 1600, h: 1200, label: "Featured collection", alt: "Goldhound category cards and featured dog products." },
        { src: "goldhound-product.jpg", th: "t-goldhound-product.jpg", w: 1600, h: 1200, label: "Product page", alt: "Goldhound dog harness product page on desktop and phone." },
        { src: "goldhound-live-bundle.jpg", th: "t-goldhound-live-bundle.jpg", w: 1200, h: 900, label: "Quantity breaks (Sleek Bundles app)", alt: "Quantity break tiers in black and gold on a Goldhound product page, added with the free Sleek Bundles app." },
        { src: "goldhound-collection.jpg", th: "t-goldhound-collection.jpg", w: 1600, h: 1200, label: "Collection page", alt: "Goldhound collection page with eight dog products." },
        { src: "goldhound-cart.jpg", th: "t-goldhound-cart.jpg", w: 1600, h: 1200, label: "Cart drawer", alt: "Goldhound slide-out cart with a free shipping message." },
        { src: "goldhound-story.jpg", th: "t-goldhound-story.jpg", w: 1600, h: 1200, label: "Brand story", alt: "Goldhound brand story banner and customer quote slider." },
        { src: "goldhound-pages.jpg", th: "t-goldhound-pages.jpg", w: 1600, h: 1200, label: "More pages", alt: "Goldhound cart, journal and contact pages." },
        { src: "goldhound-mobile.jpg", th: "t-goldhound-mobile.jpg", w: 1600, h: 1200, label: "Tablet and phone", alt: "Goldhound layouts on a tablet and three phones." }
      ]
    },
    {
      id: "regent", name: "Regent", font: "regent", price: "49.99",
      niche: "For clothing brands",
      title: "Regent dark Shopify theme for clothing brands",
      tagline: "A dark, editorial theme for apparel brands with a short, focused range.",
      forWho: "Apparel and lifestyle brands with a small range that want a calm, dark storefront with a wide hero, a boxed product grid and quantity offers on the product page.",
      features: [
        "Home page sections: hero with the photo on the right, promise strip, boxed product grid with a tagline and Add to Cart, lifestyle banner, values strip and newsletter band",
        "Star ratings under product titles on product cards, from your review app. A product without a rating shows none",
        "Product page with color and size picker, size guide, sticky Add to Cart, express checkout buttons, collapsible rows and recommendations",
        "Ready for quantity breaks with our free Sleek Bundles app",
        "Collection pages with filters and sorting, a slide-out cart drawer with a free shipping bar, search suggestions and a wishlist that needs no extra app",
        "Edit, reorder or remove sections in the theme editor. Colors, fonts, logo, menus and social links are settings"
      ],
      facts: [["Version", "1.0.0"], ["Color schemes", "Seven"], ["Install guide", "6-page PDF"]],
      buy: "/product-page/regent-shopify-theme", docs: "",
      demo: { url: "https://dont-edit9.myshopify.com/", password: "owhock" },
      stage: "paper",
      shots: [{ label: "Regent", desktop: "regent-home.jpg", dw: 1200, dh: 900, mobile: "regent-mobile.jpg", mw: 520, mh: 925,
        alt: "Regent home page on desktop: a dark hero with a large serif headline beside a man in a teal cap and sweatshirt, and a copper button.",
        malt: "Regent home page on a phone: the header with menu, search and bag icons above the hero." }],
      gallery: [
        { src: "regent-devices.jpg", th: "t-regent-devices.jpg", w: 1600, h: 1200, label: "On every screen", alt: "Regent shown on a laptop, a tablet and a phone: the dark teal hero on each screen." },
        { src: "regent-full-home.jpg", th: "t-regent-full-home.jpg", w: 1600, h: 1200, label: "Full home page", alt: "Regent whole home page on desktop, from the header to the footer, shown in columns read left to right." },
        { src: "regent-live-home-hero.jpg", th: "t-regent-live-home-hero.jpg", w: 1200, h: 900, label: "Home page", alt: "Regent home page on desktop: a dark hero with a large serif headline beside a man in a teal cap and sweatshirt, a copper button and a strip of store promises." },
        { src: "regent-live-grid.jpg", th: "t-regent-live-grid.jpg", w: 1200, h: 900, label: "Product grid", alt: "Regent product grid with five boxed cards, each with a star rating, a one-line tagline, a price and Add to Cart." },
        { src: "regent-live-banner.jpg", th: "t-regent-live-banner.jpg", w: 1200, h: 900, label: "Banner, values and signup", alt: "Regent lifestyle banner over a misty lake, a row of four values and a newsletter signup band." },
        { src: "regent-live-collection-page.jpg", th: "t-regent-live-collection-page.jpg", w: 1200, h: 900, label: "Collection page", alt: "Regent collection page on desktop: a Products heading and a grid of garment cards." },
        { src: "regent-live-product-page.jpg", th: "t-regent-live-product-page.jpg", w: 1200, h: 900, label: "Product page", alt: "Regent product page on desktop: a sweatshirt photograph beside the price, color and size pickers, quantity and Add to Cart." },
        { src: "regent-live-bundle.jpg", th: "t-regent-live-bundle.jpg", w: 1200, h: 900, label: "Quantity breaks (Sleek Bundles app)", alt: "Quantity break tiers on a Regent product page, added with the free Sleek Bundles app." },
        { src: "regent-live-cart.jpg", th: "t-regent-live-cart.jpg", w: 1200, h: 900, label: "Cart page", alt: "Regent cart page on desktop: two items with quantity controls and an order summary." },
        { src: "regent-product-mobile.jpg", th: "t-regent-product-mobile.jpg", w: 520, h: 925, label: "Product on a phone", fit: "phone", alt: "Regent product page on a phone: the header, a sweatshirt photograph, the title and price." },
        { src: "regent-mobile.jpg", th: "t-regent-mobile.jpg", w: 520, h: 925, label: "Home on a phone", fit: "phone", alt: "Regent home page on a phone: the header with menu, search and bag icons above the hero." }
      ]
    },
    {
      id: "velora", name: "Velora", font: "velora", price: "49.99",
      niche: "For fashion stores",
      title: "Velora Shopify theme for fashion and apparel stores",
      tagline: "A bold black and ivory theme with serif headlines, category tiles and quantity breaks.",
      forWho: "Fashion, apparel and accessory brands that want a campaign-style home page, quick shopping from the product grid and quantity offers on the product page.",
      features: [
        "Home page sections: full-width hero, category tiles, promise strip, slanted sale banner, best sellers with Add to Cart, lookbook banner, customer reviews and newsletter sign-up",
        "Product page with image gallery, option picker, size guide, sticky Add to Cart, express checkout buttons, collapsible rows and related products",
        "Ready for quantity breaks with our free Sleek Bundles app, with a size picker for each item and the discount shown in the cart",
        "Collection pages with filters and sorting, quick add from product cards, a slide-out cart drawer and search suggestions",
        "Cart, search, blog and article, contact, wishlist, 404, password and gift card pages, with sign-in through Shopify customer accounts",
        "Edit, reorder or remove sections in the theme editor. Colors, fonts, logo, menus and social links are settings"
      ],
      facts: [["Version", "1.0.0"], ["Fonts", "Playfair Display and Inter"], ["Install guide", "6-page PDF"]],
      buy: "/product-page/velora-shopify-theme", docs: "",
      demo: { url: "https://dont-edit6.myshopify.com/", password: "rteimp" },
      stage: "paper",
      shots: [{ label: "Velora", desktop: "velora-home.jpg", dw: 1200, dh: 900, mobile: "velora-mobile.jpg", mw: 520, mh: 925,
        alt: "Velora home page on desktop: a dark hero with a large serif headline beside two models, a cream button and the main menu.",
        malt: "Velora home page on a phone: the header with menu, search, account and bag icons above the fashion hero." }],
      gallery: [
        { src: "velora-devices.jpg", th: "t-velora-devices.jpg", w: 1600, h: 1200, label: "On every screen", alt: "Velora shown on a laptop, a tablet and a phone: the dark fashion hero on each screen, with category tiles on the tablet." },
        { src: "velora-full-home.jpg", th: "t-velora-full-home.jpg", w: 1600, h: 1200, label: "Full home page", alt: "Velora whole home page on desktop, from the header to the footer, shown in columns read left to right." },
        { src: "velora-live-home-hero.jpg", th: "t-velora-live-home-hero.jpg", w: 1200, h: 900, label: "Home page", alt: "Velora home page on desktop: a dark hero with the serif headline Elevate Your Everyday Style beside two models and a cream Shop the Collection button." },
        { src: "velora-live-collections.jpg", th: "t-velora-live-collections.jpg", w: 1200, h: 900, label: "Category tiles", alt: "Velora home page row of six category tiles for women, men, shoes, bags, accessories and hats, above a four-item promise strip." },
        { src: "velora-live-bestsellers.jpg", th: "t-velora-live-bestsellers.jpg", w: 1200, h: 900, label: "Sale and best sellers", alt: "Velora sale banner reading Up to 50% Off above a best sellers row of five products with Add to Cart buttons." },
        { src: "velora-live-lookbook.jpg", th: "t-velora-live-lookbook.jpg", w: 1200, h: 900, label: "Lookbook and reviews", alt: "Velora lookbook banner reading Get Inspired above three customer review cards." },
        { src: "velora-live-collection-page.jpg", th: "t-velora-live-collection-page.jpg", w: 1200, h: 900, label: "Collection page", alt: "Velora collection page on desktop: availability and price filters at the left and a product grid with sale and new badges." },
        { src: "velora-live-product-page.jpg", th: "t-velora-live-product-page.jpg", w: 1200, h: 900, label: "Product page", alt: "Velora product page on desktop: a model photograph with thumbnails beside quantity break tiers and an Add to Cart button." },
        { src: "velora-live-bundle.jpg", th: "t-velora-live-bundle.jpg", w: 1200, h: 900, label: "Quantity breaks (Sleek Bundles app)", alt: "Quantity break tiers on a Velora product page, added with the Sleek Bundles app, beside the cart drawer showing the discount on three tops." },
        { src: "velora-live-cart.jpg", th: "t-velora-live-cart.jpg", w: 1200, h: 900, label: "Cart page", alt: "Velora cart page on desktop: three discounted tops with quantity controls and an order summary." },
        { src: "velora-product-mobile.jpg", th: "t-velora-product-mobile.jpg", w: 520, h: 925, label: "Product on a phone", fit: "phone", alt: "Velora product page on a phone: a size guide link and quantity break tiers with a size picker for each item." },
        { src: "velora-mobile.jpg", th: "t-velora-mobile.jpg", w: 520, h: 925, label: "Home on a phone", fit: "phone", alt: "Velora home page on a phone: the header with menu, search, account and bag icons above the fashion hero." }
      ]
    },
    {
      id: "luxora", name: "Luxora", font: "luxora", price: "49.99",
      niche: "For jewelry and watches",
      title: "Luxora Shopify theme for jewelry and luxury accessory stores",
      tagline: "A refined ivory and black theme with gold details for fine jewelry and watches.",
      forWho: "Jewelry, watch and luxury accessory brands that sell on large product photography and want a calm, premium store that is easy to edit without code.",
      features: [
        "Home page sections: hero slideshow, collection tiles, category row, promise strip, promo banner, bestsellers, brand story, reviews and newsletter sign-up",
        "Product page with a variant picker that greys out sold-out options, image gallery with thumbnails, AJAX add to cart, express checkout buttons, shipping and care tabs and related products",
        "Collection pages with sorting and price filters",
        "Cart, search, blog and article, contact, wishlist, 404, password, gift card and customer account pages",
        "Every section can be edited, reordered or removed in the Shopify theme editor",
        "Colors, fonts, logo, menus and social links live in Theme settings"
      ],
      facts: [["Version", "1.0.0"], ["Fonts", "Playfair Display and Inter"], ["Install guide", "5-page PDF"]],
      buy: "/product-page/luxora-shopify-theme", docs: "",
      demo: { url: "https://dont-edit1.myshopify.com/", password: "ianaip" },
      stage: "paper",
      shots: [{ label: "Luxora", desktop: "luxora-home.jpg", dw: 1200, dh: 900, mobile: "luxora-mobile.jpg", mw: 520, mh: 925,
        alt: "Luxora home page on desktop: an ivory page with a large serif headline over a jewelry model photograph, gold button and collection tiles below.",
        malt: "Luxora home page on a phone: the header with menu, search and bag icons above the jewelry hero." }],
      gallery: [
        { src: "luxora-devices.jpg?v=2", th: "t-luxora-devices.jpg?v=2", w: 1600, h: 1200, label: "On every screen", alt: "Luxora shown on a laptop, a tablet and a phone: the dark jewelry hero on the laptop and phone, and a product grid on the tablet." },
        { src: "luxora-full-home.jpg", th: "t-luxora-full-home.jpg", w: 1600, h: 1200, label: "Full home page", alt: "Luxora whole home page on desktop, from the header to the footer, shown in columns read left to right." },
        { src: "luxora-live-home-hero.jpg", th: "t-luxora-live-home-hero.jpg", w: 1200, h: 900, label: "Home page", alt: "Luxora home page on desktop: an ivory header, a dark hero with a large serif headline over a jewelry model photograph and a gold Shop the Collection button." },
        { src: "luxora-live-collections.jpg", th: "t-luxora-live-collections.jpg", w: 1200, h: 900, label: "Collection tiles", alt: "Luxora home page section with a row of six category icons, a four-item promise strip and collection tiles for rings, necklaces, earrings and bracelets." },
        { src: "luxora-live-bestsellers.jpg", th: "t-luxora-live-bestsellers.jpg", w: 1200, h: 900, label: "Bestsellers", alt: "Luxora home page section with a dark promo banner with gift boxes and a Bestsellers grid of jewelry cards with sale badges." },
        { src: "luxora-live-collection-page.jpg", th: "t-luxora-live-collection-page.jpg", w: 1200, h: 900, label: "Collection page", alt: "Luxora collection page on desktop: a Products heading, availability and price filters at the left and a three-column grid of jewelry cards with Choose Options buttons." },
        { src: "luxora-live-product-page.jpg", th: "t-luxora-live-product-page.jpg", w: 1200, h: 900, label: "Product page", alt: "Luxora product page on desktop: a solitaire ring photograph beside the title, price, ring size picker, Add to Cart and Buy it now buttons." },
        { src: "luxora-live-product-gallery.jpg", th: "t-luxora-live-product-gallery.jpg", w: 1200, h: 900, label: "Product gallery", alt: "Luxora product page with a thumbnail gallery under the main photograph and the description, shipping and care sections at the right." },
        { src: "luxora-live-bundle.jpg", th: "t-luxora-live-bundle.jpg", w: 1200, h: 900, label: "Bundle (Sleek Bundles app)", alt: "A Complete Your Look bundle on a Luxora product page, added with the Sleek Bundles app, with a necklace and a pair of earrings at 10 percent off and a bundle total with the saving shown." },
        { src: "luxora-product-mobile.jpg", th: "t-luxora-product-mobile.jpg", w: 520, h: 925, label: "Product on a phone", fit: "phone", alt: "Luxora product page on a phone: the header, a solitaire ring photograph with thumbnails, then the title and price." },
        { src: "luxora-mobile.jpg", th: "t-luxora-mobile.jpg", w: 520, h: 925, label: "Home on a phone", fit: "phone", alt: "Luxora home page on a phone: the header with menu, search and bag icons above the jewelry hero." }
      ]
    },
    {
      id: "vyvora", name: "Vyvora", font: "vyvora", price: "49.99",
      niche: "For streetwear and activewear",
      title: "Vyvora Shopify theme for streetwear and activewear stores",
      tagline: "Bold color fields and signage-style type for streetwear and activewear.",
      forWho: "Street and active apparel brands that release new pieces in drops and want a store that looks like their campaigns.",
      features: [
        "Rail, Index and Dock navigation: a vertical rail on desktop, a full-screen index with collection images, and a dock with search and the bag on mobile",
        "Five color schemes that each section can pick, so the home page reads as stacked blocks of color",
        "Home sections for drops: drop board, season stack, ranked best sellers, shoppable lookbook and video campaign",
        "Size tiles with sold-out marking, a low-stock line from real inventory, pickup availability and a mobile buy bar",
        "Build the fit: shoppers pick one item per category and add the whole outfit in one step",
        "Cart drawer, quick view, quick add, predictive search, filtering and sorting"
      ],
      facts: [["Version", "1.1.0"], ["Fonts", "Bricolage Grotesque and Schibsted Grotesk"], ["Color schemes", "5"]],
      buy: "/product-page/vyvora-shopify-theme", docs: "/vyvora-documentation",
      demo: { url: "https://dont-edit4.myshopify.com/", password: "chofro" },
      stage: "volt",
      shots: [{ label: "Vyvora", desktop: "vyvora-live-home-hero-v11.jpg", dw: 1200, dh: 900, mobile: "vyvora-mobile-v11.jpg", mw: 520, mh: 1139,
        alt: "Vyvora home page on desktop: a volt-green page with a vertical navigation rail, a huge black headline and a night-run photograph.",
        malt: "Vyvora product page on a phone: a volt-green ticker, a black header, a product photograph and the dock with menu, search, new, account and bag." }],
      gallery: [
        { src: "vyvora-devices-v11.jpg", th: "t-vyvora-devices-v11.jpg", w: 1600, h: 1200, label: "On every screen", alt: "Vyvora shown on a laptop, a tablet and a phone: a graphite page with a huge headline and a night-run photograph." },
        { src: "vyvora-full-home-v11.jpg", th: "t-vyvora-full-home-v11.jpg", w: 1600, h: 1200, label: "Full home page", alt: "Vyvora whole home page on desktop, from the header to the footer, shown in columns read left to right." },
        { src: "vyvora-live-home-hero-v11.jpg", th: "t-vyvora-live-home-hero-v11.jpg", w: 1200, h: 900, label: "Home page", alt: "Vyvora home page on desktop: a graphite page with a vertical navigation rail, a huge headline and a night-time outerwear photograph." },
        { src: "vyvora-live-collection-page-v11.jpg", th: "t-vyvora-live-collection-page-v11.jpg", w: 1200, h: 900, label: "Collection page", alt: "Vyvora collection page on desktop: filter, sort and layout controls above a grid of running clothes." },
        { src: "vyvora-live-product-page-v11.jpg", th: "t-vyvora-live-product-page-v11.jpg", w: 1200, h: 900, label: "Product page", alt: "Vyvora product page on desktop: a tee photograph beside the price, color, large size tiles and Add to bag button." },
        { src: "vyvora-live-bundle-v11.jpg", th: "t-vyvora-live-bundle-v11.jpg", w: 1200, h: 900, label: "Bundles on the product page", alt: "Vyvora product page with a Sleek Bundles Quantity breaks block: Daily Heavy Tee alone or the street set of three with a 12% saving." },
        { src: "vyvora-mobile-v11.jpg", th: "t-vyvora-mobile-v11.jpg", w: 520, h: 1139, label: "On a phone", fit: "phone", alt: "Vyvora home page on a phone: a volt-green ticker, a dark header, a headline over a night photograph and the dock with menu, search, new, account and bag." }
      ]
    },
    {
      id: "ourlet", name: "Ourlet", font: "ourlet", price: "49.99",
      niche: "For women's fashion labels",
      title: "Ourlet Shopify theme for women's fashion stores",
      tagline: "Editorial storefronts for women's fashion labels, in three art directions.",
      forWho: "Women's fashion labels that want to start from a finished look: editorial, soft and romantic, or bold and led by the campaign.",
      features: [
        "Three presets, Ourlet, Toile and Bias, each with its own colors, fonts, header, footer and starting layouts",
        "Mega menu with an optional promotion image and a featured product or collection",
        "Product cards with color dots, size chips, quick add and quick view",
        "Four collection layouts, including an editorial rhythm layout, with filtering and sorting",
        "Product page blocks: swatches, size guide, bundles, complementary products, trust badges and a sticky add to bag bar",
        "Cart drawer with free shipping progress, plus a gift card page with copy code and QR code"
      ],
      facts: [["Version", "1.1.0"], ["Presets", "Ourlet, Toile, Bias"], ["Color schemes", "6 per preset"]],
      buy: "/product-page/ourlet-shopify-theme", docs: "/ourlet-documentation",
      demo: { url: "https://dont-edit3.myshopify.com/", password: "ushahb" },
      stage: "paper",
      shots: [
        { label: "Ourlet", desktop: "ourlet-home-v11.jpg", dw: 900, dh: 1123, mobile: "ourlet-mobile-v11.jpg", mw: 520, mh: 1139,
          alt: "Ourlet preset home page on desktop: an ivory page with a serif headline, an overlapping pair of fashion photographs and a collections row.",
          malt: "Ourlet preset home page on a phone: ivory header with the wordmark, search, account and bag icons, and a fashion photograph." },
        { label: "Toile", desktop: "toile-home-v11.jpg", dw: 900, dh: 1123, mobile: "toile-mobile-v11.jpg", mw: 520, mh: 925,
          alt: "Toile preset home page on desktop: a full-width slideshow with a romantic serif headline over a garden photograph, then a collections row.",
          malt: "Toile preset home page on a phone: a sage announcement bar, the header and a full-height slideshow with a serif headline." },
        { label: "Bias", desktop: "bias-home-v11.jpg", dw: 900, dh: 1123, mobile: "bias-mobile-v11.jpg", mw: 520, mh: 925,
          alt: "Bias preset home page on desktop: a dark header and a full-screen campaign hero in warm red, then a five-column new arrivals grid.",
          malt: "Bias preset home page on a phone: an oxblood announcement bar, a charcoal header and a full-height campaign photograph." }
      ],
      gallery: [
        { src: "ourlet-devices-v11.jpg", th: "t-ourlet-devices-v11.jpg", w: 1600, h: 1200, label: "On every screen", alt: "Ourlet shown on a laptop, a tablet and a phone: an ivory page with a serif headline and a stitched selvage edge across the top." },
        { src: "ourlet-full-home-v11.jpg", th: "t-ourlet-full-home-v11.jpg", w: 1600, h: 1200, label: "Full home page", alt: "Ourlet whole home page on desktop, from the header to the footer, shown in columns read left to right." },
        { src: "ourlet-live-home-hero-v11.jpg", th: "t-ourlet-live-home-hero-v11.jpg", w: 1200, h: 900, label: "Home page", alt: "Ourlet home page on desktop: an ivory page with a large serif headline, two overlapping fashion photographs and a slim row of four store promises." },
        { src: "ourlet-live-collection-page-v11.jpg", th: "t-ourlet-live-collection-page-v11.jpg", w: 1200, h: 900, label: "Collection page", alt: "Ourlet collection page on desktop: filters at the left and a product grid with stitched rules under each product name." },
        { src: "ourlet-live-product-page-v11.jpg", th: "t-ourlet-live-product-page-v11.jpg", w: 1200, h: 900, label: "Product page", alt: "Ourlet product page on desktop: a slip dress photograph with thumbnails beside the price, color dots, size picker and Add to bag button." },
        { src: "ourlet-live-bundle-v11.jpg", th: "t-ourlet-live-bundle-v11.jpg", w: 1200, h: 900, label: "Bundles on the product page", alt: "Ourlet product page with a Sleek Bundles Add extras to your order block: a silk scarf and pearl earrings as stitched ivory rows with check boxes." },
        { src: "toile-home-v11.jpg", th: "t-toile-home-v11.jpg", w: 900, h: 1123, label: "Toile preset", alt: "Toile preset home page on desktop: a full-width slideshow with a romantic serif headline over a garden photograph, then a collections row." },
        { src: "bias-home-v11.jpg", th: "t-bias-home-v11.jpg", w: 900, h: 1123, label: "Bias preset", alt: "Bias preset home page on desktop: a dark header and a full-screen campaign hero in warm red, then a five-column new arrivals grid." },
        { src: "ourlet-mobile-v11.jpg", th: "t-ourlet-mobile-v11.jpg", w: 520, h: 1139, label: "On a phone", fit: "phone", alt: "Ourlet home page on a phone: ivory header with the wordmark, search, account and bag icons, and a fashion photograph." }
      ]
    },
    {
      id: "footlight", name: "Footlight", font: "footlight", price: "49.99",
      niche: "For clothing stores",
      title: "Footlight Shopify theme for clothing stores",
      tagline: "An editorial theme that lets clothing photography lead the page.",
      forWho: "Independent clothing brands and small fashion labels that sell through photography and want a calmer, more editorial store than a standard product grid.",
      features: [
        "Full-screen menu with up to three levels and optional pictures that change as visitors move between links",
        "Home page scenes: hero slideshow, campaign chapters, film, gallery, shoppable looks, press and testimonials",
        "Product pages built from blocks: stacked or grid gallery with zoom, swatches, size guide, complete the look, pickup availability and trust badges",
        "Quick view, recently viewed products, filtering, sorting and predictive search",
        "Slide-out cart or full cart page with order note, discounts and subscription plans",
        "Six color schemes, visible focus states and reduced-motion support"
      ],
      facts: [["Version", "1.1.0"], ["Fonts", "EB Garamond and Work Sans"], ["Color schemes", "6"]],
      buy: "/product-page/footlight-shopify-theme", docs: "/footlight-documentation",
      demo: { url: "https://dont-edit2.myshopify.com/", password: "bushay" },
      stage: "dark",
      shots: [{ label: "Footlight", desktop: "footlight-live-home-hero-v11.jpg", dw: 1200, dh: 900, mobile: "footlight-mobile-v11.jpg", mw: 520, mh: 1139,
        alt: "Footlight home page on desktop: a full-height hero with a dark editorial scene and a large serif headline, collection tiles below.",
        malt: "Footlight home page on a phone: the hero with the menu, search and bag icons above it." }],
      gallery: [
        { src: "footlight-devices-v11.jpg", th: "t-footlight-devices-v11.jpg", w: 1600, h: 1200, label: "On every screen", alt: "Footlight shown on a laptop, a tablet and a phone: the evening gown hero with a gilt-ruled serif headline on every screen." },
        { src: "footlight-full-home-v11.jpg", th: "t-footlight-full-home-v11.jpg", w: 1600, h: 1200, label: "Full home page", alt: "Footlight whole home page on desktop, from the header to the footer, shown in columns read left to right." },
        { src: "footlight-live-home-hero-v11.jpg", th: "t-footlight-live-home-hero-v11.jpg", w: 1200, h: 900, label: "Home page", alt: "Footlight home page on desktop: a dark hero with a woman in a red evening gown and a serif headline, then a gilt-ruled Shop by collection row." },
        { src: "footlight-live-collection-page-v11.jpg", th: "t-footlight-live-collection-page-v11.jpg", w: 1200, h: 900, label: "Collection page", alt: "Footlight collection page on desktop: a slim filter and sort bar above a refined product grid." },
        { src: "footlight-live-product-page-v11.jpg", th: "t-footlight-live-product-page-v11.jpg", w: 1200, h: 900, label: "Product page", alt: "Footlight product page on desktop: a tall photograph of a silk slip dress beside the price, size tiles and Add to bag button." },
        { src: "footlight-live-bundle-v11.jpg", th: "t-footlight-live-bundle-v11.jpg", w: 1200, h: 900, label: "Bundles on the product page", alt: "Footlight product page with a Sleek Bundles Frequently bought together block: two matching accessories with a 15% saving, set in the same gilt hairline style." },
        { src: "footlight-mobile-v11.jpg", th: "t-footlight-mobile-v11.jpg", w: 520, h: 1139, label: "On a phone", fit: "phone", alt: "Footlight home page on a phone: the hero with the menu, search and bag icons above it." }
      ]
    }
  ],
  detailsH2: "What is inside each theme",
  stepsH2: "How buying works",
  steps: [
    ["Pay at checkout", "Click Buy, then pay securely at checkout. Prices are in US dollars."],
    ["Download the zip", "A download link appears on the confirmation page and arrives by email. The zip holds the theme file, an install guide and the license."],
    ["Upload it to Shopify", "In your Shopify admin open Online Store, Themes, Add theme, then Upload zip file and choose the theme file from the zip."],
    ["Customize and publish", "Add your products and photos in the theme editor. Work on it unpublished first, so your live store stays untouched until you publish."]
  ],
  faqH2: "Questions before you buy",
  faq: [
    ["Which Shopify plans can use these themes?", "Any plan that lets you upload a theme. All of them use Online Store 2.0, the current Shopify theme architecture."],
    ["Are the photos and products in the screenshots included?", "No. The screenshots come from demo stores with sample photography and products. You get the theme itself, with starter layouts that you fill with your own content."],
    ["Can I use one theme on more than one store?", "One license covers one Shopify store. If you build for clients, buy one license for each client store."],
    ["Does support come with the price?", "Yes. Lifetime support is included. We answer within 2 business days and help with installing the theme, its settings and bugs in the theme. Custom design, code changes and adding your products are paid services."],
    ["Can I see more before I buy?", "Every theme card has a screenshot gallery, and themes with a live demo store show a See demo button. Each theme also has full documentation that lists every section and setting. If you have a question, write to support@ecomswiftllc.com."],
    ["What if the theme is not right for me?", "Refunds follow our refund policy at www.ecomswiftllc.com/refund-policy."],
    ["Will I get upgrades?", "Yes, upgrades are free. Write to support@ecomswiftllc.com and we send you the latest zip."]
  ],
  cta: { h2: "Want the theme installed and customized for you?", p: "We install themes, set them up with your products and adjust the design to your brand.", btn: "See theme setup services", href: "/service/shopify-theme-edits" },
  foot: "Prices are in US dollars and are one-time. Screenshots show demo stores with sample content. Shopify is a trademark of Shopify Inc.; these themes are made by Ecom Swift LLC and are not endorsed by Shopify."
};
/*END*/
/*WPDATA*/
if (WP) { DATA = {
 "title": "WordPress themes for WooCommerce stores | Ecom Swift LLC",
 "kicker": "WordPress themes",
 "h1": "WordPress themes for home, beauty and fashion stores",
 "sub": "Four WooCommerce themes from Ecom Swift LLC, $49.99 each, paid once. You get the download straight after checkout and upload it to your own WordPress site.",
 "quick": [
  "$49.99 each, paid once",
  "Download straight after checkout",
  "Set up like the demo for $29.99",
  "Free upgrades & lifetime support"
 ],
 "themes": [
  {
   "id": "hollin-cane",
   "name": "Hollin & Cane",
   "font": "hollin",
   "price": "49.99",
   "niche": "For rattan, cane and natural furniture stores",
   "title": "Hollin & Cane WordPress theme for rattan and natural furniture stores",
   "tagline": "Warm cream, deep green and a calm serif, with room pictures that open onto the pieces in them.",
   "forWho": "Furniture, home decor and craft shops on WooCommerce that sell rattan, cane, teak and other natural pieces and want to show them in real rooms.",
   "features": [
    "Four room pictures on the home page that open with their pieces",
    "Shop filters by type, room, material and price, with finish choices and saved pieces",
    "A save-together set whose saving shows as its own line in the cart",
    "Maker stories, material stories, photo reviews and a room gallery",
    "A trade cost estimator with a proposal request form",
    "One-click demo content with 12 sample products, theme settings in the Customizer and a setup guide"
   ],
   "facts": [
    [
     "Version",
     "1.0.0"
    ],
    [
     "Type",
     "WooCommerce theme"
    ],
    [
     "Demo import",
     "One click"
    ]
   ],
   "buy": "/product-page/hollin-cane-wordpress-theme",
   "demo": {
    "url": "https://ecomswiftllc.github.io/legal/demo/hollin-cane/"
   },
   "docs": "",
   "stage": "paper",
   "gallery": [
    {
     "src": "hollin-cane-devices.jpg",
     "th": "t-hollin-cane-devices.jpg",
     "w": 1600,
     "h": 1200,
     "label": "On every screen",
     "alt": "Hollin & Cane on a laptop, a tablet and a phone: a cream home page with large room pictures."
    },
    {
     "src": "hollin-cane-full-home.jpg",
     "th": "t-hollin-cane-full-home.jpg",
     "w": 1600,
     "h": 1200,
     "label": "Full home page",
     "alt": "Hollin & Cane whole home page on desktop, from the header to the footer, in columns read left to right."
    },
    {
     "src": "hollin-cane-rooms.jpg",
     "th": "t-hollin-cane-rooms.jpg",
     "w": 1600,
     "h": 1200,
     "label": "Shop by room",
     "alt": "Hollin & Cane room pictures with the dining room open and its pieces listed below."
    },
    {
     "src": "hollin-cane-pages.jpg",
     "th": "t-hollin-cane-pages.jpg",
     "w": 1600,
     "h": 1200,
     "label": "Shop page",
     "alt": "Hollin & Cane shop page with filters by type, room, material and price."
    },
    {
     "src": "hollin-cane-product.jpg",
     "th": "t-hollin-cane-product.jpg",
     "w": 1600,
     "h": 1200,
     "label": "Product page",
     "alt": "Hollin & Cane product page with finish choices, reviews and delivery notes."
    },
    {
     "src": "hollin-cane-cart.jpg",
     "th": "t-hollin-cane-cart.jpg",
     "w": 1600,
     "h": 1200,
     "label": "Set saving in the cart",
     "alt": "Hollin & Cane cart showing three pieces and the 10% set saving."
    },
    {
     "src": "hollin-cane-mobile.jpg",
     "th": "t-hollin-cane-mobile.jpg",
     "w": 1600,
     "h": 1200,
     "label": "Phone layouts",
     "alt": "Hollin & Cane home, shop and product pages on three phones."
    }
   ]
  },
  {
   "id": "dewmora",
   "name": "Dewmora Beauty",
   "font": "dewmora",
   "price": "49.99",
   "niche": "For skincare and beauty stores",
   "title": "Dewmora Beauty WordPress theme for skincare and cosmetics stores",
   "tagline": "A light, editorial beauty storefront with a one-click demo store.",
   "forWho": "Skincare, cosmetics, fragrance and body care brands that want a calm, premium WooCommerce store that is quick to set up.",
   "features": [
    "Home page with hero promises, category circles, brand feature, bestsellers, four-step routine, before and after slider, customer quotes and newsletter band",
    "Product page with the saving spelled out, dispatch note, promise tiles and a sticky buy bar",
    "Side cart with a free shipping progress bar",
    "Included plugin: quantity offers (Buy 2 or Buy 3 at your discount) and routine sets added in one click",
    "Included plugin: wishlist, newsletter sign-up storage and Cookies Settings page",
    "Included plugin: one-click demo store with 12 sample products and original product artwork"
   ],
   "facts": [
    [
     "Version",
     "1.0.1"
    ],
    [
     "Type",
     "WordPress theme + plugin"
    ],
    [
     "Demo import",
     "One click"
    ]
   ],
   "buy": "/product-page/dewmora-beauty-wordpress-theme",
   "demo": {"url": "https://ecomswiftllc.github.io/legal/demo/dewmora-beauty/"},
   "docs": "",
   "stage": "paper",
   "gallery": [
    {
     "src": "dewmora-devices.jpg",
     "th": "t-dewmora-devices.jpg",
     "w": 1600,
     "h": 1200,
     "label": "On every screen",
     "alt": "Dewmora Beauty shown on a laptop, a tablet and a phone: a light skincare home page on each screen."
    },
    {
     "src": "dewmora-full-home.jpg",
     "th": "t-dewmora-full-home.jpg",
     "w": 1600,
     "h": 1200,
     "label": "Full home page",
     "alt": "Dewmora Beauty whole home page on desktop, from the header to the footer, shown in columns read left to right."
    },
    {
     "src": "dewmora-live-home-hero.jpg",
     "th": "t-dewmora-live-home-hero.jpg",
     "w": 1200,
     "h": 900,
     "label": "Home page",
     "alt": "Dewmora Beauty home page on desktop with a serif headline beside a model and four promises."
    },
    {
     "src": "dewmora-live-bestsellers.jpg",
     "th": "t-dewmora-live-bestsellers.jpg",
     "w": 1200,
     "h": 900,
     "label": "Bestsellers",
     "alt": "Dewmora Beauty bestsellers row with product artwork, prices and add to cart buttons."
    },
    {
     "src": "dewmora-live-routine.jpg",
     "th": "t-dewmora-live-routine.jpg",
     "w": 1200,
     "h": 900,
     "label": "Routine section",
     "alt": "Dewmora Beauty four-step skincare routine section."
    },
    {
     "src": "dewmora-live-collection-page.jpg",
     "th": "t-dewmora-live-collection-page.jpg",
     "w": 1200,
     "h": 900,
     "label": "Shop page",
     "alt": "Dewmora Beauty shop page with a product grid."
    },
    {
     "src": "dewmora-live-product-page.jpg",
     "th": "t-dewmora-live-product-page.jpg",
     "w": 1200,
     "h": 900,
     "label": "Product page",
     "alt": "Dewmora Beauty product page with a large product image, price and buy buttons."
    },
    {
     "src": "dewmora-live-offers.jpg",
     "th": "t-dewmora-live-offers.jpg",
     "w": 1200,
     "h": 900,
     "label": "Quantity offers",
     "alt": "Dewmora Beauty quantity offers on a product page."
    },
    {
     "src": "dewmora-live-journal.jpg",
     "th": "t-dewmora-live-journal.jpg",
     "w": 1200,
     "h": 900,
     "label": "Journal",
     "alt": "Dewmora Beauty blog page."
    },
    {
     "src": "dewmora-product-mobile.jpg",
     "th": "t-dewmora-product-mobile.jpg",
     "w": 520,
     "h": 925,
     "label": "Product on a phone",
     "alt": "Dewmora Beauty product page on a phone.",
     "fit": "phone"
    },
    {
     "src": "dewmora-mobile.jpg",
     "th": "t-dewmora-mobile.jpg",
     "w": 520,
     "h": 925,
     "label": "Home on a phone",
     "alt": "Dewmora Beauty home page on a phone.",
     "fit": "phone"
    }
   ]
  },
  {
   "id": "aurelle",
   "name": "Aurelle",
   "font": "aurelle",
   "price": "49.99",
   "niche": "For luxury fashion stores",
   "title": "Aurelle WordPress theme for luxury fashion stores",
   "tagline": "Ivory, soft black and large photography for a considered fashion store.",
   "forWho": "Fashion labels and boutiques selling through WooCommerce who want an editorial, quietly luxurious store.",
   "features": [
    "Full WordPress block theme: edit headers, footers, templates and sections in the Site Editor",
    "13 ready patterns including hero, collections, new arrivals, campaign, shop the look, story and gallery",
    "Mega menu, search, account and a slide-out mini cart",
    "Wear it together bundle on product pages, each piece added at its normal price",
    "Sticky add to cart bar, recently viewed, trust badges and product accordions",
    "Four color styles, with Instrument Serif and Albert Sans bundled"
   ],
   "facts": [
    [
     "Version",
     "1.0.1"
    ],
    [
     "Type",
     "Block theme"
    ],
    [
     "Color styles",
     "4"
    ]
   ],
   "buy": "/product-page/aurelle-wordpress-theme",
   "demo": {"url": "https://ecomswiftllc.github.io/legal/demo/aurelle/"},
   "docs": "",
   "stage": "paper",
   "gallery": [
    {
     "src": "aurelle-devices.jpg",
     "th": "t-aurelle-devices.jpg",
     "w": 1600,
     "h": 1200,
     "label": "On every screen",
     "alt": "Aurelle shown on a laptop, a tablet and a phone: a dark editorial hero and the shop grid."
    },
    {
     "src": "aurelle-full-home.jpg",
     "th": "t-aurelle-full-home.jpg",
     "w": 1600,
     "h": 1200,
     "label": "Full home page",
     "alt": "Aurelle whole home page on desktop, from the header to the footer, shown in columns read left to right."
    },
    {
     "src": "aurelle-live-home-hero.jpg",
     "th": "t-aurelle-live-home-hero.jpg",
     "w": 1200,
     "h": 900,
     "label": "Home page",
     "alt": "Aurelle home page on desktop with the headline The new season, considered."
    },
    {
     "src": "aurelle-live-collections.jpg",
     "th": "t-aurelle-live-collections.jpg",
     "w": 1200,
     "h": 900,
     "label": "Collections",
     "alt": "Aurelle collections section with three tall photographs above new arrivals."
    },
    {
     "src": "aurelle-live-bestsellers.jpg",
     "th": "t-aurelle-live-bestsellers.jpg",
     "w": 1200,
     "h": 900,
     "label": "Bestsellers",
     "alt": "Aurelle bestsellers row of four products."
    },
    {
     "src": "aurelle-live-collection-page.jpg",
     "th": "t-aurelle-live-collection-page.jpg",
     "w": 1200,
     "h": 900,
     "label": "Shop page",
     "alt": "Aurelle shop page with price and availability filters beside a product grid."
    },
    {
     "src": "aurelle-live-product-page.jpg",
     "th": "t-aurelle-live-product-page.jpg",
     "w": 1200,
     "h": 900,
     "label": "Product page",
     "alt": "Aurelle product page with a large coat photograph, size and color choices and add to cart."
    },
    {
     "src": "aurelle-live-bundle.jpg",
     "th": "t-aurelle-live-bundle.jpg",
     "w": 1200,
     "h": 900,
     "label": "Wear it together",
     "alt": "Aurelle bundle section pairing three pieces with a set total."
    },
    {
     "src": "aurelle-live-journal.jpg",
     "th": "t-aurelle-live-journal.jpg",
     "w": 1200,
     "h": 900,
     "label": "Journal",
     "alt": "Aurelle journal page with three articles."
    },
    {
     "src": "aurelle-product-mobile.jpg",
     "th": "t-aurelle-product-mobile.jpg",
     "w": 520,
     "h": 925,
     "label": "Product on a phone",
     "alt": "Aurelle product page on a phone with a sticky add to cart bar.",
     "fit": "phone"
    },
    {
     "src": "aurelle-mobile.jpg",
     "th": "t-aurelle-mobile.jpg",
     "w": 520,
     "h": 925,
     "label": "Home on a phone",
     "alt": "Aurelle home page on a phone.",
     "fit": "phone"
    }
   ]
  },
  {
   "id": "vyvora-wp",
   "name": "Vyvora",
   "font": "vyvorawp",
   "price": "49.99",
   "niche": "For streetwear stores",
   "title": "Vyvora WordPress theme for streetwear stores",
   "tagline": "Bold color blocks, wide headlines and size pills for streetwear drops.",
   "forWho": "Streetwear and sneaker shops on WooCommerce that launch drops and want a loud, fast storefront.",
   "features": [
    "Full WordPress block theme: edit headers, footers, templates and sections in the Site Editor",
    "Color-block home page with ticker band, new drops, drop countdown and best sellers",
    "Size pills on product pages and a sticky add to cart bar",
    "Build your fit: shoppers pick sizes and add the whole outfit in one tap, each piece at its normal price",
    "Recently viewed, trust badges and product accordions",
    "Four color styles, with Anybody and Hanken Grotesk bundled"
   ],
   "facts": [
    [
     "Version",
     "1.0.0"
    ],
    [
     "Type",
     "Block theme"
    ],
    [
     "Color styles",
     "4"
    ]
   ],
   "buy": "/product-page/vyvora-wordpress-theme",
   "demo": {"url": "https://ecomswiftllc.github.io/legal/demo/vyvora/"},
   "docs": "",
   "stage": "volt",
   "gallery": [
    {
     "src": "vyvora-wp-devices.jpg",
     "th": "t-vyvora-wp-devices.jpg",
     "w": 1600,
     "h": 1200,
     "label": "On every screen",
     "alt": "Vyvora shown on a laptop, a tablet and a phone: a lime hero reading Wear it loud."
    },
    {
     "src": "vyvora-wp-full-home.jpg",
     "th": "t-vyvora-wp-full-home.jpg",
     "w": 1600,
     "h": 1200,
     "label": "Full home page",
     "alt": "Vyvora whole home page on desktop, from the header to the footer, shown in columns read left to right."
    },
    {
     "src": "vyvora-wp-live-home-hero.jpg",
     "th": "t-vyvora-wp-live-home-hero.jpg",
     "w": 1200,
     "h": 900,
     "label": "Home page",
     "alt": "Vyvora home page on desktop with a lime hero block and the newest product."
    },
    {
     "src": "vyvora-wp-live-new-drops.jpg",
     "th": "t-vyvora-wp-live-new-drops.jpg",
     "w": 1200,
     "h": 900,
     "label": "New drops",
     "alt": "Vyvora new drops row with color tiles and a countdown."
    },
    {
     "src": "vyvora-wp-live-bestsellers.jpg",
     "th": "t-vyvora-wp-live-bestsellers.jpg",
     "w": 1200,
     "h": 900,
     "label": "Best sellers",
     "alt": "Vyvora best sellers grid."
    },
    {
     "src": "vyvora-wp-live-collection-page.jpg",
     "th": "t-vyvora-wp-live-collection-page.jpg",
     "w": 1200,
     "h": 900,
     "label": "Shop page",
     "alt": "Vyvora shop page with filters and a product grid."
    },
    {
     "src": "vyvora-wp-live-product-page.jpg",
     "th": "t-vyvora-wp-live-product-page.jpg",
     "w": 1200,
     "h": 900,
     "label": "Product page",
     "alt": "Vyvora product page with a hoodie photograph, size pills and add to cart."
    },
    {
     "src": "vyvora-wp-live-bundle.jpg",
     "th": "t-vyvora-wp-live-bundle.jpg",
     "w": 1200,
     "h": 900,
     "label": "Build your fit",
     "alt": "Vyvora fit builder pairing three pieces with a total."
    },
    {
     "src": "vyvora-wp-live-journal.jpg",
     "th": "t-vyvora-wp-live-journal.jpg",
     "w": 1200,
     "h": 900,
     "label": "Journal",
     "alt": "Vyvora journal page with three articles."
    },
    {
     "src": "vyvora-wp-product-mobile.jpg",
     "th": "t-vyvora-wp-product-mobile.jpg",
     "w": 520,
     "h": 925,
     "label": "Product on a phone",
     "alt": "Vyvora product page on a phone with a sticky add to cart bar.",
     "fit": "phone"
    },
    {
     "src": "vyvora-wp-mobile.jpg",
     "th": "t-vyvora-wp-mobile.jpg",
     "w": 520,
     "h": 925,
     "label": "Home on a phone",
     "alt": "Vyvora home page on a phone.",
     "fit": "phone"
    }
   ]
  }
 ],
 "detailsH2": "What is inside each theme",
 "stepsH2": "How buying works",
 "steps": [
  [
   "Pay at checkout",
   "Click Buy, then pay securely at checkout. Prices are in US dollars."
  ],
  [
   "Download the zip",
   "A download link appears on the confirmation page and arrives by email. The zip holds the theme file, a setup guide and the license."
  ],
  [
   "Upload it to WordPress",
   "Install the free WooCommerce plugin, then go to Appearance, Themes, Add New, Upload Theme."
  ],
  [
   "Add your content",
   "Add your products and photos and arrange the home page. Or order the setup and we lay it out like the demo."
  ]
 ],
 "faqH2": "Questions before you buy",
 "faq": [
  [
   "What do I need to use these themes?",
   "Your own WordPress site that allows theme uploads, with the free WooCommerce plugin. Aurelle and Vyvora need WordPress 6.6 or newer, Dewmora Beauty 6.5 or newer and Hollin & Cane 6.4 or newer, all with PHP 7.4 or newer."
  ],
  [
   "Are the photos and products in the screenshots included?",
   "Aurelle and Vyvora come without photos or products; the screenshots show sample content. Dewmora Beauty includes a one-click demo store with sample products and its original product artwork. Hollin & Cane includes one-click demo content with sample products and free stock photos."
  ],
  [
   "Is there a demo import?",
   "Dewmora Beauty and Hollin & Cane have a one-click demo import. Aurelle and Vyvora have ready patterns you fill with your own content, or we set them up like the demo for $29.99."
  ],
  [
   "Can I try a theme before I buy?",
   "Yes. Every theme has a live demo you can browse on a computer or phone. It is a fixed copy of a sample store: menus and product pages work, while ordering, search, filters, accounts and forms are switched off."
  ],
 [
   "What is the $29.99 setup?",
   "We install the theme on your WordPress site and lay it out like the demo. It takes 2 to 3 days. Hosting, paid plugins and adding your product catalogue are not included."
  ],
  [
   "Does support come with the price?",
   "Yes. Lifetime support is included. We answer within 2 business days and help with installing the theme, its settings and bugs in the theme. Custom design and code changes are quoted separately."
  ],
  [
   "What if the theme is not right for me?",
   "Refunds follow our refund policy at www.ecomswiftllc.com/refund-policy."
  ],
  [
   "Will I get upgrades?",
   "Yes, upgrades are free. Write to support@ecomswiftllc.com and we send you the latest zip."
  ]
 ],
 "cta": {
  "h2": "Want a WordPress store built for you?",
  "p": "We set up WordPress and WooCommerce stores, add your products and adjust the design to your brand.",
  "btn": "Contact us",
  "href": "/contact"
 },
 "foot": "Prices are in US dollars and are one-time. Screenshots show demo stores with sample content. WordPress and WooCommerce are trademarks of their owners; these themes are made by Ecom Swift LLC and are not endorsed by them."
};
/* Themes that are written up above but not on sale yet. Empty this list to release them. */
var HOLD = [];
if (HOLD.length) {
  DATA.themes = DATA.themes.filter(function (t) { return HOLD.indexOf(t.id) < 0; });
  DATA.h1 = "WordPress themes for fashion stores";
  DATA.sub = "Two WooCommerce block themes from Ecom Swift LLC, $49.99 each, paid once. You get the download straight after checkout and upload it to your own WordPress site.";
  DATA.quick[0] = "$49.99 each, paid once";
  DATA.faq[0][1] = "Your own WordPress site that allows theme uploads, with the free WooCommerce plugin, WordPress 6.6 or newer and PHP 7.4 or newer.";
  DATA.faq[1][1] = "No. Aurelle and Vyvora come without photos or products; the screenshots show sample content.";
  DATA.faq[2][1] = "There is no one-click demo import. Both themes have ready patterns you fill with your own content, or we set them up like the demo for $29.99.";
}
PRE = WPRE; }
/* Affordable premium themes: wording for new and growing stores (owner order 2026-12-11). */
DATA.title = (WP ? "Affordable premium WordPress themes" : "Affordable premium Shopify themes") + " for new and growing stores | Ecom Swift LLC";
DATA.h1 = WP ? "Affordable premium WordPress themes for new and growing stores" : "Affordable premium Shopify themes for new and growing stores";
DATA.sub = WP
  ? "Looking for a cheap premium WordPress theme for your first online store? These WooCommerce themes are $49.99 each, paid once, with no monthly fee. Download straight after checkout and upload to your own site."
  : "Looking for a cheap premium Shopify theme for your first store? Each original Online Store 2.0 theme is $49.99, paid once, with no monthly fee. Pick one for your niche and download it straight away, or let our team set it up.";
DATA.quick[0] = WP ? "$49.99 each, paid once, no monthly fee" : "$49.99 per theme, paid once, no monthly fee";
DATA.faq.unshift.apply(DATA.faq, WP ? [
  ["What is the best affordable WordPress theme for a new online store?", "The best one is the one that fits what you sell. Each of these WooCommerce themes costs $49.99 once (regularly $99.99), with no monthly fee, so you choose by what you sell: natural furniture, beauty, luxury fashion or streetwear. You get lifetime support and free upgrades with every one."],
  ["Are cheap WordPress themes good enough for beginners?", "A low price is fine when the theme is built well. Ours are WooCommerce themes, so you change text, pictures and sections in the WordPress editor or Customizer without writing code. Aurelle and Vyvora ship with ready patterns you fill with your own content."],
  ["How much does a WordPress theme cost?", "$49.99 per theme, paid once, reduced from $99.99. There is no yearly fee for the theme. Setup like the demo is optional at $29.99. WordPress hosting and the free WooCommerce plugin are separate."]
] : [
  ["What is the best affordable Shopify theme for a new store?", "The best one is the theme that fits what you sell. Every theme here is $49.99 once (regularly $99.99), so price does not decide it. All of them use Online Store 2.0, work on phones and come with lifetime support. Start with the niche: fashion, streetwear, jewelry or pets."],
  ["Are cheap Shopify themes good enough for beginners?", "Often, yes, if the theme is well built. For a first store you want clear sections you can edit without code, product pages that work on phones, and support when you get stuck. Our themes have all three, for $49.99 paid once."],
  ["Do I need a premium theme to start selling?", "No. A free theme can sell, too. A premium theme saves you design time: you get ready home, product and collection layouts made for your niche, instead of building them yourself. At $49.99 once, with no monthly fee, it is a small cost for a first store."],
  ["How much does a Shopify theme cost?", "$49.99 per theme, paid once, reduced from $99.99. You can look at a free demo first. Setup like the demo is optional at $29.99, and you can add the free Sleek Bundles app for quantity breaks. Your Shopify plan is billed separately by Shopify."],
  ["Which theme should I pick when I am just starting or growing?", "Choose by what you sell. Pick a fashion theme for clothing, Vyvora for streetwear, Luxora for jewelry, VitaZen for supplements, Lumara or Rosewood for beauty and skincare, Hearthmere for grill, outdoor and holiday stores, Ironvale for gym and supplement stores, or PawElite for pets. If you are growing, look for quick add, a cart drawer and a place for quantity breaks on the product page. Not sure? Write to support@ecomswiftllc.com."]
]);
var ANIM = {"hollin-cane": [4.6, 5.5, 9], "ironvale": [3.369, 5.5, 9], "hearthmere": [4.6, 5.5, 9], "rosewood": [2.837, 5.5, 9], "lumara": 2.514, "vitazen": [1.5, 5.09, 9.0], "velora": [2.176, 3.377, 9], "luxora": [2.364, 5.5, 9], "vyvora": [4.6, 5.5, 9], "ourlet": [4.6, 5.5, 9], "footlight": [3.885, 5.5, 9], "pawelite": [1.608, 4.599, 8.962], "goldhound": [1.501, 4.21, 9], "regent": [1.771, 2.987, 8.331], "aurelle": [4.6, 5.5, 9], "dewmora": [2.944, 5.5, 9], "vyvora-wp": [3.824, 5.5, 9]};
DATA.themes.forEach(function (t) {
  var a = ANIM[t.id], d = t.gallery[0]; if (!a) return;
  t.gallery.unshift({ live: true, src: d.src, th: d.th, w: d.w, h: d.h, r: a, label: "Live preview", alt: t.name + " home page scrolling on a laptop, a tablet and a phone." });
});
var PAGE = WP ? { path: "/wordpress-themes", name: "WordPress themes" } : { path: "/shopify-themes", name: "Shopify themes" };
/* product page address -> theme id */
function slugId(s) { return WP ? ({ "dewmora-beauty": "dewmora", vyvora: "vyvora-wp" }[s] || s) : s; }
var SCENE_CSS = [
  ".scene{position:absolute;inset:0;display:block;container-type:size;overflow:hidden;pointer-events:none}",
  ".scene::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 72% 58% at 50% 42%,rgba(255,255,255,.4),transparent 72%)}",
  ".dark .scene::before{background:radial-gradient(ellipse 72% 58% at 50% 42%,rgba(255,255,255,.13),transparent 72%)}",
  ".dv{position:absolute;display:block}",
  ".scr{display:block;position:relative;overflow:hidden;background:#fff;width:var(--sw);height:var(--sh)}",
  ".lap{--z:1;left:10cqw;top:6.5cqw;width:80cqw;--sw:77.8cqw;--sh:48.6cqw;filter:drop-shadow(0 2.6cqw 2.8cqw rgba(0,0,0,.34))}",
  ".lid{display:block;position:relative;padding:1.1cqw;background:linear-gradient(160deg,#2e2f34,#0a0a0c 62%);border-radius:1.7cqw 1.7cqw .5cqw .5cqw;box-shadow:inset 0 0 0 .15cqw rgba(255,255,255,.17)}",
  ".lap .scr{border-radius:.5cqw}",
  ".cam{position:absolute;left:50%;top:.38cqw;width:.45cqw;height:.45cqw;margin-left:-.22cqw;border-radius:50%;background:#1c2331;box-shadow:inset 0 0 0 .1cqw #3b4458}",
  ".base{display:block;position:relative;height:2.3cqw;margin:0 -4.5cqw;background:linear-gradient(#e8eaed,#b5b9c0 55%,#8e929a);border-radius:.3cqw .3cqw 2.4cqw 2.4cqw/.3cqw .3cqw 1.6cqw 1.6cqw;box-shadow:inset 0 .15cqw 0 rgba(255,255,255,.75)}",
  ".base::after{content:'';position:absolute;left:50%;top:0;width:14cqw;height:.9cqw;margin-left:-7cqw;background:linear-gradient(#9a9ea5,#c7cacf);border-radius:0 0 1.2cqw 1.2cqw}",
  ".tab{left:2.2cqw;bottom:10cqw;padding:1.1cqw;--sw:21.8cqw;--sh:29cqw;--z:1.5;background:#0d0d10;border-radius:2.3cqw;box-shadow:0 0 0 .16cqw #55565c,0 0 0 .32cqw rgba(0,0,0,.22),0 2.2cqw 3.6cqw rgba(0,0,0,.42),0 .5cqw 1cqw rgba(0,0,0,.3)}",
  ".tab .scr{border-radius:1.2cqw}",
  ".pho{right:3.2cqw;bottom:10cqw;padding:.6cqw;--sw:10.4cqw;--sh:22.4cqw;--z:2.5;background:#0d0d10;border-radius:2.2cqw;box-shadow:0 0 0 .14cqw #55565c,0 0 0 .3cqw rgba(0,0,0,.22),0 2cqw 3.2cqw rgba(0,0,0,.45),0 .5cqw 1cqw rgba(0,0,0,.3)}",
  ".pho .scr{border-radius:1.7cqw}",
  ".isl{position:absolute;left:50%;top:1.2cqw;width:3.2cqw;height:.9cqw;margin-left:-1.6cqw;border-radius:1cqw;background:#050506}",
  ".scene .pg{display:block;width:max(calc(var(--sw)*var(--z)),calc(var(--sh)/var(--r)));margin-left:calc((var(--sw) - max(calc(var(--sw)*var(--z)),calc(var(--sh)/var(--r))))/2);height:auto;max-width:none;object-fit:fill;--ty:calc(max(var(--r)*var(--sw)*var(--z) - var(--sh),0cqw)*-1);transform:translate3d(0,0,0);will-change:transform;animation:espg var(--d,36s) ease-in-out infinite;animation-play-state:paused}",
  ".scene .tab .pg{animation-duration:var(--dt,36s);animation-delay:calc(var(--dt,36s)*-.3)}",
  ".scene .pho .pg{animation-duration:var(--dp,36s);animation-delay:calc(var(--dp,36s)*-.5)}",
  ".scene.on .pg{animation-play-state:running}",
  ".view.hold .scene .pg{animation-play-state:paused}",
  "@keyframes espg{0%,7%{transform:translate3d(0,0,0)}47%,55%{transform:translate3d(0,var(--ty),0)}95%,100%{transform:translate3d(0,0,0)}}",
  "@media (prefers-reduced-motion:reduce){.scene .pg{animation:none!important}.mo{display:none!important}}"
].join("");
var CSS = [
":host{display:block;--bg:#FFFFFF;--paper:#FFFFFF;--soft:#F8F7F4;--ink:#14120E;--ink2:#3A362D;--muted:#5E584B;--line:#E7E3D9;--line2:#D6D0C1;--gold:#B8923A;--gold-ink:#7A5A12;--gold-soft:#F5EDDA;--band:#14120E;--band-fg:#F5F1E6;--band-muted:#B9B09B;--band-gold:#DDB85F;--st-dark:#2A1D16;--st-paper:#E9DECB;--st-volt:#C8F032;--head:\"Schibsted Grotesk\",\"Segoe UI\",system-ui,sans-serif;--body:\"Hanken Grotesk\",\"Segoe UI\",system-ui,sans-serif;color-scheme:light}",
"*{box-sizing:border-box}",
".es{background:var(--bg);color:var(--ink);font-family:var(--body);font-size:15px;line-height:1.5;-webkit-font-smoothing:antialiased;padding:84px max(16px,env(safe-area-inset-right,0px)) 56px max(16px,env(safe-area-inset-left,0px));text-align:left}",
".wrap{max-width:1240px;margin:0 auto}",
".frame{background:var(--paper);border:1px solid var(--line2);border-radius:16px;overflow:hidden;container-type:inline-size;container-name:pg;box-shadow:0 24px 50px -36px rgba(20,18,14,.4)}",
"button,a{font:inherit}a{color:inherit}button{color:inherit}",
":focus-visible{outline:2px solid var(--gold-ink);outline-offset:2px}",
".in{padding-inline:clamp(14px,3.2cqi,40px)}",
"h1,h2,h3{margin:0;color:var(--ink);text-wrap:balance}",
".crumbs{padding-top:14px}.crumbs ol{display:flex;flex-wrap:wrap;margin:0;padding:0;list-style:none;font-size:13.5px;color:var(--muted)}.crumbs li:not(:last-child)::after{content:\"/\";margin:0 8px;opacity:.5}.crumbs a{color:var(--muted);text-decoration:underline;text-underline-offset:3px}.crumbs a:hover{color:var(--ink)}.crumbs [aria-current]{color:var(--ink);font-weight:600}",
".hero{padding-block:10px 16px;display:grid;gap:6px}",
".hero h1{font:700 clamp(25px,2.9cqi,36px)/1.1 var(--head);letter-spacing:-.03em}",
".hero .sub{color:var(--muted);font-size:clamp(15px,1.5cqi,16.5px);line-height:1.5;max-width:112ch;margin:0}",
".quick{display:flex;flex-wrap:wrap;gap:6px 22px;margin:6px 0 0;padding:0;list-style:none}",
".quick li{display:flex;align-items:center;gap:8px;font-weight:600;font-size:14px;color:var(--ink)}",
".tk{flex:none;width:22px;height:22px;border-radius:50%;background:var(--gold-soft);color:var(--gold-ink);display:grid;place-items:center}",
".jump{display:none;gap:8px;margin:10px 0 0;padding:0;list-style:none;flex-wrap:wrap}",
".jump button{border:1px solid var(--line2);background:var(--paper);border-radius:999px;min-height:44px;padding:0 16px;font-weight:600;font-size:14.5px;cursor:pointer}.jump button:hover{background:var(--gold-soft);border-color:var(--gold)}",
"@container pg (max-width:700px){.jump{display:flex}}",
".grid{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;padding-bottom:clamp(24px,3.4cqi,40px)}.grid>.card{flex:0 0 calc((100% - 28px)/3)}",
"@container pg (max-width:900px){.grid>.card{flex-basis:calc((100% - 14px)/2)}}",
"@container pg (max-width:640px){.grid>.card{flex-basis:100%}}",
".grid>.card[hidden]{display:none}",
".pick{margin:12px 0 0;border-radius:22px;overflow:hidden;background:radial-gradient(90% 110% at 78% 8%,#3B2F1B 0%,#1A160F 48%,#100E0A 100%);color:var(--band-fg);border:1px solid #2C2619}",
".top{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:clamp(16px,2.4cqi,32px);align-items:center;padding:clamp(16px,2cqi,24px) clamp(16px,3cqi,36px)}",
".badge{display:inline-flex;align-items:center;gap:9px;min-height:36px;padding:0 15px 0 12px;border:1px solid rgba(221,184,95,.45);border-radius:999px;background:rgba(221,184,95,.09);color:#F1DCA4;font:600 13.5px/1.2 var(--head);text-decoration:none}.badge:hover{background:rgba(221,184,95,.18)}.badge svg{flex:none;color:var(--band-gold)}",
".pick h1{color:#FBF7EC;font:700 clamp(25px,2.8cqi,35px)/1.08 var(--head);letter-spacing:-.035em;margin:10px 0 0;max-width:24ch}",
".pick .sub{margin:8px 0 0;color:#D8D0BD;font-size:clamp(14px,1.2cqi,15px);line-height:1.5;max-width:66ch}",
".cta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin:14px 0 0}",
".choose{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:44px;padding:0 24px;border:0;border-radius:999px;background:linear-gradient(180deg,#F0D284,#D9B156);color:#14120E;font:700 15.5px/1.2 var(--head);cursor:pointer;box-shadow:0 14px 34px -16px rgba(221,184,95,.85)}.choose:hover{background:#F3D993}",
".pick :focus-visible{outline:2px solid var(--band-gold);outline-offset:3px}",
".from{font-size:14px;color:#C7BEA8}.from b{color:#FBF7EC;font:700 17px var(--head)}.from s{margin-right:6px}",
".show{position:relative;aspect-ratio:16/10;min-width:0;width:100%;max-width:400px;justify-self:end}",
".show a{position:absolute;display:block;border-radius:14px;overflow:hidden;background:#fff;border:1px solid rgba(255,255,255,.22);box-shadow:0 30px 50px -26px rgba(0,0,0,.85)}",
".show img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;object-position:top}",
".show a:nth-child(1){width:66%;left:17%;top:15%;z-index:3}.show a:nth-child(2){width:48%;left:0;top:2%;z-index:1;transform:rotate(-6deg)}.show a:nth-child(3){width:48%;right:0;bottom:1%;z-index:2;transform:rotate(5deg)}",
".show a:hover{z-index:4;border-color:var(--band-gold)}",
".newt{position:absolute;left:10px;bottom:10px;padding:5px 11px;border-radius:999px;background:#14120E;color:#F1DCA4;font:700 12px/1.2 var(--head)}",
"@media (prefers-reduced-motion:no-preference){.show a{transition:transform .35s cubic-bezier(.2,.7,.2,1),border-color .2s}.show a:nth-child(1):hover{transform:translateY(-6px)}.show a:nth-child(2):hover{transform:rotate(-2deg) translateY(-6px)}.show a:nth-child(3):hover{transform:rotate(2deg) translateY(-6px)}}",
".offer{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:0;padding:0;list-style:none;border-top:1px solid rgba(221,184,95,.22);background:rgba(255,255,255,.028)}",
".offer li{padding:12px clamp(14px,2.2cqi,28px) 13px;border-left:1px solid rgba(221,184,95,.18)}.offer li:first-child{border-left:0}",
".offer h2{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 12px;margin:0;color:#FBF7EC;font:700 15px/1.3 var(--head);letter-spacing:-.01em}",
".offer h2 span{color:var(--band-gold);font-size:16px;white-space:nowrap}.offer h2 s{color:#A89F8A;font-weight:500;font-size:13.5px;margin-right:7px}",
".offer p{margin:4px 0 0;color:#C7BEA8;font-size:13px;line-height:1.45}",
"@container pg (max-width:700px){.top{grid-template-columns:minmax(0,1fr)}.show{display:none}.offer{grid-template-columns:minmax(0,1fr)}.offer li{border-left:0;border-top:1px solid rgba(221,184,95,.18);padding-block:9px 10px}.offer li:first-child{border-top:0}.offer p{font-size:12.5px}}",
".pick+.quick,.trust{margin:12px 0 0}.trust{display:flex;justify-content:center}",
  ".tog{display:none;width:100%;min-height:44px;align-items:center;justify-content:space-between;gap:10px;padding:0 14px;border:1px solid var(--line2);border-radius:12px;background:var(--paper);color:var(--ink);font:600 14px/1.3 var(--head);text-align:left;cursor:pointer}",
  ".tog::after{content:\"\";flex:none;width:8px;height:8px;margin-right:2px;border-right:2px solid var(--gold-ink);border-bottom:2px solid var(--gold-ink);transform:translateY(-2px) rotate(45deg)}.tog[aria-expanded=true]::after{transform:translateY(2px) rotate(225deg)}",
  "@container pg (max-width:640px){.tog.inc{border-width:1px 0 0;border-color:rgba(221,184,95,.22);border-radius:0;background:rgba(255,255,255,.028);color:#F1DCA4;padding:0 16px;font-size:13.5px}.tog.inc::after{border-color:var(--band-gold)}.tog.inc:not([aria-expanded=true])+.offer p{display:none}.offer li{padding-block:8px}.pick .top{padding-block:14px 16px}.pick h1{font-size:25px;margin-top:8px;max-width:none}.pick .sub{font-size:13.5px;line-height:1.45}.pick .cta{margin-top:12px;gap:8px 12px}.pick .choose{padding:0 18px;font-size:14.5px}.pick .badge{min-height:30px;font-size:12.5px}}",
  "@container pg (max-width:640px){.tog{display:flex}.tog+.quick{display:none;margin:0;padding:8px 14px 2px;justify-content:flex-start;flex-direction:column;gap:8px}.tog[aria-expanded=true]+.quick{display:flex}.tog.perks{margin-top:10px}.shelf{margin:16px 0 8px}.shelf .lede{display:none}}",
".shelf{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:0 20px;margin:26px 0 10px;scroll-margin-top:96px}.shelf h2{font:700 clamp(21px,2.4cqi,27px)/1.15 var(--head);letter-spacing:-.025em}.shelf p{margin:0;font-size:14px;color:var(--muted)}.shelf a{display:inline-flex;align-items:center;min-height:44px;font-weight:600;color:var(--ink);text-underline-offset:4px}",
".niches{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px;padding:0;list-style:none}",
".nb2{display:flex;align-items:center;gap:7px;min-height:50px;padding:5px 8px 5px 5px;border:1px solid var(--line2);border-radius:999px;background:var(--paper);color:var(--ink);cursor:pointer;text-align:left;font-family:inherit}",
".nb2:hover{border-color:var(--gold);background:#FCF9F0}.nb2[aria-pressed=true]{background:#14120E;border-color:#14120E;color:#FBF7EC}",
".stack{display:flex;padding-left:20px}.stack img{width:38px;height:38px;object-fit:cover;object-position:center;border-radius:50%;border:2px solid #fff;margin-left:-20px;background:#fff;box-shadow:0 3px 8px -4px rgba(0,0,0,.45)}",
".nb2 b{font:700 14.5px/1.2 var(--head);letter-spacing:-.01em}.nb2 span.ct{font-size:12.5px;color:var(--muted);min-width:1.6em;height:22px;padding:0 6px;display:inline-grid;place-items:center;border-radius:999px;background:var(--gold-soft)}.nb2[aria-pressed=true] span.ct{background:var(--band-gold);color:#14120E;font-weight:700}",
"@container pg (max-width:640px){.tog.ft{margin:0 0 10px}.niches{display:none;grid-template-columns:minmax(0,1fr);gap:4px;margin:-4px 0 12px}.tog[aria-expanded=true]+.niches{display:grid}.nb2{width:100%;min-height:44px;border-radius:12px;padding-block:3px}.nb2 span.ct{margin-left:auto}.stack{width:58px}.stack img{width:30px;height:30px}}",
".card{display:flex;flex-direction:column;min-width:0;border:1px solid var(--line2);border-radius:14px;background:var(--paper);overflow:hidden;scroll-margin-top:90px}",
".view{position:relative;aspect-ratio:4/3;background:var(--st-paper);overflow:hidden}",
".view.dark{background:var(--st-dark)}.view.volt{background:var(--st-volt)}",
".zoom{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;border:0;background:none;cursor:zoom-in;display:block}",
".zoom img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}",
".zoom.phone img{object-fit:contain;padding:10px 0}",
".zoom:focus-visible{outline-offset:-3px}",
".nav{position:absolute;top:50%;transform:translateY(-50%);width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:var(--ink);display:grid;place-items:center;cursor:pointer;box-shadow:0 6px 16px -8px rgba(0,0,0,.55)}",
".nav::after{content:\"\";position:absolute;inset:-6px}.nav:hover{background:#fff}.nav.p{left:8px}.nav.n{right:8px}",
".cap{position:absolute;left:8px;bottom:8px;max-width:calc(100% - 16px);background:rgba(20,18,14,.82);color:#fff;font-size:13px;font-weight:600;line-height:1;padding:7px 10px;border-radius:999px;pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
".thumbs{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(40px,1fr);gap:6px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;padding:8px 10px;border-bottom:1px solid var(--line);background:var(--soft)}",
".thumbs button{padding:0;height:44px;min-width:0;border:2px solid transparent;border-radius:8px;background:var(--line);overflow:hidden;cursor:pointer;opacity:.78}",
".thumbs button:hover{opacity:1}.thumbs button[aria-current=true]{border-color:var(--ink);opacity:1}",
".thumbs img{display:block;width:100%;height:100%;object-fit:cover}",
".cb{display:flex;flex-direction:column;gap:6px;padding:14px 16px 16px;flex:1}",
".tname{font-size:42px;line-height:1;color:var(--ink);margin-bottom:2px}",
".tname.f-hollin{font-family:Newsreader,Georgia,serif;font-weight:500}",
".tname.f-footlight{font-family:\"EB Garamond\",Georgia,serif;font-weight:500;letter-spacing:-.01em}",
".tname.f-ourlet{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:600;letter-spacing:-.005em}",
".tname.f-luxora{font-family:\"Playfair Display\",Georgia,serif;font-weight:500;letter-spacing:-.01em}",
".tname.f-dewmora{font-family:Newsreader,Georgia,serif;font-weight:500;font-size:34px;line-height:1.15}.hd .tname.f-dewmora{font-size:28px}.dets summary .tname.f-dewmora{font-size:20px;white-space:nowrap}.tname.f-aurelle{font-family:\"Instrument Serif\",Georgia,serif;font-weight:400}.tname.f-vyvorawp{font-family:Anybody,\"Arial Black\",sans-serif;font-weight:800;font-stretch:125%;font-size:34px;line-height:1.15}",
".tname.f-goldhound{font-family:\"EB Garamond\",Georgia,serif;font-weight:500}",
".tname.f-vitazen{font-family:Newsreader,Georgia,serif;font-weight:500}",
".tname.f-rosewood{font-family:\"Gilda Display\",Georgia,serif;font-weight:400;letter-spacing:.01em}",
".tname.f-ironvale{font-family:Archivo,sans-serif;font-weight:800;font-stretch:68%;text-transform:uppercase}",
".tname.f-hearthmere{font-family:Gloock,Georgia,serif;font-weight:400}",
".tname.f-lumara{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:600;letter-spacing:.01em}",
".tname.f-pawelite{font-family:\"Gilda Display\",Georgia,serif;font-weight:400;letter-spacing:.005em}",
".tname.f-regent{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:600;letter-spacing:.02em}",
".tname.f-velora{font-family:\"Playfair Display\",Georgia,serif;font-weight:500;letter-spacing:.1em;text-transform:uppercase}",
".tname.f-vyvora{font-family:\"Bricolage Grotesque\",var(--head);font-weight:800;letter-spacing:-.045em}",
".niche{margin:0;font:600 15px/1.3 var(--head);letter-spacing:-.005em;color:var(--gold-ink)}",
".tag{margin:0;color:var(--ink2);font-size:14.5px;line-height:1.5}",
"@container pg (min-width:1101px){.card .tname{font-size:35px}.card .tag{min-height:66px}}",
".hd{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 10px}.hd .tname{margin:0}",
".pr{display:flex;align-items:baseline;gap:5px}.pr b{font:700 24px/1 var(--head);letter-spacing:-.03em}.pr i{font-style:normal;color:var(--muted);font-size:13.5px}",
".meta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0 12px;min-height:44px}",
".acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:8px}",
".btn{flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:10px;border:1px solid var(--ink);background:var(--ink);color:var(--paper);padding:8px 14px;font-weight:600;font-size:14.5px;min-height:44px;text-decoration:none;cursor:pointer;transition:background .2s;font-family:inherit;white-space:nowrap}",
".btn:hover{background:#2A261E}",
".btn.ghost{background:transparent;color:var(--ink)}.btn.ghost:hover{background:var(--gold-soft)}",
".btn.gold{background:var(--band-gold);border-color:var(--band-gold);color:var(--ink);flex:none;padding-inline:22px}.btn.gold:hover{background:#E8C676}",
".sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
".was{font:500 14px/1 var(--head);color:#5c6270;text-decoration:line-through;margin-right:6px;white-space:nowrap}",
".demo-note{margin:0;font-size:13.5px;line-height:1.45;color:var(--muted)}.demo-note b{color:var(--ink);font-weight:700;letter-spacing:.03em;user-select:all}",
".lnk{display:inline-flex;align-items:center;min-height:44px;font-weight:600;font-size:14.5px;color:var(--ink);text-decoration:underline;text-underline-offset:4px;background:none;border:0;padding:0;cursor:pointer}.lnk:hover{color:var(--gold-ink)}",
".sec{padding-block:clamp(26px,4cqi,44px);border-top:1px solid var(--line)}",
".sec h2{font:700 clamp(23px,3cqi,30px)/1.15 var(--head);letter-spacing:-.02em;margin:0 0 16px}",
".dets{border:1px solid var(--line);border-radius:14px;overflow:hidden}",
".dets details{border-top:1px solid var(--line);scroll-margin-top:90px}.dets details:first-child{border-top:0}",
".dets summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;padding:12px 18px;min-height:64px}",
".dets summary::-webkit-details-marker{display:none}",
".dets summary .tname{font-size:30px;margin:0;flex:0 0 150px}",
".dets summary .sp{flex:1 1 240px;color:var(--muted);font-size:14.5px}",
".dets summary .pp{font:700 17px/1 var(--head);letter-spacing:-.02em}",
".dets summary::after{content:\"+\";font:400 26px/1 var(--body);color:var(--gold-ink);flex:none;margin-left:auto}.dets details[open] summary::after{content:\"\\2212\"}",
".dets summary:hover{background:var(--soft)}",
".dbody{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:18px clamp(20px,4cqi,48px);padding:6px 18px 22px;align-items:start}",
"@container pg (max-width:820px){.dbody{grid-template-columns:1fr}}",
".dbody .who{margin:0 0 14px;color:var(--ink2);font-size:15.5px;line-height:1.6;max-width:52ch}",
".dbody .acts{margin:14px 0 0}.dbody .acts .btn{flex:0 0 auto}",
".ticks{display:grid;gap:9px;margin:0;padding:0;list-style:none}",
".ticks li{display:grid;grid-template-columns:24px 1fr;gap:12px;font-size:14.5px;line-height:1.55;color:var(--ink2)}.ticks .tk{margin-top:1px}",
".facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));margin:0;padding:0;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--soft)}",
".facts>div{padding:10px 14px;border-left:1px solid var(--line)}.facts>div:first-child{border-left:0}",
".facts dt{font:600 12.5px/1.2 var(--body);color:var(--gold-ink);margin:0 0 4px}.facts dd{margin:0;font-size:14px;line-height:1.35;color:var(--ink)}",
"@container pg (max-width:620px){.facts>div{border-left:0;border-top:1px solid var(--line)}.facts>div:first-child{border-top:0}}",
".steps{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:0;padding:0;list-style:none}",
"@container pg (max-width:900px){.steps{grid-template-columns:1fr 1fr}}@container pg (max-width:560px){.steps{grid-template-columns:1fr}}",
".steps li{border:1px solid var(--line);border-radius:14px;padding:16px;background:var(--soft);display:grid;gap:6px;align-content:start}",
".num{width:30px;height:30px;border-radius:50%;background:var(--ink);color:var(--paper);display:grid;place-items:center;font:700 14px/1 var(--head)}",
".steps h3{font:700 17px/1.25 var(--head);letter-spacing:-.01em}.steps p{margin:0;color:var(--ink2);font-size:14.5px;line-height:1.55}",
".faq{display:grid;gap:0;max-width:820px;border:1px solid var(--line);border-radius:14px;overflow:hidden}",
".faq details{border-top:1px solid var(--line)}.faq details:first-child{border-top:0}",
".faq summary{list-style:none;cursor:pointer;padding:14px 20px;font:600 16px/1.35 var(--head);letter-spacing:-.01em;display:flex;justify-content:space-between;gap:16px;align-items:center;min-height:54px}",
".faq summary::-webkit-details-marker{display:none}.faq summary::after{content:\"+\";font:400 24px/1 var(--body);color:var(--gold-ink);flex:none}.faq details[open] summary::after{content:\"\\2212\"}",
".faq summary:hover{background:var(--soft)}",
".faq p{margin:0;padding:0 20px 18px;color:var(--ink2);font-size:15px;line-height:1.6;max-width:68ch}.faq p a{color:var(--ink);text-underline-offset:3px}",
".end{background:var(--band);color:var(--band-fg);display:flex;flex-wrap:wrap;gap:16px 28px;align-items:center;justify-content:space-between;padding-block:clamp(24px,4cqi,40px)}",
".end h2{font:700 clamp(21px,3cqi,28px)/1.15 var(--head);letter-spacing:-.02em;color:var(--band-fg);margin:0 0 6px}.end p{margin:0;color:var(--band-muted);max-width:56ch}",
".foot{margin:0;padding-block:16px 22px;color:var(--muted);font-size:13px;line-height:1.5;border-top:1px solid var(--line)}",
"dialog.lb{border:0;padding:0;background:transparent;width:min(96vw,1240px);max-width:none;max-height:none;margin:auto;color:#fff;overflow:visible}",
"dialog.lb::backdrop{background:rgba(12,10,7,.88)}",
".lb figure{margin:0;display:grid;gap:10px;justify-items:center}",
".lb img{display:block;max-width:100%;max-height:calc(100vh - 150px);width:auto;height:auto;object-fit:contain;border-radius:10px;background:#fff}",
".lb figcaption{font-size:14.5px;line-height:1.4;text-align:center;max-width:70ch;padding-inline:8px}",
".lb .x{position:absolute;top:-52px;right:0;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:var(--ink);display:grid;place-items:center;cursor:pointer}",
".lb .nav.p{left:4px}.lb .nav.n{right:4px}",
"@media (max-width:560px){.cap{font-size:12.5px}.lb .x{top:-50px}}",
SCENE_CSS,
".zoom.live>img{display:none}.zoom:not(.live)>.scene{display:none}.zoom .scene{pointer-events:none}",
".mo{position:absolute;top:8px;right:8px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:var(--ink);display:none;place-items:center;cursor:pointer;box-shadow:0 6px 16px -8px rgba(0,0,0,.55)}",
".mo::after{content:\"\";position:absolute;inset:-6px}.zoom.live~.mo{display:grid}.mo .pl,.view.hold .mo .ps{display:none}.view.hold .mo .pl{display:block}",
".thumbs button{position:relative}.lv{position:absolute;left:3px;bottom:3px;padding:2px 4px;border-radius:99px;background:rgba(20,18,14,.88);color:#fff;font:700 9px/1 var(--head);letter-spacing:.06em}",
"@media (prefers-reduced-motion:no-preference){.btn{transition:background .2s,border-color .2s}.thumbs button{transition:opacity .15s}}",
"@media (prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}",
"@media (max-width:560px){.es{padding:6px 0 40px}.frame{border:0;border-radius:0;box-shadow:none}.in{padding-inline:12px}.crumbs{padding-top:6px}.in.bleed{padding-inline:0}.pick{margin-top:6px;border-radius:0;border-inline:0}}"
].join("");
var host = null, R = null, cur = {}, lbId = null;
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function ic(p, w) { return '<svg width="' + (w || 14) + '" height="' + (w || 14) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>"; }
var CHECK = '<path d="M5 12.5l4.5 4.5L19 7.5"/>', LEFT = '<path d="M15 5l-7 7 7 7"/>', RIGHT = '<path d="M9 5l7 7-7 7"/>', CLOSE = '<path d="M6 6l12 12M18 6L6 18"/>';
function tick(t) { return '<li><span class="tk">' + ic(CHECK, 12) + "</span><span>" + esc(t) + "</span></li>"; }
function byId(id) { return DATA.themes.filter(function (x) { return x.id === id; })[0]; }
function nameOf(t) { return '<span class="tname f-' + t.font + '">' + esc(t.name) + "</span>"; }
function actions(t, inDetails) {
  var h = '<div class="acts"><a class="btn" href="' + esc(t.buy) + '">Buy ' + esc(t.name) + "</a>";
  if (t.demo) h += '<a class="btn ghost" href="' + esc(t.demo.url) + '" target="_blank" rel="noopener">' + (WP ? "Live demo" : "See demo") + '<span class="sr"> of ' + esc(t.name) + " (opens in a new tab)</span></a>";
  if (inDetails && t.docs) h += '<a class="btn ghost" href="' + esc(t.docs) + '">Documentation<span class="sr"> for ' + esc(t.name) + "</span></a>";
  return h + "</div>";
}
var MO = '<svg class="ps" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.5" height="14" rx="1"/><rect x="13.5" y="5" width="4.5" height="14" rx="1"/></svg><svg class="pl" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
/* Live cover: the theme's whole home page scrolls on a laptop, a tablet and a phone. Pictures live in home/themes/anim/<id>-l|t|p.webp (1000, 600, 360 wide). */
function scene(t, eager) {
  var A = t.gallery[0].r, real = A.length > 1, r = real ? A[0] : A, u = IMG + "anim/" + t.id + "-";
  /* real = true: tablet and phone pictures are true tablet and phone renders of the theme; otherwise they are a centred crop of the desktop page */
  var rt = real ? A[1] : r, rp = real ? A[2] : r;
  function dur(ratio, sw, sh, z) { var tr = Math.max(ratio * sw * z - sh, 1); return Math.round(Math.min(56, Math.max(26, 14 + 5 * tr / sh))); }
  var d = dur(r, 77.8, 48.6, 1), dt = real ? dur(rt, 21.8, 31.4, 1) : Math.round(d * 0.8), dp = real ? dur(rp, 10.4, 22.4, 1) : Math.round(d * 0.65);
  function im(k, w, ratio, lazy) { return '<img class="pg" src="' + u + k + '.webp?v=' + (real ? 2 : 1) + '" width="' + w + '" height="' + Math.round(w * ratio) + '" alt="" decoding="async"' + (lazy ? ' loading="lazy"' : "") + ">"; }
  return '<span class="scene" aria-hidden="true" style="--r:' + r + ";--d:" + d + "s;--dt:" + dt + "s;--dp:" + dp + 's">' +
    '<span class="dv lap"><span class="lid"><span class="cam"></span><span class="scr">' + im("l", 1000, r, !eager) + '</span></span><span class="base"></span></span>' +
    '<span class="dv tab"' + (real ? ' style="--r:' + rt + ';--z:1;--sh:31.4cqw"' : "") + '><span class="scr">' + im("t", 600, rt, true) + '</span></span>' +
    '<span class="dv pho"' + (real ? ' style="--r:' + rp + ';--z:1"' : "") + '><span class="scr">' + im("p", 360, rp, true) + '</span><span class="isl"></span></span></span>';
}
/* Motion runs only while a cover is on screen. */
function scenes(root) {
  var l = root.querySelectorAll(".scene"); if (!l.length) return;
  if (!("IntersectionObserver" in window)) { [].forEach.call(l, function (e) { e.classList.add("on"); }); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("on", e.isIntersecting); }); }, { threshold: 0.2 });
  [].forEach.call(l, function (e) { io.observe(e); });
}
function card(t, i) {
  var g = t.gallery, a = g[0];
  var h = '<article class="card" id="c-' + t.id + '" aria-labelledby="h-' + t.id + '" data-id="' + t.id + '">';
  h += '<div class="view ' + t.stage + '"><button type="button" class="zoom' + (a.fit === "phone" ? " phone" : "") + (a.live ? " live" : "") + '" data-zoom="' + t.id + '" aria-label="Enlarge screenshot: ' + esc(a.label) + '">';
  if (a.live) h += scene(t, i < 2);
  h += '<img' + (a.live ? "" : ' src="' + IMG + a.src + '"') + ' width="' + a.w + '" height="' + a.h + '" alt="' + esc(a.alt) + '"' + (i < 2 ? "" : ' loading="lazy"') + ' decoding="async"></button>';
  h += '<button type="button" class="mo" data-mo="1" aria-pressed="false" aria-label="Pause the live preview">' + MO + "</button>";
  h += '<button type="button" class="nav p" data-step="-1" data-g="' + t.id + '" aria-label="Previous screenshot of ' + esc(t.name) + '">' + ic(LEFT, 18) + "</button>";
  h += '<button type="button" class="nav n" data-step="1" data-g="' + t.id + '" aria-label="Next screenshot of ' + esc(t.name) + '">' + ic(RIGHT, 18) + "</button>";
  h += '<span class="cap" aria-live="polite" data-cap="' + t.id + '">' + esc(a.label) + "</span></div>";
  h += '<div class="thumbs" role="group" aria-label="' + esc(t.name) + ' screenshots" data-th="' + t.id + '">' + g.map(function (s, n) {
    return '<button type="button" data-g="' + t.id + '" data-n="' + n + '" aria-current="' + (n === 0 ? "true" : "false") + '" aria-label="' + esc(s.label) + '"><img src="' + IMG + s.th + '" width="240" height="180" alt="" loading="lazy" decoding="async">' + (s.live ? '<i class="lv" aria-hidden="true">LIVE</i>' : "") + "</button>";
  }).join("") + "</div>";
  h += '<div class="cb"><div class="hd"><h2 id="h-' + t.id + '" class="tname f-' + t.font + '">' + esc(t.name) + '</h2><span class="pr">' + was() + '<b>$' + esc(t.price) + "</b><i>once</i></span></div>";
  h += '<p class="niche">' + esc(t.niche) + '</p>' + (WP ? '<p class="tag">' + esc(t.tagline) + "</p>" : "") + actions(t, false);
  h += '<div class="meta">' + (t.demo && t.demo.password ? '<p class="demo-note">Demo password: <b>' + esc(t.demo.password) + "</b></p>" : "");
  h += '<button type="button" class="lnk" data-open="' + t.id + '">Details<span class="sr"> about ' + esc(t.name) + "</span></button></div>";
  return h + "</div></article>";
}
function was() { return '<s class="was"><span class="sr">original price </span>$99.99</s><span class="sr">, now </span>'; }
function detail(t) {
  var h = '<details id="d-' + t.id + '"><summary>' + nameOf(t) + '<span class="sp">' + esc(t.tagline) + '</span><span class="pp">' + was() + '$' + esc(t.price) + "</span></summary>";
  h += '<div class="dbody"><div><p class="who">' + esc(t.forWho) + "</p>";
  h += '<dl class="facts">' + t.facts.map(function (f) { return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("") + "</dl>" + actions(t, true);
  if (t.demo && t.demo.password) h += '<p class="demo-note">The demo store asks for a password. Enter <b>' + esc(t.demo.password) + "</b> to view it.</p>";
  h += '</div><ul class="ticks" aria-label="' + esc(t.name) + ' features">' + t.features.map(tick).join("") + "</ul></div></details>";
  return h;
}
/* Niche filter (Shopify page). A new theme only needs its id listed here; counts and previews follow. */
var NICHES = [
  { key: "all", label: "All themes" },
  { key: "fashion", label: "Clothing and fashion", ids: ["regent", "velora", "vyvora", "ourlet", "footlight"] },
  { key: "active", label: "Streetwear and activewear", ids: ["vyvora"] },
  { key: "jewelry", label: "Jewelry and watches", ids: ["luxora"] },
  { key: "outdoor", label: "Grill, outdoor and holiday", ids: ["hearthmere"] },
  { key: "pets", label: "Pet stores", ids: ["pawelite", "goldhound"] },
  { key: "health", label: "Health, fitness and supplements", ids: ["ironvale", "vitazen"] },
  { key: "beauty", label: "Beauty and skincare", ids: ["rosewood", "lumara"] }
];
function inNiche(n) { return DATA.themes.filter(function (t) { return !n.ids || n.ids.indexOf(t.id) > -1; }); }
function nicheNow() {
  var m = /[?&]niche=([a-z]+)/.exec(location.search), k = m ? m[1] : "all";
  return NICHES.some(function (n) { return n.key === k; }) ? k : "all";
}
function countText(n) { return n + (n === 1 ? " theme" : " themes"); }
function filterText(n) { return "Filter: " + n.label + " (" + inNiche(n).length + ")"; }
var SHIELD = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z"/><path d="M8.8 12.2l2.3 2.3 4.2-4.6"/></svg>';
function picker() {
  var on = nicheNow();
  var h = '<div class="in bleed"><section class="pick" aria-labelledby="pk"><div class="top"><div>';
  h += '<a class="badge" href="https://www.shopify.com/partners/directory/partner/waowy" target="_blank" rel="noopener">' + SHIELD + 'Shopify Select Partner<span class="sr">: view Ecom Swift LLC in the Shopify Partner Directory (opens in a new tab)</span></a>';
  h += '<h1 id="pk">' + esc(DATA.h1) + '</h1><p class="sub">' + esc(DATA.sub) + "</p>";
  h += '<div class="cta"><button type="button" class="choose" data-goto="shelf">Choose your theme</button><span class="from"><s><span class="sr">original price </span>$99.99</s><b>$49.99</b> once</span></div></div>';
  h += '<div class="show">' + DATA.themes.slice(0, 3).map(function (t, i) {
    var a = t.gallery[0];
    return '<a href="' + esc(t.buy) + '"><img src="' + IMG + a.src + '" width="' + a.w + '" height="' + a.h + '" alt="' + esc(t.name + " theme, " + t.niche.toLowerCase()) + '" decoding="async">' + (i === 0 ? '<span class="newt">Newest</span>' : "") + "</a>";
  }).join("") + "</div></div>";
  h += '<button type="button" class="tog inc" data-toggle aria-expanded="false">What each option includes</button><ul class="offer"><li><h2>Get the theme<span>$49.99</span></h2><p>The theme file, an install guide and the license, ready straight after checkout.</p></li>';
  h += '<li><h2>We set it up like the demo<span><s><span class="sr">regular price </span>$299</s>+$29.99</span></h2><p>Home, collection and product pages, your logo, colors and menus. Takes 2\u20133 days.</p></li>';
  h += '<li><h2>No store yet?<span>Free</span></h2><p>Add the setup and we build your store from scratch at no extra charge. Your Shopify plan is billed by Shopify.</p></li></ul></section></div>';
  h += '<div class="in"><button type="button" class="tog perks" data-toggle aria-expanded="false">License and support</button><ul class="quick trust">' + DATA.quick.slice(1).map(tick).join("") + "</ul>";
  h += '<div class="shelf" id="shelf"><h2 tabindex="-1">Affordable premium themes</h2><p><span class="lede">Made for new store owners and growing stores. Find your niche below. More niches are on the way. </span><a href="/contact">Tell us what you sell</a></p></div>';
  var now = NICHES.filter(function (x) { return x.key === on; })[0];
  h += '<button type="button" class="tog ft" data-toggle aria-expanded="false"><span data-ft>' + esc(filterText(now)) + '</span></button>';
  h += '<ul class="niches" aria-label="Filter themes by niche">' + NICHES.map(function (n) {
    var list = inNiche(n);
    return '<li><button type="button" class="nb2" data-niche="' + n.key + '" aria-pressed="' + (n.key === on) + '"><span class="stack" aria-hidden="true">' +
      list.slice(0, n.ids ? 1 : 3).map(function (t) { return '<img src="' + IMG + t.gallery[0].th + '" width="240" height="180" alt="" decoding="async">'; }).join("") +
      "</span><b>" + esc(n.label) + '</b><span class="ct">' + list.length + '<span class="sr">' + (list.length === 1 ? " theme" : " themes") + "</span></span></button></li>";
  }).join("") + '</ul><p class="sr" role="status" data-found></p></div>';
  return h;
}
function applyNiche(key) {
  var n = NICHES.filter(function (x) { return x.key === key; })[0] || NICHES[0], shown = 0;
  [].forEach.call(R.querySelectorAll(".grid>.card"), function (c) {
    var hit = !n.ids || n.ids.indexOf(c.getAttribute("data-id")) > -1; c.hidden = !hit; if (hit) shown++;
  });
  [].forEach.call(R.querySelectorAll("button[data-niche]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-niche") === n.key)); });
  var f = R.querySelector("[data-found]"); if (f) f.textContent = "Showing " + countText(shown);
  var ft = R.querySelector("[data-ft]"); if (ft) ft.textContent = filterText(n);
}
function build() {
  var h = '<div class="es"><div class="wrap"><div class="frame"><main>';
  h += '<nav class="crumbs in" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><span aria-current="page">' + PAGE.name + '</span></li></ol></nav>';
  if (WP) {
    h += '<section class="hero in"><h1>' + esc(DATA.h1) + '</h1><p class="sub">' + esc(DATA.sub) + "</p>";
    h += '<button type="button" class="tog perks" data-toggle aria-expanded="false">License and support</button><ul class="quick">' + DATA.quick.map(tick).join("") + "</ul>";
    h += '<ul class="jump" aria-label="Jump to a theme">' + DATA.themes.map(function (t) { return '<li><button type="button" data-jump="' + t.id + '">' + esc(t.name) + "</button></li>"; }).join("") + "</ul></section>";
  } else h += picker();
  h += '<section class="in" aria-label="Themes"><div class="grid">' + DATA.themes.map(card).join("") + "</div></section>";
  h += '<section class="sec in" aria-labelledby="hd"><h2 id="hd">' + esc(DATA.detailsH2) + '</h2><div class="dets">' + DATA.themes.map(detail).join("") + "</div></section>";
  h += '<section class="sec in" aria-labelledby="hs"><h2 id="hs">' + esc(DATA.stepsH2) + '</h2><ol class="steps">' + DATA.steps.map(function (s, n) { return '<li><span class="num" aria-hidden="true">' + (n + 1) + "</span><h3>" + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></li>"; }).join("") + "</ol></section>";
  h += '<section class="sec in" aria-labelledby="hq"><h2 id="hq">' + esc(DATA.faqH2) + '</h2><div class="faq">' + DATA.faq.map(function (q) { return "<details><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>"; }).join("") + "</div></section>";
  h += '<section class="in end"><div><h2>' + esc(DATA.cta.h2) + "</h2><p>" + esc(DATA.cta.p) + '</p></div><a class="btn gold" href="' + esc(DATA.cta.href) + '">' + esc(DATA.cta.btn) + "</a></section>";
  h += '<p class="in foot">' + esc(DATA.foot) + "</p>";
  h += '<dialog class="lb" aria-label="Screenshot viewer"><button type="button" class="x" data-close="1" aria-label="Close screenshot viewer">' + ic(CLOSE, 20) + '</button><figure><img alt="" src=""><figcaption></figcaption></figure>';
  h += '<button type="button" class="nav p" data-lbstep="-1" aria-label="Previous screenshot">' + ic(LEFT, 18) + '</button><button type="button" class="nav n" data-lbstep="1" aria-label="Next screenshot">' + ic(RIGHT, 18) + "</button></dialog>";
  return h + "</main></div></div></div>";
}
function show(id, n) {
  var t = byId(id), g = t.gallery;
  n = (n + g.length) % g.length; cur[id] = n;
  var s = g[n];
  var card = R.querySelector('[data-id="' + id + '"]');
  var z = card.querySelector(".zoom"), im = z.querySelector(":scope > img");
  if (!s.live) im.src = IMG + s.src;
  im.width = s.w; im.height = s.h; im.alt = s.live ? "" : s.alt;
  z.className = "zoom" + (s.fit === "phone" ? " phone" : "") + (s.live ? " live" : "");
  z.setAttribute("aria-label", "Enlarge screenshot: " + s.label);
  card.querySelector("[data-cap]").textContent = s.label;
  [].forEach.call(card.querySelectorAll(".thumbs button"), function (b, k) { b.setAttribute("aria-current", k === n ? "true" : "false"); });
  var st = card.querySelector(".thumbs"), on = st.querySelectorAll("button")[n].getBoundingClientRect(), box = st.getBoundingClientRect();
  if (on.left < box.left + 10) st.scrollLeft -= box.left + 10 - on.left; else if (on.right > box.right - 10) st.scrollLeft += on.right - box.right + 10;
  if (lbId === id) fillLb();
}
function fillLb() {
  var t = byId(lbId), s = t.gallery[cur[lbId] || 0], d = R.querySelector("dialog.lb");
  var im = d.querySelector("img"); im.src = IMG + s.src; im.alt = s.alt;
  d.querySelector("figcaption").textContent = t.name + ": " + s.label + " (" + ((cur[lbId] || 0) + 1) + " of " + t.gallery.length + ")";
}
function openDetails(id) {
  var el = R.querySelector("#d-" + id); if (!el) return;
  el.open = true;
  var rm = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  el.scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "start" });
  var sm = el.querySelector("summary"); if (sm && sm.focus) sm.focus({ preventScroll: true });
}
function bind() {
  if (!R) return;
  var dlg = R.querySelector("dialog.lb");
  /* a dropped connection leaves a screenshot broken: ask for it once more */
  R.addEventListener("error", function (e) {
    var im = e.target; if (!im || im.tagName !== "IMG") return;
    var u = im.getAttribute("src") || ""; if (!u || u.indexOf("?retry") > -1) return;
    setTimeout(function () { if (im.getAttribute("src") === u) im.src = u + "?retry=1"; }, 1200);
  }, true);
  R.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target : null; if (!t) return;
    var b;
    if (t.closest("button[data-goto]")) {
      var sh = R.querySelector("#shelf"), still = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
      if (sh) { sh.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" }); sh.querySelector("h2").focus({ preventScroll: true }); }
      return;
    }
    if ((b = t.closest("button[data-toggle]"))) { b.setAttribute("aria-expanded", String(b.getAttribute("aria-expanded") !== "true")); return; }
    if ((b = t.closest("button[data-niche]"))) {
      var key = b.getAttribute("data-niche"); applyNiche(key);
      var ftb = R.querySelector(".tog.ft");
      if (ftb && ftb.getAttribute("aria-expanded") === "true") { ftb.setAttribute("aria-expanded", "false"); ftb.focus({ preventScroll: true }); }
      var q = location.search.replace(/^\?/, "").split("&").filter(function (x) { return x && x.indexOf("niche=") !== 0; });
      if (key !== "all") q.push("niche=" + key);
      history.replaceState(history.state, "", location.pathname + (q.length ? "?" + q.join("&") : "") + location.hash);
      return;
    }
    if ((b = t.closest("button[data-mo]"))) { var on = b.closest(".view").classList.toggle("hold"); b.setAttribute("aria-pressed", on ? "true" : "false"); b.setAttribute("aria-label", on ? "Play the live preview" : "Pause the live preview"); return; }
    if ((b = t.closest("button[data-step]"))) { var id = b.getAttribute("data-g"); show(id, (cur[id] || 0) + +b.getAttribute("data-step")); return; }
    if ((b = t.closest(".thumbs button"))) { show(b.getAttribute("data-g"), +b.getAttribute("data-n")); return; }
    if ((b = t.closest("button[data-zoom]"))) { lbId = b.getAttribute("data-zoom"); fillLb(); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); return; }
    if ((b = t.closest("button[data-lbstep]"))) { show(lbId, (cur[lbId] || 0) + +b.getAttribute("data-lbstep")); return; }
    if (t.closest("button[data-close]")) { dlg.close(); return; }
    if (t === dlg) { dlg.close(); return; }
    if ((b = t.closest("button[data-open]"))) { openDetails(b.getAttribute("data-open")); return; }
    if ((b = t.closest("button[data-jump]"))) {
      var c = R.querySelector("#c-" + b.getAttribute("data-jump")); var rm = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
      if (c) c.scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "start" });
    }
  });
  R.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k !== "ArrowLeft" && k !== "ArrowRight") return;
    var d = k === "ArrowRight" ? 1 : -1;
    if (dlg.open) { e.preventDefault(); show(lbId, (cur[lbId] || 0) + d); return; }
    var th = e.target.closest ? e.target.closest(".thumbs") : null;
    if (th) {
      e.preventDefault(); var id = th.getAttribute("data-th"); show(id, (cur[id] || 0) + d);
      var bs = th.querySelectorAll("button"); if (bs[cur[id]]) bs[cur[id]].focus();
    }
  });
}
function ld() {
  var old = document.getElementById("es-themes-ld"); if (old) old.remove();
  var s = document.createElement("script"); s.type = "application/ld+json"; s.id = "es-themes-ld";
  var items = DATA.themes.map(function (t, i) {
    return { "@type": "ListItem", "position": i + 1, "item": { "@type": "Product", "name": t.title, "description": t.tagline + " " + t.forWho, "brand": { "@type": "Brand", "name": "Ecom Swift LLC" }, "image": t.gallery.filter(function (x) { return !x.live; }).map(function (g) { return IMG + g.src; }), "url": "https://www.ecomswiftllc.com" + t.buy, "offers": { "@type": "Offer", "price": t.price, "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://www.ecomswiftllc.com" + t.buy } } };
  });
  s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ecomswiftllc.com/" }, { "@type": "ListItem", "position": 2, "name": PAGE.name, "item": "https://www.ecomswiftllc.com" + PAGE.path }] },
    { "@type": "ItemList", "name": PAGE.name + " by Ecom Swift LLC", "itemListElement": items },
    { "@type": "FAQPage", "mainEntity": DATA.faq.map(function (q) { return { "@type": "Question", "name": q[0], "acceptedAnswer": { "@type": "Answer", "text": q[1] } }; }) }
  ] });
  document.head.appendChild(s);
}
function takeover() {
  var sp = document.querySelector("#SITE_PAGES") || document.querySelector("#PAGES_CONTAINER") || document.querySelector("main");
  if (!sp) return false;
  [].forEach.call(sp.children, function (c) {
    if (c === host) return;
    c.style.setProperty("position", "absolute", "important"); c.style.setProperty("width", "1px", "important"); c.style.setProperty("height", "1px", "important");
    c.style.setProperty("overflow", "hidden", "important"); c.style.setProperty("clip", "rect(0 0 0 0)", "important"); c.style.setProperty("opacity", "0", "important");
    c.setAttribute("aria-hidden", "true"); c.setAttribute("tabindex", "-1");
  });
  if (!host) {
    host = document.createElement("div"); host.id = "es-themes-host";
    R = host.attachShadow({ mode: "open" });
    R.innerHTML = "<style>" + CSS + "</style>" + build();
    bind();
    scenes(R);
    if (!WP) applyNiche(nicheNow());
  }
  if (!host.isConnected) sp.appendChild(host);
  return true;
}
var HIDE = "html.es-proc-page #SITE_PAGES>*:not(#es-themes-host){position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;opacity:0!important;pointer-events:none!important}html.es-proc-page,html.es-proc-page body{background:#FFFFFF!important}";
function ensureAssets() {
  if (!document.getElementById("es-themes-hide")) { var hs = document.createElement("style"); hs.id = "es-themes-hide"; hs.textContent = HIDE; document.head.appendChild(hs); }
  if (!document.getElementById("es-font")) { var l = document.createElement("link"); l.id = "es-font"; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&display=swap"; document.head.appendChild(l); }
  if (!document.getElementById("es-proc-font")) { var f = document.createElement("link"); f.id = "es-proc-font"; f.rel = "stylesheet"; f.href = "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&display=swap"; document.head.appendChild(f); }
  if (!document.getElementById("es-themes-font")) { var g = document.createElement("link"); g.id = "es-themes-font"; g.rel = "stylesheet"; g.href = "https://fonts.googleapis.com/css2?family=EB+Garamond:wght@500&family=Cormorant+Garamond:wght@600&family=Bricolage+Grotesque:wght@800&family=Playfair+Display:wght@500&family=Newsreader:opsz,wght@6..72,500&family=Instrument+Serif&family=Anybody:wdth,wght@125,800&family=Gilda+Display&family=Gloock&family=Archivo:wdth,wght@62..100,800&display=swap"; document.head.appendChild(g); }
}
/* Theme product pages: demo access under the description, questions under the payment buttons, other themes below, and no app promo section there. */
/* Setup offer: the themes that have it. The site's checkout service (post_themeSetup in the Wix backend) puts the theme,
   with its download, and the $29.99 setup fee on one order, with the buyer's email and WhatsApp number. */
var SETUP = { ironvale: 1, hearthmere: 1, rosewood: 1, lumara: 1, vitazen: 1, pawelite: 1, goldhound: 1, regent: 1, footlight: 1, ourlet: 1, vyvora: 1, luxora: 1, velora: 1, dewmora: 1, aurelle: 1, "vyvora-wp": 1, "hollin-cane": 1 };
function startCheckout(t, fresh, email, whatsapp) {
  var ctl = window.AbortController ? new AbortController() : null, timer = ctl && setTimeout(function () { ctl.abort(); }, 25000);
  function stop() { if (timer) clearTimeout(timer); }
  return fetch("/_functions/themeSetup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ theme: t.id, newStore: fresh, email: email, whatsapp: whatsapp }), signal: ctl ? ctl.signal : undefined })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function (j) { stop(); return j && j.checkoutUrl ? j.checkoutUrl : Promise.reject("empty"); }, function (e) { stop(); return Promise.reject(e); });
}
var PCSS = [
  ":host{display:block;position:relative;z-index:1;width:100%;min-width:0;--ink:#14120E;--ink2:#3A362D;--muted:#5E584B;--line:#E7E3D9;--line2:#D6D0C1;--gold-ink:#7A5A12;--gold-soft:#F8F2E3;--head:\"Schibsted Grotesk\",\"Segoe UI\",system-ui,sans-serif;--body:\"Hanken Grotesk\",\"Segoe UI\",system-ui,sans-serif;color-scheme:light}",
  "*{box-sizing:border-box}",
  ".p{font:400 15px/1.55 var(--body);color:var(--ink);text-align:left;-webkit-font-smoothing:antialiased;container-type:inline-size}",
  "h2{margin:0;font:700 22px/1.2 var(--head);letter-spacing:-.025em}h3{margin:0}",
  "a{color:inherit}",
  ":focus-visible{outline:2px solid var(--gold-ink);outline-offset:2px}",
  ".sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
".was{font:500 14px/1 var(--head);color:#5c6270;text-decoration:line-through;margin-right:6px;white-space:nowrap}",
  ".demo{display:flex;align-items:center;gap:8px;margin:4px 0 0;padding:5px;border:1px solid var(--line2);border-radius:999px;background:#fff}",
  ".dn{padding:0 4px 0 12px;font:700 14px/1.3 var(--head);letter-spacing:-.01em;white-space:nowrap}",
  ".copy{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-width:0;margin-left:auto;min-height:36px;padding:0 13px;border:0;border-radius:999px;background:var(--gold-soft);font:500 13px/1.2 var(--body);color:var(--ink);cursor:pointer;white-space:nowrap}.copy:hover{background:#F1E8CF}",
  ".copy .cl{color:var(--muted)}.pw{font:700 13.5px/1.2 var(--head);letter-spacing:.05em}.copy svg{flex:none}.copy .ok,.copy.done .cp{display:none}.copy.done .ok{display:block}",
  ".view{display:inline-flex;flex:none;align-items:center;justify-content:center;gap:7px;min-height:36px;padding:0 16px;border-radius:999px;background:#14120E;color:#fff;font:700 13.5px/1.2 var(--head);text-decoration:none;white-space:nowrap}.view:hover{background:#39342A}.view:only-child{flex:1 1 auto;min-height:44px}",
  "@media (pointer:coarse){.copy,.view{min-height:40px}}",
  "@container (max-width:400px){.dn{display:none}.demo{gap:5px}.copy{flex:1 1 auto;gap:5px;padding:0 8px;font-size:12.5px}.pw{font-size:13px;letter-spacing:.02em}.view{margin-left:auto;padding:0 12px;gap:5px;font-size:13px}}",
  ".addon{margin:0 0 8px}.nb{font-style:normal;white-space:nowrap}",
  ".box{border:1px solid var(--line2);border-radius:10px;background:#fff;overflow:hidden}.box.on{border-color:var(--gold-ink)}",
  ".row{display:grid;grid-template-columns:16px minmax(0,1fr) auto;gap:8px;align-items:center;min-height:36px;padding:6px 10px;cursor:pointer}.row+.row{border-top:1px solid var(--line)}.row:hover{background:#FCFAF4}.row.on{background:var(--gold-soft)}",
  ".row input{width:16px;height:16px;margin:0;accent-color:#14120E;cursor:pointer}",
  ".tx{font-weight:600;font-size:12.5px;line-height:1.35;text-wrap:balance}",
  ".am{display:flex;align-items:baseline;gap:6px;white-space:nowrap;font-size:12px;line-height:1.35}.am strong{font:700 12.5px/1.35 var(--head)}.am s{color:var(--muted)}",
  ".act{margin:8px 0 14px}.act[hidden]{display:none}",
  ".go{display:flex;align-items:center;justify-content:center;text-align:center;width:100%;min-height:42px;padding:8px 14px;border:0;border-radius:999px;background:#000;color:#fff;font:700 14px/1.3 var(--head);cursor:pointer}.go:hover{background:#2B2820}",
  "@media (pointer:coarse){.row{min-height:40px}.go{min-height:44px}}",
  "dialog{width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;padding:0;border:1px solid var(--line2);border-radius:18px;background:#fff;color:var(--ink);box-shadow:0 30px 80px rgba(20,18,14,.35)}",
  "dialog::backdrop{background:rgba(20,18,14,.62)}",
  "dialog form{display:grid;gap:14px;margin:0;padding:22px 22px 20px;font:400 15px/1.5 var(--body);text-align:left}",
  ".dh{display:grid;grid-template-columns:1fr 44px;gap:10px;align-items:start}.dh h2{font-size:21px;line-height:1.25;padding-top:8px}",
  ".dx{width:44px;height:44px;margin:0 -8px 0 0;border:0;border-radius:999px;background:transparent;color:var(--ink);cursor:pointer;font:400 26px/1 var(--body)}.dx:hover{background:var(--gold-soft)}",
  ".pick{display:flex;justify-content:space-between;gap:12px;margin:0;padding:10px 14px;border-radius:12px;background:var(--gold-soft);font-weight:600;font-size:14px;line-height:1.45}.pick strong{flex:none;font-family:var(--head)}",
  ".fl{display:grid;gap:5px}.fl label{font-weight:700;font-size:14px}",
  ".fl input{width:100%;min-height:48px;padding:0 14px;border:1px solid #8B8576;border-radius:12px;background:#fff;color:var(--ink);font:500 16px/1.3 var(--body)}",
  ".fl input[aria-invalid=true]{border:2px solid #A3261B}",
  ".fl .hint{margin:0;font-size:12.5px;color:var(--muted)}.fl input[aria-invalid=true]~.hint{display:none}.fl .err{margin:0;font-size:13px;font-weight:600;color:#A3261B}.fl .err:empty{display:none}",
  ".when{margin:0;padding:11px 14px;border:1px solid #C9AE6B;border-radius:12px;font-size:14px;line-height:1.5;color:var(--ink2)}.when b{color:var(--ink)}",
  ".pay{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;padding:10px 18px;border:0;border-radius:999px;background:#14120E;color:#fff;font:700 16px/1.3 var(--head);cursor:pointer}.pay:hover{background:#2B2820}.pay[aria-busy=true]{cursor:progress;opacity:.75}",
  ".fail{margin:0;font-size:13.5px;font-weight:600;color:#A3261B}.fail:empty{display:none}",
  ".priv{margin:0;font-size:12.5px;line-height:1.5;color:var(--muted);text-align:center}.priv a{text-underline-offset:3px}",
  "@media (max-width:480px){dialog form{gap:11px;padding:16px 16px 14px}.dh h2{font-size:19px}.when{font-size:13px}}",
  ".faq{margin-top:22px}.faq h2{font-size:19px;padding-bottom:8px;border-bottom:1px solid var(--line2)}",
  ".faq details{border-bottom:1px solid var(--line)}",
  ".faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:14px;min-height:48px;padding:10px 2px;font-weight:600;font-size:15px;line-height:1.35}",
  ".faq summary::-webkit-details-marker{display:none}",
  ".faq summary::after{content:\"\";flex:none;width:7px;height:7px;margin:-4px 4px 0 0;border-right:1.6px solid currentColor;border-bottom:1.6px solid currentColor;transform:rotate(45deg)}",
  ".faq details[open] summary::after{margin-top:3px;transform:rotate(225deg)}",
  ".faq details p{margin:0;padding:0 2px 14px;color:var(--ink2);font-size:14.5px}",
  ".faq details a{text-underline-offset:3px}",
  ".rw{padding:24px 20px 0}.rel{max-width:890px;margin:0 auto;padding:30px 0 48px;border-top:1px solid var(--line2)}",
  ".rh{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 20px;margin-bottom:16px}",
  ".rh a{display:inline-flex;align-items:center;min-height:44px;font-weight:600;text-underline-offset:4px}",
  ".rg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:0;padding:0;list-style:none}",
  "@container (max-width:680px){.rg{grid-template-columns:minmax(0,1fr)}}",
  ".c{display:flex;flex-direction:column;height:100%;border:1px solid var(--line2);border-radius:14px;overflow:hidden;background:#fff}",
  ".v{display:block;position:relative;aspect-ratio:4/3;overflow:hidden;background:#E9DECB}.v.dark{background:#2A1D16}.v.volt{background:#C8F032}",
  ".v img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}",
  ".cb{display:flex;flex-direction:column;gap:3px;flex:1;padding:12px 14px 14px}",
  ".nm{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:2px 10px}",
  ".nm h3{font-size:25px;line-height:1.15}",
  ".f-hollin{font-family:Newsreader,Georgia,serif;font-weight:500}.f-dewmora{font-family:Newsreader,Georgia,serif;font-weight:500}.nm h3.f-dewmora{font-size:22px}.f-aurelle{font-family:\"Instrument Serif\",Georgia,serif;font-weight:400}.f-vyvorawp{font-family:Anybody,sans-serif;font-weight:800;font-stretch:125%}.nm h3.f-vyvorawp{font-size:21px}",
  ".f-vitazen{font-family:Newsreader,Georgia,serif;font-weight:500}.f-hearthmere{font-family:Gloock,Georgia,serif;font-weight:400}.f-ironvale{font-family:Archivo,sans-serif;font-weight:800;font-stretch:68%;text-transform:uppercase}.f-rosewood{font-family:\"Gilda Display\",Georgia,serif;font-weight:400}.f-lumara{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:600}.f-pawelite{font-family:\"Gilda Display\",Georgia,serif;font-weight:400}.f-goldhound{font-family:\"EB Garamond\",Georgia,serif;font-weight:500}.f-regent{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:600}.f-footlight{font-family:\"EB Garamond\",Georgia,serif;font-weight:500}.f-ourlet{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:600}.f-luxora{font-family:\"Playfair Display\",Georgia,serif;font-weight:500}.f-velora{font-family:\"Playfair Display\",Georgia,serif;font-weight:500;letter-spacing:.1em;text-transform:uppercase}.f-vyvora{font-family:\"Bricolage Grotesque\",sans-serif;font-weight:800;letter-spacing:-.045em}",
  ".pr{font:700 15px var(--head)}",
  ".ni{margin:0 0 10px;color:var(--muted);font-size:14px}",
  ".acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto}",
  ".btn{flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #000;background:#000;color:#fff;font:600 14px/1 var(--body);text-decoration:none;white-space:nowrap}.btn:hover{background:#2B2820}",
  ".btn.g{background:#fff;color:#000;border-color:#8B8576}.btn.g:hover{background:var(--gold-soft);border-color:#000}",
  ".dp{margin:10px 0 0;font-size:13.5px;color:var(--ink2)}"
].join("");
var I_OUT = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg>';
var I_COPY = '<svg class="cp" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>' +
  '<svg class="ok" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 13l4 4 10-11"/></svg>';
function demoHtml(t) {
  if (!t.demo) return "";
  var n = esc(t.name);
  return '<div class="p"><div class="demo" role="group" aria-label="' + n + ' demo store">' + (WP ? "" : '<span class="dn">Live demo</span>') +
    (t.demo.password ? '<button type="button" class="copy" title="Copy password"><span class="cl">Password</span> <b class="pw">' + esc(t.demo.password) + "</b>" + I_COPY + '<span class="sr">, copy</span></button>' : "") +
    '<a class="view" href="' + esc(t.demo.url) + '" target="_blank" rel="noopener">' + (WP ? "Open live demo" : "Open demo") + I_OUT + '<span class="sr"> store (opens in a new tab)</span></a>' +
    "</div>" + (t.demo.password ? '<span class="sr say" role="status"></span>' : "") + "</div>";
}
function total(t) { return (Math.round((parseFloat(t.price) + 29.99) * 100) / 100).toFixed(2); }
function offerHtml(t) {
  if (!SETUP[t.id]) return "";
  var n = esc(t.name);
  return '<div class="p"><div class="addon"><div class="box" role="group" aria-label="Add-ons for ' + n + '">' +
    '<label class="row"><input type="checkbox" id="st" aria-labelledby="stl stp"><span class="tx" id="stl">Set up like the demo</span><span class="am" id="stp">' + (WP ? "" : '<s><span class="sr">regular price </span>$299</s>') + '<strong>+$29.99</strong></span></label>' +
    '<label class="row"><input type="checkbox" id="nw" aria-labelledby="nwl nwp"><span class="tx" id="nwl">' + (WP ? "I don’t have a website yet, build one for me" : "I don’t have a store yet, develop one for me") + '</span><span class="am" id="nwp"><strong>Free</strong></span></label>' +
    "</div>" +
    '<div class="act" hidden><button type="button" class="go" aria-haspopup="dialog">Buy theme + setup for $' + total(t) + '</button></div>' +
    '<span class="sr say" role="status"></span></div>' +
    '<dialog aria-labelledby="dt"><form novalidate>' +
    '<div class="dh"><h2 id="dt">Where should we reach you?</h2><button type="button" class="dx" aria-label="Close">×</button></div>' +
    '<p class="pick"><span class="what"></span><strong>$' + total(t) + '</strong></p>' +
    '<div class="fl"><label for="em">Email</label><input id="em" name="email" type="email" autocomplete="email" inputmode="email" maxlength="120" required aria-describedby="eme"><p class="err" id="eme" aria-live="polite"></p></div>' +
    '<div class="fl"><label for="wa">WhatsApp number</label><input id="wa" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" maxlength="24" required aria-describedby="wah wae"><p class="hint" id="wah">Start with your country code, like <i class="nb">+1 555 123 4567</i>.</p><p class="err" id="wae" aria-live="polite"></p></div>' +
    '<p class="when"><b>Your store takes <i class="nb">2–3 days</i> to complete.</b> Our team will contact you by email or WhatsApp once it is fully built. ' + (WP ? "Hosting, products and paid plugins are not included." : "Shopify plan, products and paid apps are not included.") + '</p>' +
    '<button type="submit" class="pay">Continue to payment</button>' +
    '<p class="fail" role="alert"></p>' +
    '<p class="priv">We use these details for your order only. <a href="/privacy-policy" target="_blank" rel="noopener">Privacy policy<span class="sr"> (opens in a new tab)</span></a></p>' +
    "</form></dialog></div>";
}
function wpFaq(t) {
  var dm = t.id === "dewmora", hc = t.id === "hollin-cane";
  return [
    ["What do I get after checkout?", "A download link on the confirmation page and by email. The zip holds the theme file" + (dm ? ", the companion plugin" : "") + ", a setup guide and the license."],
    ["How do I install the theme?", "Install the free WooCommerce plugin, then go to Appearance, Themes, Add New, Upload Theme, choose the theme file from the zip and activate it."],
    ["What do I need?", "Your own WordPress site that allows theme uploads, WordPress " + (hc ? "6.4" : dm ? "6.5" : "6.6") + " or newer, PHP 7.4 or newer and WooCommerce."],
    ["Are the demo photos and products included?", hc ? "Yes. One click imports 12 sample products with free Pexels stock photos, pages and menus. Replace the sample products, photos and reviews with your own before selling." : dm ? "Yes for the demo store: the included plugin imports sample products and original product artwork in one click. Replace sample reviews and results with your own before selling." : "No. The screenshots use sample photography and products. You add your own."],
    ["Are upgrades and support included?", "Yes. Upgrades are free and lifetime support is included. We answer within 2 business days and help with installing the theme, its settings and bugs in the theme. Custom design and code changes are quoted separately."],
    ["What happens after I buy the setup?", "We install " + t.name + " on your WordPress site and lay it out like the demo with your logo, colors and menus. It takes 2\u20133 days, and our team contacts you by email or WhatsApp. Hosting, paid plugins and your product catalogue are not included."],
    ["What if I do not have a website yet?", "Tick \u201cI don\u2019t have a website yet, build one for me\u201d above the Buy Now button. We build the site and add the theme. The site is yours, and you pay your own hosting and domain."]
  ];
}
function faqHtml(t) {
  var q = [
    ["What do I get after checkout?", "A download link on the confirmation page and by email. The zip holds the theme file, an install guide and the license."],
    ["How do I install the theme?", "In your Shopify admin open Online Store, Themes, Add theme, then Upload zip file and choose the theme file from the zip. Customize it unpublished, then publish."],
    ["Which Shopify plans can use it?", "Any plan that lets you upload a theme. " + t.name + " uses Online Store 2.0, the current Shopify theme architecture."],
    ["Can I use it on more than one store?", "One license covers one Shopify store. If you build for clients, buy one license for each client store."],
    ["Are upgrades and support included?", "Yes. Upgrades are free and lifetime support is included. We answer within 2 business days and help with installing the theme, its settings and bugs in the theme. Custom design, code changes and adding your products are paid services. For the latest zip, write to support@ecomswiftllc.com."],
    ["Are the demo photos and products included?", "No. The demo store uses sample photography and products. You get the theme with starter layouts that you fill with your own content."],
    ["What happens after I buy the setup?", "We install " + t.name + ", lay out the home, collection and product pages like the demo, and add your logo, colors and menus. It takes 2\u20133 days, and our team contacts you by email or WhatsApp once your store is complete. If you already have a store, we first ask you for access to it. Adding products, paid apps and code changes are not part of the setup."],
    ["What if I do not have a Shopify store yet?", "Tick \u201cI don\u2019t have a store yet, develop one for me\u201d above the Buy Now button. We build the store from scratch and add the theme. The store is yours, and you pay Shopify for its plan."]
  ];
  if (WP) q = wpFaq(t);
  if (!SETUP[t.id]) q = q.filter(function (x) { return !/buy the setup|do not have a Shopify store/.test(x[0]); });
  q = q.map(function (x) { return [x[0], esc(x[1])]; });
  q.push(["What if the theme is not right for me?", 'Refunds follow our <a href="/refund-policy">refund policy</a>.']);
  if (t.docs) q.push(["Where is the documentation?", '<a href="' + esc(t.docs) + '">Read the ' + esc(t.name) + " documentation</a>. It lists every section and setting."]);
  return '<div class="p"><section class="faq" aria-labelledby="fq"><h2 id="fq">Frequently asked questions</h2>' + q.map(function (x) { return "<details><summary>" + esc(x[0]) + "</summary><p>" + x[1] + "</p></details>"; }).join("") + "</section></div>";
}
function relHtml(t) {
  var others = DATA.themes.filter(function (o) { return o.id !== t.id; });
  if (WP) others.reverse();
  var cards = others.slice(0, 3).map(function (o) {
    var a = o.gallery[0];
    return '<li><article class="c"><a class="v ' + o.stage + '" href="' + esc(o.buy) + '" tabindex="-1" aria-hidden="true">' + (a.live ? scene(o, false) : '<img src="' + IMG + a.src + '" width="' + a.w + '" height="' + a.h + '" alt="" loading="lazy" decoding="async">') + '</a>' +
      '<div class="cb"><div class="nm"><h3 class="f-' + o.font + '">' + esc(o.name) + '</h3><span class="pr">' + was() + '$' + esc(o.price) + '</span></div><p class="ni">' + esc(o.niche) + "</p>" +
      '<div class="acts"><a class="btn" href="' + esc(o.buy) + '">View theme<span class="sr"> ' + esc(o.name) + "</span></a>" +
      (o.demo ? '<a class="btn g" href="' + esc(o.demo.url) + '" target="_blank" rel="noopener">' + (WP ? "Live demo" : "See demo") + '<span class="sr"> of ' + esc(o.name) + " (opens in a new tab)</span></a>" : "") +
      "</div>" + (o.demo && o.demo.password ? '<p class="dp">Demo password: <b>' + esc(o.demo.password) + "</b></p>" : "") + "</div></article></li>";
  }).join("");
  return '<div class="p rw"><section class="rel" aria-labelledby="rt"><div class="rh"><h2 id="rt">You may also like</h2><a href="' + PAGE.path + '">See all ' + PAGE.name + '</a></div><ul class="rg">' + cards + "</ul></section></div>";
}
function productPage() {
  var made = {}, curId = null, timer = 0;
  if (!document.getElementById("es-tp-hide")) {
    var st = document.createElement("style"); st.id = "es-tp-hide";
    st.textContent = "html.es-theme-product #comp-mjg51sco,html.es-theme-product #comp-mjhh67z1,html.es-theme-product #comp-mvtrtab4,html.es-theme-product reviewly-reviews,html.es-theme-product [data-es-promo]{display:none!important}";
    document.head.appendChild(st);
  }
  if (!document.getElementById("es-tp-buyoff")) {
    var bs = document.createElement("style"); bs.id = "es-tp-buyoff";
    bs.textContent = "html.es-theme-product [data-es-buyoff]{display:none!important}html.es-theme-product #es-tp-offer+*{margin-top:0!important}html.es-theme-product #es-tp-offer+* [data-hook=product-options]{margin-bottom:0!important}" +
      "html.es-theme-product [data-es-title]{margin-bottom:0!important}html.es-theme-product [data-es-price],html.es-theme-product [data-es-price]>*{margin-top:0!important;margin-bottom:0!important;padding-bottom:0!important}html.es-theme-product [data-es-price]>*{padding-top:4px!important}html.es-theme-product [data-es-price] [data-hook='PriceBreakdownDataHook.root']{margin-top:0!important}html.es-theme-product #es-tp-offer{margin-top:10px!important}";
    document.head.appendChild(bs);
  }
  function make(key, html) {
    var h = document.createElement("div"); h.id = "es-tp-" + key;
    h.attachShadow({ mode: "open" }).innerHTML = "<style>" + PCSS + SCENE_CSS + "</style>" + html;
    scenes(h.shadowRoot);
    return h;
  }
  function bindCopy(h, t) {
    var b = h.shadowRoot.querySelector(".copy"); if (!b) return;
    var s = h.shadowRoot.querySelector("[role=status]"), l = b.querySelector(".cl"), wait = 0;
    function say(label, spoken, ok) { l.textContent = label; s.textContent = spoken; b.classList.toggle("done", !!ok); clearTimeout(wait); wait = setTimeout(function () { l.textContent = "Password"; s.textContent = ""; b.classList.remove("done"); }, 2500); }
    b.addEventListener("click", function () {
      if (!navigator.clipboard) { say("Type it", "Copy did not work. Type the password into the demo store."); return; }
      navigator.clipboard.writeText(t.demo.password).then(function () { say("Copied", "Password copied.", true); }, function () { say("Type it", "Copy did not work. Type the password into the demo store."); });
    });
  }
  function bindOffer(h, t) {
    var R = h.shadowRoot, st = R.querySelector("#st"), nw = R.querySelector("#nw"), go = R.querySelector(".go"), dlg = R.querySelector("dialog");
    if (!st || !nw || !go || !dlg) return;
    var f = dlg.querySelector("form"), em = f.querySelector("#em"), wa = f.querySelector("#wa"), pay = f.querySelector(".pay"), fail = f.querySelector(".fail"), busy = false;
    function sync(announce) {
      var on = st.checked;
      go.textContent = (nw.checked ? "Buy theme + new store for $" : "Buy theme + setup for $") + total(t);
      R.querySelector(".act").hidden = !on;
      R.querySelector(".box").classList.toggle("on", on);
      st.closest("label").classList.toggle("on", on); nw.closest("label").classList.toggle("on", nw.checked);
      if (announce) R.querySelector(".say").textContent = on ? "Setup added. Total $" + total(t) + "." : "Setup removed. Theme only, $" + t.price + ".";
      h.setAttribute("data-on", on ? "1" : "");
      later();
    }
    function mark(i, msg) { i.setAttribute("aria-invalid", msg ? "true" : "false"); f.querySelector("#" + i.id + "e").textContent = msg; return !msg; }
    function checkEmail() { var v = em.value.trim(); return mark(em, !v ? "Enter your email address." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Check the email address, for example name@shop.com."); }
    function checkPhone() { var v = wa.value.trim(), d = v.replace(/\D/g, "").replace(/^00/, ""); return mark(wa, !v ? "Enter your WhatsApp number." : !/^(\+|00)[\d\s().-]+$/.test(v) ? "Start with your country code, for example +1 555 123 4567." : d.length < 8 || d.length > 17 ? "Check the number, it looks too short or too long." : ""); }
    function idle() { busy = false; pay.removeAttribute("aria-busy"); pay.textContent = "Continue to payment"; }
    function close() { if (dlg.open) dlg.close(); }
    st.addEventListener("change", function () { if (!st.checked) nw.checked = false; sync(true); });
    nw.addEventListener("change", function () { if (nw.checked) st.checked = true; sync(true); });
    go.addEventListener("click", function () {
      dlg.querySelector(".what").textContent = t.name + (nw.checked ? " theme + new store built for you" : " theme + setup like the demo");
      fail.textContent = ""; idle();
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      em.focus();
    });
    dlg.querySelector(".dx").addEventListener("click", close);
    var downOut = false;
    dlg.addEventListener("pointerdown", function (e) { downOut = e.target === dlg; });
    dlg.addEventListener("click", function (e) { if (downOut && e.target === dlg) close(); });
    dlg.addEventListener("close", function () { go.focus({ preventScroll: true }); });
    em.addEventListener("input", function () { if (em.getAttribute("aria-invalid") === "true") checkEmail(); });
    wa.addEventListener("input", function () { if (wa.getAttribute("aria-invalid") === "true") checkPhone(); });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (busy) return;
      var a = checkEmail(), b = checkPhone();
      if (!a || !b) { (a ? wa : em).focus(); return; }
      busy = true; fail.textContent = ""; pay.setAttribute("aria-busy", "true"); pay.textContent = "Opening checkout…";
      startCheckout(t, nw.checked, em.value.trim(), wa.value.trim()).then(function (url) { try { sessionStorage.setItem("es-kind", "setup"); } catch (e) {} location.href = url; })["catch"](function () {
        idle(); fail.textContent = "We could not open checkout. Try again, or email support@ecomswiftllc.com.";
      });
    });
    window.addEventListener("pageshow", function () { idle(); sync(false); });
    sync(false);
  }
  function buyButtons(col, off) {
    [].forEach.call(document.querySelectorAll("[data-es-buyoff]"), function (e) { if (!off || e.parentNode !== col) e.removeAttribute("data-es-buyoff"); });
    if (!off || !col) return;
    [].forEach.call(col.children, function (c) {
      if (!/^es-tp-/.test(c.id) && !c.hasAttribute("data-es-buyoff") && c.querySelector('[data-hook="buy-now-button"], iframe')) c.setAttribute("data-es-buyoff", "1");
    });
  }
  function tick() {
    timer = 0;
    var m = PRE.exec(location.pathname.replace(/\/+$/, "").toLowerCase()), t = m && byId(slugId(m[1])), de = document.documentElement, k;
    if (!t || curId !== t.id) { for (k in made) made[k].remove(); made = {}; curId = null; buyButtons(null, false); }
    if (!t) { if (de.classList.contains("es-theme-product")) de.classList.remove("es-theme-product"); return; }
    if (!de.classList.contains("es-theme-product")) de.classList.add("es-theme-product");
    if (!curId) { curId = t.id; made.demo = make("demo", demoHtml(t)); made.faq = make("faq", faqHtml(t)); made.rel = make("rel", relHtml(t)); made.offer = make("offer", offerHtml(t)); bindCopy(made.demo, t); bindOffer(made.offer, t); }
    if (!document.getElementById("comp-mjg51sco")) {
      [].forEach.call(document.querySelectorAll("#PAGES_CONTAINER section:not([data-es-promo])"), function (s) {
        if (/Want to Boost Sales/.test(s.textContent) && !s.querySelector('[data-hook="product-page"]')) s.setAttribute("data-es-promo", "1");
      });
    }
    var desc = document.querySelector('[data-hook="description-wrapper"]') || document.querySelector('[data-hook="description"]');
    var price = document.querySelector('[data-hook="product-prices-wrapper"]') || document.querySelector('[data-hook="product-title"]');
    if (!desc || !price) return;
    var left = desc.closest("section") || desc.parentNode, right = price.closest("section") || price.parentNode;
    if (!made.demo.isConnected) left.appendChild(made.demo);
    if (!made.faq.isConnected) right.appendChild(made.faq);
    [["data-es-price", '[data-hook="product-prices-wrapper"]'], ["data-es-title", '[data-hook="product-title"]']].forEach(function (m) {
      var e = right.querySelector(m[1]);
      while (e && e.parentNode !== right) e = e.parentNode;
      if (e && !e.hasAttribute(m[0]) && !(m[0] === "data-es-title" && e.hasAttribute("data-es-price"))) e.setAttribute(m[0], "1");
    });
    /* the setup add-on sits directly above the buy buttons */
    var buy = right.querySelector('[data-hook="buy-now-button"]');
    while (buy && buy.parentNode !== right) buy = buy.parentNode;
    if (buy && (made.offer.parentNode !== right || !(made.offer.compareDocumentPosition(buy) & 4))) right.insertBefore(made.offer, buy);
    buyButtons(right, made.offer.isConnected && made.offer.getAttribute("data-on") === "1");
    if (!made.rel.isConnected) {
      /* inside the page section that holds the product, so it sits directly under it */
      var box = desc.closest('section[id^="comp-"]') || document.querySelector("#PAGES_CONTAINER");
      if (box) box.appendChild(made.rel);
    }
  }
  function later() { if (!timer) timer = setTimeout(tick, 80); }
  ensureAssets();
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tick); else tick();
}
var done = false;
function ready() {
  ensureAssets();
  if (!takeover()) return false;
  document.documentElement.classList.add("es-proc-page");
  var pe = document.getElementById("es-pre"); if (pe) pe.remove();
  if (!done) { done = true; ld(); }
  return true;
}
var tries = 0;
function go() { if (ready()) return; if (++tries < 60) setTimeout(go, 150); }
function again() {
  if (!host) return;
  if (!document.documentElement.classList.contains("es-proc-page")) document.documentElement.classList.add("es-proc-page");
  var sp = document.querySelector("#SITE_PAGES") || document.querySelector("#PAGES_CONTAINER") || document.querySelector("main");
  if (!sp) return;
  if (!host.isConnected) sp.appendChild(host);
  [].forEach.call(sp.children, function (c) { if (c !== host && c.getAttribute("aria-hidden") !== "true") takeover(); });
}
// Page titles come from the site's SEO settings; do not overwrite document.title here.
if (PRE.test(P)) {
  try { productPage(); } catch (e) { /* keep the native page usable */ }
} else {
  try { new MutationObserver(again).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) { /* keep the native page usable */ }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
}
})();
