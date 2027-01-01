/* /pdf-tools, /online-tools and their tool pages: soft light page background, and the Wix text blocks (FAQ, steps, related tools) drawn as soft white cards (details/summary, no libraries). */
(function () {
  if (window.__esPdfFaq) return; window.__esPdfFaq = 1;
  var P = location.pathname;
  var M = /^\/(pdf-tools|online-tools)(\/[a-z0-9-]+)?\/?$/.exec(P), BASE = M ? '/' + M[1] : '/pdf-tools', ONL = BASE === '/online-tools';
  var HUB = !!M && !M[2], TOOL = !!M && !!M[2];
  var ALLN = ONL ? 'All tools' : 'All PDF tools', ALLS = ONL ? 'See all tools' : 'See all PDF tools', MORE = ONL ? 'More free tools' : 'More PDF tools';
  var INK = "#1B2342", SLATE = "#4F5B7C", LINE = "#E4E9F7", BLUE = "#3748CF";
  var GLASS = "background:#fff;border:1px solid #E4E9F7;box-shadow:0 1px 2px rgba(27,35,66,.04),0 14px 30px -24px rgba(27,35,66,.2)";
  var CSS = [
    ".es-faq-root{position:relative!important;height:auto!important;padding:0!important;--es-sans:'Schibsted Grotesk','Helvetica Neue',Arial,system-ui,sans-serif;font-family:var(--es-sans)!important;color:#1B2342;-webkit-font-smoothing:antialiased}",
    ".es-faq-root.es-hubroot{margin:0!important}",
    /* Wix gives the All tools grid box a negative bottom margin, which pushes the FAQ over the last cards */
    "html:has(.es-hubroot) div:has(>pdf-toolkit-app){margin-bottom:40px!important}",
    ".es-faq-root *{font-family:var(--es-sans)!important;letter-spacing:normal;box-sizing:border-box}",
    ".es-faq-root span{color:inherit!important;font-size:inherit!important;font-weight:inherit!important}",
    /* accordion (shared) */
    ".es-qa{border-radius:16px;" + GLASS + ";transition:border-color .3s,background .3s}",
    ".es-qa:hover{border-color:#BCC8F5}",
    ".es-qa[open]{border-color:#BCC8F5;background:#FBFCFF}",
    ".es-qa summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:72px;padding:12px 22px;border-radius:16px}",
    ".es-qa summary::-webkit-details-marker{display:none}",
    ".es-qa summary:focus-visible,.es-rg a:focus-visible,.es-back:focus-visible{outline:3px solid #4558E8;outline-offset:-3px}",
    ".es-qa h3{margin:0!important;font:600 clamp(1rem,1.3vw,1.1rem)/1.35 var(--es-sans)!important;letter-spacing:-.01em!important;color:#1B2342!important;text-align:left!important;text-wrap:balance}",
    ".es-pm{position:relative;flex:none;width:28px;height:28px;border-radius:50%;border:1px solid #C9D2F0;background:#fff;transition:background .3s}",
    ".es-pm::before,.es-pm::after{content:\"\";position:absolute;left:50%;top:50%;width:10px;height:1.5px;background:#3748CF;transform:translate(-50%,-50%);transition:transform .4s cubic-bezier(.22,.7,.2,1)}",
    ".es-pm::after{transform:translate(-50%,-50%) rotate(90deg)}",
    ".es-qa[open] .es-pm{background:#E9EDFF}",
    ".es-qa[open] .es-pm::after{transform:translate(-50%,-50%) rotate(0)}",
    ".es-ans{padding:0 22px 22px}",
    ".es-ans p{margin:0!important;max-width:66ch;font-size:16px!important;line-height:1.7!important;color:#4F5B7C!important;text-align:left!important}",
    ".es-ans a{color:#3748CF!important;text-decoration:underline!important;text-underline-offset:3px;text-decoration-color:rgba(55,72,207,.4)}",
    ".es-qa[open] .es-ans{animation:esAnsIn .45s cubic-bezier(.22,.7,.2,1)}",
    "@keyframes esAnsIn{from{opacity:0;transform:translateY(-6px)}}",
    /* hub FAQ: heading card + two columns */
    ".es-faq{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch;padding:0}",
    ".es-faq-col{display:flex;flex-direction:column;gap:12px;min-width:0}",
    ".es-faq-l{flex:1 1 auto;display:flex;flex-direction:column;padding:clamp(22px,2.4vw,32px);border-radius:18px;" + GLASS + "}",
    ".es-faq-l h2{margin:0!important;font:600 clamp(1.7rem,3vw,2.4rem)/1.08 var(--es-sans)!important;letter-spacing:-.025em!important;color:#1B2342!important;text-align:left!important;text-wrap:balance}",
    ".es-faq-l p{margin:14px 0 0!important;max-width:34ch;font-size:16px!important;line-height:1.55!important;color:#4F5B7C!important;text-align:left!important}",
    ".es-faq-l p:nth-of-type(1){margin-bottom:24px!important}",
    ".es-faq-l p:nth-of-type(2){margin-top:auto!important;padding-top:18px;border-top:1px solid #E4E9F7;max-width:none;font-size:15px!important;color:#4F5B7C!important}",
    ".es-faq-l a{color:#3748CF!important;text-decoration:underline!important;text-underline-offset:3px;text-decoration-color:rgba(55,72,207,.4)}",
    /* tool page: steps, FAQ list, related tools */
    ".es-tp{display:grid;gap:52px;padding:14px 0 40px}",
    ".es-tp h2{margin:0 0 18px!important;font:600 clamp(1.55rem,2.8vw,2rem)/1.15 var(--es-sans)!important;letter-spacing:-.025em!important;color:#1B2342!important;text-align:left!important;text-wrap:balance}",
    ".es-st{list-style:none!important;margin:0!important;padding:0!important;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}",
    ".es-st li{display:flex;gap:14px;align-items:flex-start;margin:0!important;padding:20px;border-radius:18px;" + GLASS + "}",
    ".es-st .n{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#E9EDFF;border:1px solid #CBD5F7;color:#3748CF;font:600 15px/1 var(--es-sans)!important}",
    ".es-st p{margin:3px 0 0!important;font-size:16px!important;line-height:1.55!important;color:#2B365F!important;text-align:left!important}",
    ".es-ql{display:grid;gap:12px}",
    ".es-rg{list-style:none!important;margin:0!important;padding:0!important;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}",
    ".es-rg li{margin:0!important}",
    ".es-rg a{display:flex;flex-direction:column;gap:6px;height:100%;padding:18px;border-radius:18px;text-decoration:none!important;color:#1B2342!important;" + GLASS + ";transition:border-color .25s,transform .25s,background .25s}",
    ".es-rg a:hover{border-color:#BCC8F5;transform:translateY(-2px);box-shadow:0 18px 34px -24px rgba(69,88,232,.35)}",
    ".es-rg strong{display:block;font:600 16.5px/1.3 var(--es-sans)!important;color:#1B2342!important}",
    ".es-rg em{display:block;font:400 14.5px/1.45 var(--es-sans)!important;font-style:normal;color:#4F5B7C!important}",
    ".es-all{margin-top:14px;display:inline-flex;align-items:center;gap:6px;color:#3748CF!important;font:600 15px var(--es-sans)!important;text-decoration:none!important}",
    ".es-all:hover{text-decoration:underline!important;text-underline-offset:4px}",
    /* Shopify tool pages: the same blocks, tighter and quieter */
    ".es-tp.es-shop{gap:28px;padding:6px 0 26px}",
    ".es-shop h2{margin:0 0 12px!important;font-size:clamp(1.3rem,2.2vw,1.55rem)!important}",
    ".es-shop .es-st{gap:10px}",
    ".es-shop .es-st li{gap:12px;padding:14px 16px;border-radius:14px}",
    ".es-shop .es-st p{font-size:15px!important;line-height:1.5!important}",
    ".es-shop .es-ql{gap:8px}",
    ".es-shop .es-qa{border-radius:14px}",
    ".es-shop .es-qa summary{min-height:54px;padding:8px 18px;border-radius:14px}",
    ".es-shop .es-qa h3{font-size:1rem!important}",
    ".es-shop .es-ans{padding:0 18px 16px}",
    ".es-shop .es-ans p{font-size:15px!important;line-height:1.6!important}",
    ".es-shop .es-rg{gap:10px}",
    /* website and store tool pages: the home page FAQ layout (heading card, two columns, round plus) on white */
    ".es-tp .es-fd{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:0;background:none}",
    ".es-tp .es-fd-c{display:flex;flex-direction:column;gap:10px;min-width:0}",
    ".es-tp .es-fd-h{padding:clamp(20px,2.4vw,30px);border-radius:18px;border:1px solid #E3E8F4;background:#fff}",
    ".es-tp .es-fd-h h2{margin:0!important;color:#0F1535!important;font:600 clamp(1.6rem,2.8vw,2.2rem)/1.08 var(--es-sans)!important;letter-spacing:-.025em!important}",
    ".es-tp .es-fd-h p{margin:12px 0 0!important;color:#4A5372!important;font-size:15.5px!important;line-height:1.55!important;max-width:34ch}",
    ".es-tp .es-fd-h p+p{margin-top:22px!important;padding-top:16px;border-top:1px solid #E3E8F4;max-width:none;font-size:14.5px!important}",
    ".es-tp .es-fd-h a{color:#3748CF!important;text-decoration:underline!important;text-underline-offset:3px}",
    ".es-tp .es-fd .es-qa{border-radius:16px;background:#fff;border:1px solid #E3E8F4;box-shadow:none}",
    ".es-tp .es-fd .es-qa:hover,.es-tp .es-fd .es-qa[open]{border-color:#B9C4EC;background:#fff}",
    ".es-tp .es-fd .es-qa summary{min-height:60px;padding:10px 20px;border-radius:16px}",
    ".es-tp .es-fd .es-qa h3{color:#0F1535!important;font-size:1rem!important;font-weight:600!important}",
    ".es-tp .es-fd .es-pm{border-color:#C9D2F0;background:#fff}",
    ".es-tp .es-fd .es-qa[open] .es-pm{background:#EEF1FF}",
    ".es-tp .es-fd .es-ans{padding:0 20px 18px}",
    ".es-tp .es-fd .es-ans p{color:#4A5372!important;font-size:15px!important;line-height:1.65!important}",
    "@media (max-width:820px){.es-tp .es-fd{grid-template-columns:1fr}}",
    /* the other blocks on these pages: white cards, hairline borders, no shadows */
    ".es-tp.es-shop .es-st li,.es-tp.es-shop .es-rg a{background:#fff;border:1px solid #E3E8F4;box-shadow:none}",
    ".es-tp.es-shop .es-rg a:hover{border-color:#B9C4EC;transform:none;box-shadow:none}",
    ".es-tp.es-shop h2{color:#0F1535!important}",
    ".es-tp.es-shop .es-st .n{background:#EEF1FF;border-color:#D5DCF6}",
    ".es-shop .es-rg a{gap:4px;padding:14px;border-radius:14px}",
    ".es-shop .es-rg strong{font-size:15.5px!important}",
    ".es-shop .es-rg em{font-size:13.5px!important}",
    ".es-shop .es-all{margin-top:10px}",
    "@media (max-width:860px){.es-faq{display:flex;flex-direction:column}.es-faq-col{display:contents}.es-faq-l p{max-width:46ch}.es-st{grid-template-columns:1fr}.es-rg{grid-template-columns:repeat(2,minmax(0,1fr))}.es-tp{gap:40px}}",
    "@media (max-width:440px){.es-rg{grid-template-columns:1fr}}",
    "@media (prefers-reduced-motion:reduce){.es-qa[open] .es-ans{animation:none}.es-pm,.es-pm::before,.es-pm::after,.es-rg a{transition:none}}"
  ].join("\n");

  // tool pages: heading, intro and the breadcrumb button
  var TCSS = [
    "main [data-testid=\"richTextElement\"] h1,main [data-testid=\"richTextElement\"] h1 span{font-family:'Schibsted Grotesk','Helvetica Neue',Arial,system-ui,sans-serif!important;font-weight:600!important;letter-spacing:-.03em!important;line-height:1.08!important;font-size:clamp(34px,4.6vw,50px)!important}",
    ".es-lede,.es-lede *{font-family:'Schibsted Grotesk','Helvetica Neue',Arial,system-ui,sans-serif!important;font-size:clamp(17px,1.6vw,19.5px)!important;line-height:1.6!important;color:#4F5B7C!important;font-weight:400!important}",
    ".es-backc [data-testid=\"linkElement\"]{width:100%!important;height:100%!important;display:flex!important;align-items:center;justify-content:center;border-radius:999px!important;background:#fff!important;border:1px solid #D2D9EE!important;transition:background .25s,border-color .25s}",
    ".es-backc:hover [data-testid=\"linkElement\"]{background:#EEF1FF!important;border-color:#BCC8F5!important}",
    ".es-backc [data-testid=\"linkElement\"] span{font:500 15px/1 'Schibsted Grotesk','Helvetica Neue',Arial,system-ui,sans-serif!important;color:#1B2342!important;letter-spacing:0!important}"
  ].join("\n");

  var SREL = {"add-text-to-photo":["youtube-thumbnail-maker","social-media-image-resizer","meme-sticker-maker"],"photo-filters":["photo-border-maker","photo-to-sketch","collage-maker"],"circle-crop":["passport-photo-maker","photo-filters","social-media-image-resizer"],"blur-image":["add-text-to-photo","photo-filters","social-media-image-resizer"],"social-media-image-resizer":["youtube-thumbnail-maker","bulk-product-photo-resizer","circle-crop"],"photo-border-maker":["collage-maker","photo-filters","color-palette-generator"],"instagram-post-maker":["instagram-story-maker","social-media-banner-maker","social-media-image-resizer","collage-maker"],"instagram-story-maker":["instagram-post-maker","social-media-banner-maker","add-text-to-photo","photo-filters"],"social-media-banner-maker":["instagram-post-maker","youtube-thumbnail-maker","free-logo-maker","social-media-image-resizer"],"menu-maker":["free-flyer-maker","free-poster-maker","qr-code-generator","business-card-maker"],"spell-checker":["paraphrasing-tool","readability-checker","word-counter"],"humanize-ai-text":["paraphrasing-tool","spell-checker","readability-checker"],"paraphrasing-tool":["spell-checker","text-summarizer","text-compare"],"text-summarizer":["paraphrasing-tool","article-writer","word-counter"],"article-writer":["headline-generator","spell-checker","text-summarizer"],"headline-generator":["article-writer","email-writer","youtube-thumbnail-maker"],"email-writer":["spell-checker","paraphrasing-tool","headline-generator"],"product-description-generator":["headline-generator","email-writer","bulk-product-photo-resizer"],"keyword-density-checker":["readability-checker","meta-tag-analyzer","keyword-combiner"],"robots-txt-generator":["xml-sitemap-generator","llms-txt-generator","meta-tag-analyzer"],"xml-sitemap-generator":["robots-txt-generator","hreflang-tag-generator","meta-tag-analyzer"],"hreflang-tag-generator":["xml-sitemap-generator","meta-tag-analyzer","robots-txt-generator"],"open-graph-preview":["meta-tag-analyzer","favicon-generator","youtube-thumbnail-maker"],"meta-tag-analyzer":["open-graph-preview","robots-txt-generator","hreflang-tag-generator"],"keyword-clustering-tool":["keyword-combiner","search-console-analyzer","negative-keyword-finder"],"keyword-combiner":["keyword-clustering-tool","negative-keyword-finder","keyword-density-checker"],"llms-txt-generator":["robots-txt-generator","xml-sitemap-generator","readability-checker"],"readability-checker":["keyword-density-checker","meta-tag-analyzer","markdown-to-html-converter"],"search-console-analyzer":["keyword-clustering-tool","meta-tag-analyzer","xml-sitemap-generator"],"google-review-link-generator":["signature-generator","business-card-maker","address-label-maker"],"wordpress-child-theme-generator":["wordpress-theme-json-generator","wordpress-plugin-boilerplate-generator","favicon-generator"],"wordpress-custom-post-type-generator":["wordpress-query-generator","wordpress-plugin-boilerplate-generator","wordpress-child-theme-generator"],"wordpress-theme-json-generator":["wordpress-child-theme-generator","color-palette-generator","json-formatter"],"wordpress-nginx-config-generator":["wordpress-plugin-boilerplate-generator","robots-txt-generator","xml-sitemap-generator"],"wordpress-plugin-boilerplate-generator":["wordpress-custom-post-type-generator","wordpress-query-generator","cron-expression-generator"],"wordpress-query-generator":["wordpress-custom-post-type-generator","wordpress-child-theme-generator","sql-formatter"],"shopify-section-schema-generator":["shopify-metafield-code-generator","shopify-size-chart-generator","json-formatter"],"shopify-size-chart-generator":["shopify-variant-generator","shopify-metafield-code-generator","product-catalog-maker"],"shopify-discount-calculator":["shopify-variant-generator","profit-report-generator","shopify-size-chart-generator"],"shopify-variant-generator":["shopify-discount-calculator","shopify-size-chart-generator","bulk-product-photo-resizer"],"shopify-metafield-code-generator":["shopify-section-schema-generator","json-formatter","shopify-variant-generator"],"shopify-robots-txt-generator":["robots-txt-generator","xml-sitemap-generator","llms-txt-generator"],"regex-tester":["json-formatter","sql-formatter","cron-expression-generator"],"sql-formatter":["json-formatter","regex-tester","json-to-csv-converter"],"html-formatter":["markdown-to-html-converter","json-formatter","sql-formatter"],"cron-expression-generator":["unix-timestamp-converter","regex-tester","json-formatter"],"markdown-to-html-converter":["html-formatter","readability-checker","word-cloud-generator"],"password-generator":["hash-generator","base64-encoder-decoder","jwt-decoder"],"cookie-editor":["jwt-decoder","json-formatter","unix-timestamp-converter"],"json-formatter":["json-to-csv-converter","jwt-decoder","base64-encoder-decoder"],"json-to-csv-converter":["json-formatter","base64-encoder-decoder","url-encoder-decoder"],"jwt-decoder":["base64-encoder-decoder","unix-timestamp-converter","hash-generator"],"base64-encoder-decoder":["url-encoder-decoder","jwt-decoder","hash-generator"],"url-encoder-decoder":["base64-encoder-decoder","json-formatter","unix-timestamp-converter"],"unix-timestamp-converter":["jwt-decoder","cookie-editor","json-formatter"],"hash-generator":["base64-encoder-decoder","jwt-decoder","url-encoder-decoder"],"calendar-maker":["invitation-maker","collage-maker","photo-to-sketch"],"invitation-maker":["calendar-maker","address-label-maker","certificate-maker"],"certificate-maker":["signature-generator","business-card-maker","invitation-maker"],"photo-to-sketch":["collage-maker","png-to-svg","calendar-maker"],"youtube-thumbnail-maker":["font-generator","collage-maker","free-poster-maker"],"business-card-maker":["free-logo-maker","email-signature-generator","qr-code-generator"],"collage-maker":["free-poster-maker","resize-image","meme-sticker-maker"],"font-generator":["free-logo-maker","color-palette-generator","word-cloud-generator"],"color-palette-generator":["free-logo-maker","font-generator","favicon-generator"],"word-cloud-generator":["font-generator","free-poster-maker","collage-maker"],"favicon-generator":["free-logo-maker","color-palette-generator","png-to-svg"],"png-to-svg":["product-background-remover","signature-generator","marketplace-photo-resizer"],"passport-photo-maker":["signature-generator","address-label-maker","marketplace-photo-resizer"],"signature-generator":["email-signature-generator","png-to-svg","passport-photo-maker"],"address-label-maker":["barcode-generator","packing-slip-generator","invoice-generator"],"business-name-generator":["email-signature-generator","invoice-generator","packaging-box-template-maker"],"bulk-product-photo-resizer":["marketplace-photo-resizer","product-background-remover","dimensional-weight-calculator"],"negative-keyword-finder":["profit-report-generator","amazon-main-image-checker","marketplace-photo-resizer"],"dimensional-weight-calculator":["packaging-box-template-maker","shipping-label-converter","packing-slip-generator"],"shopify-fee-calculator":["break-even-roas-calculator","bundle-profit-calculator","ecommerce-profit-margin-calculator"],"etsy-fee-calculator":["ebay-fee-calculator","shopify-fee-calculator","break-even-roas-calculator"],"ebay-fee-calculator":["etsy-fee-calculator","amazon-fba-fee-calculator","break-even-roas-calculator"],"amazon-fba-fee-calculator":["ebay-fee-calculator","break-even-roas-calculator","ecommerce-profit-margin-calculator"],"break-even-roas-calculator":["shopify-fee-calculator","bundle-profit-calculator","profit-report-generator"],"bundle-profit-calculator":["shopify-fee-calculator","break-even-roas-calculator","product-catalog-maker"],"google-serp-preview":["schema-markup-generator","website-seo-checker","utm-link-builder"],"schema-markup-generator":["google-serp-preview","website-seo-checker","utm-link-builder"],"utm-link-builder":["google-serp-preview","barcode-generator","website-seo-checker"],"shipping-label-converter":["packing-slip-generator","packaging-box-template-maker","barcode-generator"],"profit-report-generator":["chargeback-evidence-builder","invoice-generator","shipping-label-converter"],"store-migration-converter":["product-catalog-maker","profit-report-generator","gpsr-label-generator"],"product-catalog-maker":["store-migration-converter","invoice-generator","barcode-generator"],"chargeback-evidence-builder":["profit-report-generator","invoice-generator","packing-slip-generator"],"amazon-main-image-checker":["product-background-remover","marketplace-photo-resizer","product-catalog-maker"],"packaging-box-template-maker":["shipping-label-converter","barcode-generator","packing-slip-generator"],"gpsr-label-generator":["shipping-label-converter","barcode-generator","packaging-box-template-maker"],"invoice-generator":["packing-slip-generator","barcode-generator","email-signature-generator"],"packing-slip-generator":["invoice-generator","barcode-generator","marketplace-photo-resizer"],"barcode-generator":["packing-slip-generator","invoice-generator","product-background-remover"],"product-background-remover":["marketplace-photo-resizer","barcode-generator","invoice-generator"],"marketplace-photo-resizer":["product-background-remover","barcode-generator","packing-slip-generator"],"email-signature-generator":["invoice-generator","packing-slip-generator","barcode-generator"],"free-logo-maker":["free-flyer-maker","free-poster-maker","meme-sticker-maker"],"free-flyer-maker":["free-poster-maker","free-logo-maker","meme-sticker-maker"],"free-poster-maker":["free-flyer-maker","free-logo-maker","meme-sticker-maker"],"meme-sticker-maker":["free-logo-maker","free-poster-maker","free-flyer-maker"],"website-cms-detector":["shopify-theme-detector","shopify-app-detector","website-status-checker"],"website-speed-checker":["website-seo-checker","website-cms-detector","website-status-checker"],"website-seo-checker":["website-speed-checker","website-cms-detector","website-status-checker"],"website-status-checker":["website-speed-checker","website-seo-checker","website-cms-detector"],"ecommerce-profit-margin-calculator":["store-policy-generator","shopify-csv-validator"],"store-policy-generator":["ecommerce-profit-margin-calculator","shopify-csv-validator","shopify-redirect-mapper"],"shopify-theme-detector":["shopify-app-detector","website-cms-detector","shopify-store-info-checker"],"shopify-app-detector":["shopify-theme-detector","website-speed-checker","website-cms-detector"],"shopify-store-product-viewer":["shopify-store-info-checker","shopify-theme-detector","shopify-app-detector"],"shopify-store-info-checker":["shopify-store-product-viewer","shopify-theme-detector","website-status-checker"],"shopify-csv-validator":["shopify-redirect-mapper","ecommerce-profit-margin-calculator","store-policy-generator"],"shopify-redirect-mapper":["shopify-csv-validator","store-policy-generator","ecommerce-profit-margin-calculator"],"wordpress-theme-detector":["wordpress-plugin-detector","wordpress-version-checker","website-cms-detector"],"wordpress-plugin-detector":["wordpress-theme-detector","wordpress-version-checker","website-speed-checker"],"wordpress-version-checker":["wordpress-theme-detector","wordpress-plugin-detector","website-cms-detector"],"wordpress-security-checker":["wordpress-htaccess-generator","wordpress-plugin-detector","wordpress-version-checker"],"wp-config-generator":["wordpress-salt-generator","wordpress-htaccess-generator","wordpress-security-checker"],"wordpress-htaccess-generator":["wordpress-security-checker","wordpress-robots-txt-generator","wp-config-generator"],"wordpress-robots-txt-generator":["website-seo-checker","wordpress-htaccess-generator","wordpress-version-checker"],"wordpress-search-and-replace":["wp-config-generator","wordpress-salt-generator","wordpress-security-checker"],"wordpress-salt-generator":["wordpress-version-checker","wordpress-theme-detector","store-policy-generator"]};
  var BLURB = {
    "social-media-video-downloader": "One box for TikTok, Instagram, Facebook, X, Pinterest, Snapchat and Threads videos and pictures.", "tiktok-video-downloader": "Save a public TikTok video as a clean MP4 without the watermark, plus its sound.", "instagram-video-downloader": "Save public Instagram reels and videos as MP4 files.", "instagram-image-downloader": "Save the pictures of a public Instagram post, including every slide of a carousel.", "facebook-video-downloader": "Save public Facebook videos and reels in HD or SD.", "facebook-image-downloader": "Save a public Facebook photo in the size shown on its photo page.", "x-video-downloader": "Save videos and GIFs from public posts on X, formerly Twitter.", "x-image-downloader": "Save every picture of a public post on X in original size.", "pinterest-video-downloader": "Save the video from a public pin as an MP4.", "pinterest-image-downloader": "Save the picture of a public pin in the largest size available.", "snapchat-video-downloader": "Save public Snapchat Spotlight videos as MP4 files.", "threads-video-downloader": "Save the video from a public Threads post as an MP4.", "threads-image-downloader": "Save every picture from a public Threads post.",
    'business-card-maker': 'Design a two-sided business card and get a print-ready PDF.', 'collage-maker': 'Arrange photos in grids and shapes for print or social posts.', 'font-generator': 'Copy fancy text styles, or turn your words into styled artwork.', 'color-palette-generator': 'Build palettes, pick colors from a photo and check contrast.', 'word-cloud-generator': 'Turn any text or list into a word cloud in the shape you choose.', 'favicon-generator': 'Make a favicon from an image, letters or an emoji, with every size.', 'calendar-maker': 'Make a printable calendar with your photos, holidays and own dates.', 'invitation-maker': 'Design birthday, wedding and event invitations to print or send.', 'certificate-maker': 'Create certificates and awards, one at a time or from a list of names.', 'photo-to-sketch': 'Turn a photo into a pencil sketch, line art or a coloring page.', 'youtube-thumbnail-maker': 'Make video thumbnails, channel banners and social covers.', 'cookie-editor': 'Edit exported cookies and convert JSON, cookies.txt and header strings.', 'json-formatter': 'Format, validate, repair, minify and browse JSON.', 'json-to-csv-converter': 'Turn JSON into a CSV table, or a CSV file into JSON.', 'jwt-decoder': 'Read a token, see when it expires and check its signature.', 'base64-encoder-decoder': 'Encode or decode Base64 text and files.', 'url-encoder-decoder': 'Encode or decode links and edit their parameters.', 'unix-timestamp-converter': 'Convert epoch time to a date, or a date to epoch time.', 'hash-generator': 'Create MD5, SHA-1, SHA-256 and SHA-512 hashes of text or files.', "keyword-density-checker": "Count words and phrases in any text or page code.", "robots-txt-generator": "Build a robots.txt file and test which pages it blocks.", "xml-sitemap-generator": "Turn a list of links into a sitemap, or check one you have.", "hreflang-tag-generator": "Create and check hreflang tags for languages and countries.", "open-graph-preview": "See how a link looks when shared, and copy the tags.", "meta-tag-analyzer": "Check a page’s titles, headings, links and tags from its code.", "keyword-clustering-tool": "Group a long keyword list into topics and pages.", "keyword-combiner": "Mix word lists into every useful keyword combination.", "llms-txt-generator": "Create an llms.txt file that points AI tools to your key pages.", "readability-checker": "Score text by grade level and find sentences to simplify.", "search-console-analyzer": "Find quick wins in a Google Search Console export.", "google-review-link-generator": "Make a direct review link, QR code and printable card.", "wordpress-child-theme-generator": "Create a ready-to-install child theme ZIP for any theme.", "wordpress-custom-post-type-generator": "Generate post type and taxonomy code, with every label.", "wordpress-theme-json-generator": "Set colors, fonts and spacing for a block theme.", "wordpress-nginx-config-generator": "Build an Nginx server block for WordPress with caching and SSL.", "wordpress-plugin-boilerplate-generator": "Start a plugin with clean code and only the parts you need.", "wordpress-query-generator": "Build WP_Query code for any list of posts or products.", "shopify-section-schema-generator": "Design section settings and blocks and copy the Liquid.", "shopify-size-chart-generator": "Make a size chart with inches and centimeters for any product.", "shopify-discount-calculator": "See what a sale does to price, profit and break-even volume.", "shopify-variant-generator": "Create every size and color combination as an import CSV.", "shopify-metafield-code-generator": "Get the right Liquid for any metafield or metaobject.", "shopify-robots-txt-generator": "Create a robots.txt.liquid file with your own crawl rules.", "regex-tester": "Test a pattern live, see every match and read what it means.", "sql-formatter": "Make SQL readable for MySQL, PostgreSQL, SQL Server and more.", "html-formatter": "Tidy or minify HTML, CSS and XML and find unclosed tags.", "cron-expression-generator": "Build a cron schedule and see its next run times.", "markdown-to-html-converter": "Convert Markdown to clean HTML, or HTML back to Markdown.", "password-generator": "Create strong passwords, passphrases, PINs and UUIDs.", "add-text-to-photo": "Add captions, quotes and headings to a picture, with outlines, shadows and premium fonts.", "photo-filters": "Adjust light and color and apply film-style filters to your photos in the browser.", "circle-crop": "Crop a photo into a circle or rounded square and size it for any profile.", "blur-image": "Blur a whole photo or its background, or cover parts of it with blur or large pixels.", "social-media-image-resizer": "Resize one photo for Instagram, Facebook, YouTube and more, one at a time or all at once.", "photo-border-maker": "Add a border, frame, matte or polaroid edge to a photo for print or posts.", "instagram-post-maker": "Design feed posts and carousels from ready-made templates.", "instagram-story-maker": "Make story and reel covers with room for buttons and names.", "social-media-banner-maker": "Banners for YouTube, Facebook, X, LinkedIn and Twitch.", "menu-maker": "Restaurant, cafe and bar menus, ready to print.", "spell-checker": "Find spelling and grammar mistakes and fix them with one click, in US or UK English.", "humanize-ai-text": "Replace stock phrases and stiff wording in a draft with plain, natural English.", "paraphrasing-tool": "Reword sentences to be simpler, shorter, more formal or more casual, and compare the change.", "text-summarizer": "Cut a long text down to its main sentences, key points and key terms.", "article-writer": "Answer short questions and get a structured draft with headings and search details.", "headline-generator": "Get title ideas for blogs, videos, emails and ads, with length checks.", "email-writer": "Write clear business emails for refunds, quotes, reminders, replies and more.", "product-description-generator": "Turn product facts into titles, bullets and descriptions for Shopify, Amazon, Etsy and eBay.", 'png-to-svg': 'Turn logos and artwork into clean, scalable SVG files.', 'passport-photo-maker': 'Crop to the official head size and print a true-size sheet.', 'signature-generator': 'Type, draw or photograph a signature and get a transparent PNG.', 'address-label-maker': 'Print address and product labels from a spreadsheet.', 'business-name-generator': 'Brand and store names, each with the reason it works.',
    'bulk-product-photo-resizer': 'Resize, rename and compress hundreds of photos at once.', 'negative-keyword-finder': 'Find wasted ad spend in Amazon and Google search terms.', 'dimensional-weight-calculator': 'Billable parcel weight, and the box cut that lowers it.',
    'shopify-fee-calculator': 'Card and third-party fees, profit and the price you need.', 'etsy-fee-calculator': 'Listing, transaction, payment and ad fees per sale.', 'ebay-fee-calculator': 'Final value fees by category, ads and profit per sale.', 'amazon-fba-fee-calculator': 'Referral fees, FBA costs and profit per unit.', 'break-even-roas-calculator': 'The ad return you need before an order makes money.', 'bundle-profit-calculator': 'Check profit on bundles and quantity discounts.', 'google-serp-preview': 'Preview titles and descriptions and copy the meta tags.', 'schema-markup-generator': 'JSON-LD for products, FAQs, local businesses and more.', 'utm-link-builder': 'Tagged campaign links in bulk, with QR codes.',
    'shipping-label-converter': 'Turn A4 and Letter labels into 4x6 thermal labels.', 'profit-report-generator': 'Real profit by product from your export files.', 'store-migration-converter': 'WooCommerce, Etsy and more into Shopify files.', 'product-catalog-maker': 'Wholesale line sheets and catalogs from a CSV.', 'chargeback-evidence-builder': 'A dispute evidence pack with a rebuttal letter.', 'amazon-main-image-checker': 'Check and fix white background, fill and size.', 'packaging-box-template-maker': 'Custom packaging dielines in PDF, SVG and DXF.', 'gpsr-label-generator': 'EU product safety labels in seven languages.',
    'invoice-generator': 'Make a clean PDF invoice with your logo, tax and shipping.', 'packing-slip-generator': 'Printable packing slips with SKUs and a packed checklist.', 'barcode-generator': 'Code 128, EAN, UPC and Code 39 labels in bulk.', 'product-background-remover': 'Transparent and white product photos, made on your device.', 'marketplace-photo-resizer': 'Amazon, Shopify, Etsy, eBay and more in one go.', 'email-signature-generator': 'Signatures for Gmail, Outlook and Apple Mail.',
    'free-logo-maker': 'Design a logo with minimalist samples and premium fonts.', 'free-flyer-maker': 'Make a print-ready flyer with QR codes from premium templates.', 'free-poster-maker': 'Create posters up to 24 by 36 inches from designer templates.', 'meme-sticker-maker': 'Make memes and die-cut stickers, including WhatsApp size.',
    'wordpress-security-checker': 'Check a WordPress site’s public security basics and get a plain fix for each problem.', 'wp-config-generator': 'Build a clean wp-config.php with fresh salts, a custom table prefix and safe settings.', 'wordpress-htaccess-generator': 'Create a .htaccess file with HTTPS, www, caching, compression and security rules.', 'wordpress-robots-txt-generator': 'Make a robots.txt for WordPress or WooCommerce, with sitemap and optional AI crawler rules.', 'wordpress-search-and-replace': 'Replace URLs in a WordPress database export without breaking serialized data.', 
    'wordpress-theme-detector': 'See which theme any WordPress site uses, its version, author and parent theme.', 'wordpress-plugin-detector': 'List the plugins a WordPress site loads, with versions, installs and update status.', 'wordpress-version-checker': 'Find out if a site runs WordPress, which version and whether it is up to date.', 'wordpress-salt-generator': 'Create fresh random keys and salts for wp-config.php. Made in your browser.', 
    'shopify-theme-detector': 'See which theme any Shopify store uses, its version and where to get it.', 'shopify-app-detector': 'Find the apps, widgets and tracking tools a Shopify store loads.', 'website-cms-detector': 'Find out if a site runs on Shopify, WooCommerce, Wix, Squarespace, BigCommerce or something else.', 'shopify-store-product-viewer': 'Browse any store\'s public products with prices, vendors and the date each was added.', 'shopify-store-info-checker': 'Read a store\'s public details: name, location, currency, product count and shipping reach.', 'website-speed-checker': 'Test how fast any page loads on phone or computer and see the fixes that matter most.', 'website-seo-checker': 'Check any page\'s title, description, headings, images and structured data, with a fix for each problem.', 'ecommerce-profit-margin-calculator': 'Work out profit, margin, markup and break-even ROAS per order, or the price you need for a target margin.', 'shopify-csv-validator': 'Check a Shopify product import CSV for missing columns, bad prices, broken handles and image links before you upload it.', 'store-policy-generator': 'Answer a few questions and get starting drafts of a refund, shipping, privacy and terms of service policy for your store.', 'website-status-checker': 'Check if a website or store is up, behind a password page or not answering.', 'shopify-redirect-mapper': 'Match old URLs to new product and collection URLs and get a CSV you can import into Shopify URL redirects.',
    'merge-pdf': 'Combine several PDFs into one file', 'split-pdf': 'Cut a PDF by range, every N pages or per page',
    'extract-pdf-pages': 'Keep only the pages you need', 'delete-pdf-pages': 'Remove unwanted pages',
    'reorder-pdf-pages': 'Drag pages into a new order', 'rotate-pdf': 'Fix sideways pages',
    'jpg-to-pdf': 'Turn images into one PDF', 'pdf-to-jpg': 'Save pages as JPG or PNG images',
    'compress-pdf': 'Make PDF files smaller', 'add-page-numbers-to-pdf': 'Number every page', 'watermark-pdf': 'Stamp text across your pages',
    'compress-image': 'Make JPG, PNG and WebP smaller', 'resize-image': 'Change size by pixels, percent or preset',
    'convert-image': 'Switch between JPG, PNG and WebP', 'png-to-jpg': 'Turn PNG into a smaller JPG',
    'jpg-to-png': 'Turn JPG into a lossless PNG', 'webp-to-jpg': 'Open WebP images anywhere',
    'jpg-to-webp': 'Smaller files for your website', 'crop-image': 'Trim to a size or ratio',
    'rotate-flip-image': 'Turn or mirror a picture', 'image-to-base64': 'Embed an image as text',
    'remove-image-metadata': 'Strip location and camera details',
    'qr-code-generator': 'Make a QR code for any link or text', 'wifi-qr-code-generator': 'Let guests join your Wi-Fi with a scan',
    'vcard-qr-code-generator': 'Share your contact details', 'email-qr-code-generator': 'Start a pre-filled email with a scan',
    'qr-code-scanner': 'Read a QR code from a photo or camera',
    'word-counter': 'Count words, characters and reading time', 'character-counter': 'Count characters with and without spaces',
    'case-converter': 'Change text to any letter case', 'remove-duplicate-lines': 'Keep each line once',
    'text-cleaner': 'Tidy spaces, breaks and symbols', 'sort-lines': 'Sort and shuffle lines of text',
    'find-and-replace': 'Replace text, with regex if you like', 'text-compare': 'See what changed between two texts',
    'lorem-ipsum-generator': 'Placeholder text on demand', 'grammar-style-checker': 'Spot common slips and wordy phrases',
    'text-to-slug': 'Turn a title into a clean URL slug', 'reverse-text': 'Flip text, words or lines',
    'age-calculator': 'Exact age in years, months and days', 'percentage-calculator': 'Percent of, change and more',
    'bmi-calculator': 'Body mass index in metric or imperial', 'date-calculator': 'Days between dates, add or subtract time',
    'loan-calculator': 'Monthly payment and full schedule', 'discount-calculator': 'Sale price and savings',
    'tip-calculator': 'Tip and split the bill', 'compound-interest-calculator': 'See how savings grow over time',
    'mortgage-calculator': 'Monthly home loan payment',
    'video-compressor': 'Shrink MP4, MOV and WebM videos', 'video-to-mp3': 'Pull the audio out as MP3',
    'mp4-to-gif': 'Turn a video clip into a GIF', 'video-trimmer': 'Cut the start and end of a video',
    'video-resolution-converter': 'Change video to 1080p, 720p or 480p', 'video-thumbnail-extractor': 'Save frames as JPG or PNG',
    'subtitle-extractor': 'Save subtitles as SRT or VTT', 'audio-trimmer': 'Cut MP3, WAV and other audio',
    'audio-converter': 'Switch between MP3, WAV, M4A and more', 'audio-speed-changer': 'Speed up or slow down audio',
    'audio-volume-booster': 'Make quiet audio louder'
  };

  // video and audio pages: related tools, used when the page text lists fewer than these
  var NAME = {
    "social-media-video-downloader": "Social Media Video Downloader", "tiktok-video-downloader": "TikTok Video Downloader Without Watermark", "instagram-video-downloader": "Instagram Video Downloader", "instagram-image-downloader": "Instagram Image Downloader", "facebook-video-downloader": "Facebook Video Downloader", "facebook-image-downloader": "Facebook Image Downloader", "x-video-downloader": "X (Twitter) Video Downloader", "x-image-downloader": "X (Twitter) Image Downloader", "pinterest-video-downloader": "Pinterest Video Downloader", "pinterest-image-downloader": "Pinterest Image Downloader", "snapchat-video-downloader": "Snapchat Video Downloader", "threads-video-downloader": "Threads Video Downloader", "threads-image-downloader": "Threads Image Downloader",
    'qr-code-generator': 'QR Code Generator', 'business-card-maker': 'Business Card Maker', 'collage-maker': 'Photo Collage Maker', 'font-generator': 'Font Generator', 'color-palette-generator': 'Color Palette Generator', 'word-cloud-generator': 'Word Cloud Generator', 'favicon-generator': 'Favicon Generator', 'calendar-maker': 'Calendar Maker', 'invitation-maker': 'Invitation Maker', 'certificate-maker': 'Certificate Maker', 'photo-to-sketch': 'Photo to Sketch Converter', 'youtube-thumbnail-maker': 'YouTube Thumbnail Maker', 'cookie-editor': 'Cookie Editor and Converter', 'json-formatter': 'JSON Formatter', 'json-to-csv-converter': 'JSON to CSV Converter', 'jwt-decoder': 'JWT Decoder', 'base64-encoder-decoder': 'Base64 Encoder and Decoder', 'url-encoder-decoder': 'URL Encoder and Decoder', 'unix-timestamp-converter': 'Unix Timestamp Converter', 'hash-generator': 'Hash Generator', "keyword-density-checker": "Keyword Density Checker", "robots-txt-generator": "Robots.txt Generator and Tester", "xml-sitemap-generator": "XML Sitemap Generator", "hreflang-tag-generator": "Hreflang Tag Generator", "open-graph-preview": "Open Graph Preview and Generator", "meta-tag-analyzer": "Meta Tag Analyzer", "keyword-clustering-tool": "Keyword Clustering Tool", "keyword-combiner": "Keyword Combiner", "llms-txt-generator": "LLMs.txt Generator", "readability-checker": "Readability Checker", "search-console-analyzer": "Search Console Analyzer", "google-review-link-generator": "Google Review Link Generator", "wordpress-child-theme-generator": "WordPress Child Theme Generator", "wordpress-custom-post-type-generator": "WordPress Custom Post Type Generator", "wordpress-theme-json-generator": "WordPress theme.json Generator", "wordpress-nginx-config-generator": "WordPress Nginx Config Generator", "wordpress-plugin-boilerplate-generator": "WordPress Plugin Boilerplate Generator", "wordpress-query-generator": "WordPress WP_Query Generator", "shopify-section-schema-generator": "Shopify Section Schema Generator", "shopify-size-chart-generator": "Shopify Size Chart Generator", "shopify-discount-calculator": "Shopify Discount Calculator", "shopify-variant-generator": "Shopify Variant Generator", "shopify-metafield-code-generator": "Shopify Metafield Code Generator", "shopify-robots-txt-generator": "Shopify robots.txt Generator", "regex-tester": "Regex Tester", "sql-formatter": "SQL Formatter", "html-formatter": "HTML, CSS and XML Formatter", "cron-expression-generator": "Cron Expression Generator", "markdown-to-html-converter": "Markdown to HTML Converter", "password-generator": "Password Generator", "add-text-to-photo": "Add Text to Photo", "photo-filters": "Photo Filters and Editor", "circle-crop": "Circle Crop and Profile Picture", "blur-image": "Blur Image", "social-media-image-resizer": "Social Media Image Resizer", "photo-border-maker": "Photo Border and Frame Maker", "instagram-post-maker": "Instagram Post Maker", "instagram-story-maker": "Instagram Story Maker", "social-media-banner-maker": "Social Media Banner Maker", "menu-maker": "Menu Maker", "spell-checker": "Spell Checker and Grammar Fixer", "humanize-ai-text": "Humanize AI Text", "paraphrasing-tool": "Paraphrasing Tool", "text-summarizer": "Text Summarizer", "article-writer": "Article Writer", "headline-generator": "Headline Generator", "email-writer": "Email Writer", "product-description-generator": "Product Description Generator", 'png-to-svg': 'PNG to SVG Converter', 'passport-photo-maker': 'Passport Photo Maker', 'signature-generator': 'Signature Generator', 'address-label-maker': 'Address Label Maker', 'business-name-generator': 'Business Name Generator',
    'bulk-product-photo-resizer': 'Bulk Product Photo Resizer', 'negative-keyword-finder': 'Negative Keyword Finder', 'dimensional-weight-calculator': 'Dimensional Weight Calculator',
    'shopify-fee-calculator': 'Shopify Fee Calculator', 'etsy-fee-calculator': 'Etsy Fee Calculator', 'ebay-fee-calculator': 'eBay Fee Calculator', 'amazon-fba-fee-calculator': 'Amazon FBA Fee Calculator', 'break-even-roas-calculator': 'Break-Even ROAS Calculator', 'bundle-profit-calculator': 'Bundle Profit Calculator', 'google-serp-preview': 'Google SERP Preview', 'schema-markup-generator': 'Schema Markup Generator', 'utm-link-builder': 'UTM Link Builder',
    'shipping-label-converter': 'Shipping Label Converter', 'profit-report-generator': 'True Profit Report', 'store-migration-converter': 'Store Migration Converter', 'product-catalog-maker': 'Catalog and Line Sheet Maker', 'chargeback-evidence-builder': 'Chargeback Evidence Builder', 'amazon-main-image-checker': 'Amazon Main Image Checker', 'packaging-box-template-maker': 'Box Template Maker', 'gpsr-label-generator': 'GPSR Label Maker',
    'invoice-generator': 'Invoice Generator', 'packing-slip-generator': 'Packing Slip Generator', 'barcode-generator': 'Barcode and SKU Label Generator', 'product-background-remover': 'Product Photo Background Remover', 'marketplace-photo-resizer': 'Marketplace Photo Resizer', 'email-signature-generator': 'Email Signature Generator',
    'free-logo-maker': 'Free Logo Maker', 'free-flyer-maker': 'Free Flyer Maker', 'free-poster-maker': 'Free Poster Maker', 'meme-sticker-maker': 'Meme and Sticker Maker',
    'wordpress-security-checker': 'WordPress Security Checker', 'wp-config-generator': 'wp-config.php Generator', 'wordpress-htaccess-generator': 'WordPress .htaccess Generator', 'wordpress-robots-txt-generator': 'WordPress robots.txt Generator', 'wordpress-search-and-replace': 'WordPress Search and Replace', 
    'wordpress-theme-detector': 'WordPress Theme Detector', 'wordpress-plugin-detector': 'WordPress Plugin Detector', 'wordpress-version-checker': 'WordPress Version Checker', 'wordpress-salt-generator': 'WordPress Salt Generator', 
    'shopify-theme-detector': 'Shopify Theme Detector', 'shopify-app-detector': 'Shopify App Detector', 'website-cms-detector': 'Website Platform and CMS Detector', 'shopify-store-product-viewer': 'Shopify Store Product Viewer', 'shopify-store-info-checker': 'Shopify Store Info Checker', 'website-speed-checker': 'Website Speed Checker', 'website-seo-checker': 'Website SEO Checker', 'ecommerce-profit-margin-calculator': 'Ecommerce Profit Margin Calculator', 'shopify-csv-validator': 'Shopify Product CSV Validator', 'store-policy-generator': 'Store Policy Generator', 'website-status-checker': 'Website Status Checker', 'shopify-redirect-mapper': 'Shopify 301 Redirect Mapper',
    'video-compressor': 'Video Compressor', 'video-to-mp3': 'Video to MP3', 'mp4-to-gif': 'MP4 to GIF', 'video-trimmer': 'Video Trimmer',
    'video-resolution-converter': 'Video Resolution Converter', 'video-thumbnail-extractor': 'Video Thumbnail Extractor',
    'subtitle-extractor': 'Subtitle Extractor', 'audio-trimmer': 'Audio Trimmer', 'audio-converter': 'Audio Converter',
    'audio-speed-changer': 'Audio Speed Changer', 'audio-volume-booster': 'Audio Volume Booster',
    'resize-image': 'Image Resizer', 'compress-image': 'Image Compressor', 'word-counter': 'Word Counter'
  };
  var MREL = {
    "social-media-video-downloader": "tiktok-video-downloader,instagram-video-downloader,facebook-video-downloader", "tiktok-video-downloader": "instagram-video-downloader,snapchat-video-downloader,social-media-video-downloader", "instagram-video-downloader": "instagram-image-downloader,tiktok-video-downloader,threads-video-downloader", "instagram-image-downloader": "instagram-video-downloader,pinterest-image-downloader,threads-image-downloader", "facebook-video-downloader": "facebook-image-downloader,instagram-video-downloader,x-video-downloader", "facebook-image-downloader": "facebook-video-downloader,instagram-image-downloader,x-image-downloader", "x-video-downloader": "x-image-downloader,tiktok-video-downloader,facebook-video-downloader", "x-image-downloader": "x-video-downloader,instagram-image-downloader,pinterest-image-downloader", "pinterest-video-downloader": "pinterest-image-downloader,instagram-video-downloader,tiktok-video-downloader", "pinterest-image-downloader": "pinterest-video-downloader,instagram-image-downloader,x-image-downloader", "snapchat-video-downloader": "tiktok-video-downloader,instagram-video-downloader,social-media-video-downloader", "threads-video-downloader": "threads-image-downloader,instagram-video-downloader,x-video-downloader", "threads-image-downloader": "threads-video-downloader,instagram-image-downloader,x-image-downloader",
    'video-compressor': 'video-resolution-converter,video-trimmer,mp4-to-gif,video-to-mp3',
    'video-to-mp3': 'audio-converter,audio-trimmer,audio-volume-booster,video-compressor',
    'mp4-to-gif': 'video-trimmer,video-thumbnail-extractor,video-compressor,video-resolution-converter',
    'video-trimmer': 'video-compressor,mp4-to-gif,video-to-mp3,audio-trimmer',
    'video-resolution-converter': 'video-compressor,video-trimmer,video-thumbnail-extractor,resize-image',
    'video-thumbnail-extractor': 'mp4-to-gif,video-trimmer,compress-image,resize-image',
    'subtitle-extractor': 'video-to-mp3,video-trimmer,word-counter,video-thumbnail-extractor',
    'audio-trimmer': 'audio-converter,audio-speed-changer,audio-volume-booster,video-to-mp3',
    'audio-converter': 'video-to-mp3,audio-volume-booster,audio-trimmer,audio-speed-changer',
    'audio-speed-changer': 'audio-trimmer,audio-converter,audio-volume-booster,video-to-mp3',
    'audio-volume-booster': 'audio-converter,video-to-mp3,audio-trimmer,audio-speed-changer'
  };
  var SLUG = M && M[2] ? M[2].slice(1) : '';
  var BIZ = /^(calendar-maker|invitation-maker|certificate-maker|photo-to-sketch|youtube-thumbnail-maker|business-card-maker|collage-maker|font-generator|word-cloud-generator|favicon-generator|png-to-svg|passport-photo-maker|signature-generator|address-label-maker|bulk-product-photo-resizer|negative-keyword-finder|invoice-generator|packing-slip-generator|barcode-generator|product-background-remover|marketplace-photo-resizer|email-signature-generator|shipping-label-converter|profit-report-generator|store-migration-converter|product-catalog-maker|chargeback-evidence-builder|amazon-main-image-checker|packaging-box-template-maker|gpsr-label-generator)$/.test(SLUG);
  var GROW = /^(add-text-to-photo|photo-filters|circle-crop|blur-image|social-media-image-resizer|photo-border-maker|spell-checker|humanize-ai-text|paraphrasing-tool|text-summarizer|article-writer|headline-generator|email-writer|product-description-generator|keyword-density-checker|robots-txt-generator|xml-sitemap-generator|hreflang-tag-generator|open-graph-preview|meta-tag-analyzer|keyword-clustering-tool|keyword-combiner|llms-txt-generator|readability-checker|search-console-analyzer|google-review-link-generator|wordpress-child-theme-generator|wordpress-custom-post-type-generator|wordpress-theme-json-generator|wordpress-nginx-config-generator|wordpress-plugin-boilerplate-generator|wordpress-query-generator|shopify-section-schema-generator|shopify-size-chart-generator|shopify-discount-calculator|shopify-variant-generator|shopify-metafield-code-generator|shopify-robots-txt-generator|regex-tester|sql-formatter|html-formatter|cron-expression-generator|markdown-to-html-converter|password-generator|cookie-editor|json-formatter|json-to-csv-converter|jwt-decoder|base64-encoder-decoder|url-encoder-decoder|unix-timestamp-converter|hash-generator|color-palette-generator|business-name-generator|dimensional-weight-calculator|shopify-fee-calculator|etsy-fee-calculator|ebay-fee-calculator|amazon-fba-fee-calculator|break-even-roas-calculator|bundle-profit-calculator|google-serp-preview|schema-markup-generator|utm-link-builder)$/.test(SLUG); // free seller calculators and SEO tools
  var PRICE = {"calendar-maker":"1.99","invitation-maker":"1.99","certificate-maker":"1.99","business-card-maker":"1.99","png-to-svg":"2.99","passport-photo-maker":"2.99","signature-generator":"0.99","address-label-maker":"1.99","bulk-product-photo-resizer":"2.99","negative-keyword-finder":"9","shipping-label-converter":"1.99","profit-report-generator":"9","store-migration-converter":"19","product-catalog-maker":"7.99","chargeback-evidence-builder":"4.99","amazon-main-image-checker":"1.99","packaging-box-template-maker":"4.99","gpsr-label-generator":"4.99"}[SLUG] || '0.99';

  // search engines: tool, breadcrumb and FAQ data for this page, added once and only where the page has none of that type
  function hasLd(type) {
    var ss = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < ss.length; i++) if ((ss[i].textContent || '').indexOf('"' + type + '"') > -1) return true;
    return false;
  }
  function addLd(o) { var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.setAttribute('data-es', '1'); sc.textContent = JSON.stringify(o); document.head.appendChild(sc); }
  function addSchema(faq) {
    if (window.__esLd) return; window.__esLd = 1;
    try {
      var O = location.origin, url = O + P.replace(/\/$/, ''), h = document.querySelector('h1'), name = ((h && h.textContent) || document.title || '').trim();
      var md = document.querySelector('meta[name="description"]'), desc = md ? md.getAttribute('content') : '';
      // The server's own app data does not know which tools charge for export: put the real price in it.
      if (BIZ || GROW || SLUG === 'color-palette-generator') [].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'), function (sc) {
        try { var o = JSON.parse(sc.textContent); if (o['@type'] !== 'WebApplication') return; o.isAccessibleForFree = !BIZ; o.offers = { '@type': 'Offer', price: BIZ ? PRICE : '0', priceCurrency: 'USD' }; sc.textContent = JSON.stringify(o); } catch (e) { /* leave it */ }
      });
      if (!hasLd('WebApplication') && !hasLd('SoftwareApplication')) addLd({ '@context': 'https://schema.org', '@type': 'WebApplication', name: name, url: url, description: desc,
        applicationCategory: /^(wordpress-child-theme-generator|wordpress-custom-post-type-generator|wordpress-theme-json-generator|wordpress-nginx-config-generator|wordpress-plugin-boilerplate-generator|wordpress-query-generator|shopify-section-schema-generator|shopify-size-chart-generator|shopify-discount-calculator|shopify-variant-generator|shopify-metafield-code-generator|shopify-robots-txt-generator|regex-tester|sql-formatter|html-formatter|cron-expression-generator|markdown-to-html-converter|password-generator|cookie-editor|json-formatter|json-to-csv-converter|jwt-decoder|base64-encoder-decoder|url-encoder-decoder|unix-timestamp-converter|hash-generator)$/.test(SLUG) ? 'DeveloperApplication' : /^(calendar-maker|invitation-maker|certificate-maker|photo-to-sketch|youtube-thumbnail-maker|business-card-maker|collage-maker|font-generator|color-palette-generator|word-cloud-generator|favicon-generator)$/.test(SLUG) ? 'DesignApplication' : BIZ || GROW ? 'BusinessApplication' : /^(free-logo-maker|free-flyer-maker|free-poster-maker|meme-sticker-maker|instagram-post-maker|instagram-story-maker|social-media-banner-maker|menu-maker)$/.test(SLUG) ? 'DesignApplication' : /^(shopify-|website-|ecommerce-profit-margin|store-policy|wordpress-|wp-config)/.test(SLUG) ? 'BusinessApplication' : MREL[SLUG] ? 'MultimediaApplication' : 'UtilitiesApplication', operatingSystem: 'Any', browserRequirements: 'Requires a modern web browser',
        isAccessibleForFree: !BIZ && !/^(free-logo-maker|free-flyer-maker|free-poster-maker|meme-sticker-maker|instagram-post-maker|instagram-story-maker|social-media-banner-maker|menu-maker)$/.test(SLUG), offers: BIZ ? { '@type': 'Offer', price: PRICE, priceCurrency: 'USD' } : /^(free-logo-maker|free-flyer-maker|free-poster-maker|meme-sticker-maker|instagram-post-maker|instagram-story-maker|social-media-banner-maker|menu-maker)$/.test(SLUG) ? undefined : { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@type': 'Organization', name: 'Ecom Swift LLC', url: O } });
      if (!hasLd('BreadcrumbList')) addLd({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: O + '/' },
        { '@type': 'ListItem', position: 2, name: ONL ? 'Free online tools' : 'Free PDF tools', item: O + BASE },
        { '@type': 'ListItem', position: 3, name: name, item: url }] });
      var qs = faq.filter(function (f) { return f.q && f.a; });
      if (qs.length && !hasLd('FAQPage')) addLd({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qs.map(function (f) {
        return { '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }; }) });
    } catch (e) {}
  }

  // Wix puts these boxes at their editor X/width; widen the tool hub and the FAQ together and centre them (desktop only, the phone layout is left alone).
  function place(el, w) {
    if (!el) return;
    var cs = getComputedStyle(el), cur = parseFloat(cs.left) || 0;
    if (Math.abs(parseFloat(cs.width) - w) > 1) el.style.setProperty('width', w + 'px', 'important');
    var d = (innerWidth - w) / 2 - el.getBoundingClientRect().left;
    if (Math.abs(d) > 1) el.style.setProperty('left', (cur + d) + 'px', 'important');
  }
  function layout() {
    if (!HUB || innerWidth < 1000) return;
    var w = Math.min(1060, innerWidth - 80), h = document.querySelector('pdf-toolkit-app');
    if (h) { place(h.closest('[id^="comp-"]'), w); h.style.setProperty('width', '100%', 'important'); }
    var r = document.querySelector('.es-faq-root'); if (r) place(r, w);
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function qa(q, aNode) {
    var d = el('details', 'es-qa'), sm = el('summary'), h = el('h3', null, q), pm = el('span', 'es-pm'), an = el('div', 'es-ans');
    pm.setAttribute('aria-hidden', 'true'); sm.appendChild(h); sm.appendChild(pm); an.appendChild(aNode); d.appendChild(sm); d.appendChild(an); return d;
  }

  function buildHub() {
    var all = document.querySelectorAll('[data-testid="richTextElement"]'), root = null;
    for (var i = 0; i < all.length; i++) {
      var t = all[i].textContent || '';
      if (t.indexOf('Frequently asked questions') > -1 && t.indexOf('Does it work on my phone?') > -1) { root = all[i]; break; }
    }
    if (!root) return false;
    if (root.querySelector('.es-faq')) return true;
    var k = [].filter.call(root.children, function (c) { return /^(H[1-6]|P)$/.test(c.tagName) && (c.textContent || '').trim(); });
    var intro = k.slice(0, 3), rest = k.slice(3);
    if (intro.length < 3 || rest.length < 2 || rest.length % 2) return false;
    root.classList.add('es-faq-root', 'es-hubroot');
    var wrap = el('div', 'es-faq'), c1 = el('div', 'es-faq-col'), c2 = el('div', 'es-faq-col'), l = el('div', 'es-faq-l');
    intro.forEach(function (n) { l.appendChild(n); }); c1.appendChild(l);
    var firstCol = Math.max(1, Math.round(rest.length / 8)); // items that sit under the heading card (keeps both columns about equally tall)
    for (var j = 0; j < rest.length; j += 2) {
      var d = qa(rest[j].textContent.trim(), rest[j + 1]);
      (j / 2 < firstCol ? c1 : c2).appendChild(d); if (rest[j].parentNode) rest[j].parentNode.removeChild(rest[j]);
    }
    wrap.appendChild(c1); wrap.appendChild(c2); root.appendChild(wrap); layout();
    return true;
  }

  // tool page text block: "How to use it" list, FAQ and related-tool links -> cards
  function buildTool() {
    var all = document.querySelectorAll('[data-testid="richTextElement"]'), root = null;
    for (var i = 0; i < all.length; i++) {
      var t = all[i].textContent || '';
      if (t.indexOf('How to use it') > -1 && t.indexOf('Frequently asked questions') > -1) { root = all[i]; break; }
    }
    if (!root) return false;
    if (root.querySelector('.es-tp')) return true;
    var steps = [], faq = [], rel = [], mode = '';
    [].forEach.call(root.children, function (k) {
      var tx = (k.textContent || '').trim();
      if (k.tagName === 'H2') { mode = /how to use/i.test(tx) ? 's' : /frequently/i.test(tx) ? 'f' : /more (pdf|free)/i.test(tx) ? 'r' : ''; return; }
      if (mode === 's' && k.tagName === 'OL') [].forEach.call(k.querySelectorAll('li'), function (li) { steps.push((li.textContent || '').trim()); });
      else if (mode === 'f') { if (k.tagName === 'H3') faq.push({ q: tx, a: null }); else if (k.tagName === 'P' && faq.length && !faq[faq.length - 1].a) faq[faq.length - 1].a = tx; }
      else if (mode === 'r' && k.tagName === 'P') [].forEach.call(k.querySelectorAll('a'), function (a) { rel.push({ h: a.getAttribute('href') || '', t: (a.textContent || '').trim() }); });
    });
    if (!steps.length || !faq.length) return false;
    if (ONL && MREL[SLUG]) {
      var want = MREL[SLUG].split(',');
      if (rel.length < want.length) rel = want.map(function (x) { return { h: '/online-tools/' + x, t: NAME[x] }; });
    }
    var designPage = /^(free-logo-maker|free-flyer-maker|free-poster-maker|meme-sticker-maker|instagram-post-maker|instagram-story-maker|social-media-banner-maker|menu-maker)$/.test(SLUG);
    var shopPage = BIZ || GROW || designPage || /^(shopify-|website-|ecommerce-profit-margin|store-policy|wordpress-|wp-config)/.test(SLUG);
    if (shopPage && SREL[SLUG] && SREL[SLUG].length) rel = SREL[SLUG].map(function (x) { return { h: '/online-tools/' + x, t: NAME[x] }; });
    if (shopPage && !designPage) rel = rel.slice(0, 3).concat([{ h: 'https://audit.ecomswiftllc.com/', t: 'Free Store Audit', ext: 1, b: 'Score SEO, speed, conversion and AI visibility, with a free PDF report' }]);
    addSchema(faq);
    var tp = el('div', 'es-tp' + (shopPage ? ' es-shop' : ''));
    var s1 = el('section'), h1 = el('h2', null, 'How to use it'), ol = el('ol', 'es-st');
    steps.forEach(function (s, i) { var li = el('li'), n = el('span', 'n', String(i + 1)), p = el('p', null, s); n.setAttribute('aria-hidden', 'true'); li.appendChild(n); li.appendChild(p); ol.appendChild(li); });
    s1.appendChild(h1); s1.appendChild(ol); tp.appendChild(s1);
    var s2 = el('section'), h2 = el('h2', null, 'Frequently asked questions'), ql = el('div', 'es-ql');
    if (shopPage) {
      var items = faq.filter(function (f) { return f.a; }), nl = Math.max(1, Math.floor((items.length - 3) / 2)), fd = el('div', 'es-fd'), c1 = el('div', 'es-fd-c'), c2 = el('div', 'es-fd-c'), hd = el('div', 'es-fd-h');
      hd.appendChild(h2); hd.appendChild(el('p', null, BIZ ? 'Plain answers about this tool, exporting and your data.' : 'Plain answers about this tool and how to use it.'));
      var ask = el('p', null, 'Still have a question? Email '), ml = el('a', null, 'support@ecomswiftllc.com'); ml.href = 'mailto:support@ecomswiftllc.com'; ask.appendChild(ml); hd.appendChild(ask);
      c1.appendChild(hd);
      items.forEach(function (f, i) { (i < nl ? c1 : c2).appendChild(qa(f.q, el('p', null, f.a))); });
      fd.appendChild(c1); fd.appendChild(c2); s2.appendChild(fd);
    } else {
      faq.forEach(function (f) { if (!f.a) return; ql.appendChild(qa(f.q, el('p', null, f.a))); });
      s2.appendChild(h2); s2.appendChild(ql);
    }
    tp.appendChild(s2);
    if (rel.length) {
      var s3 = el('section'), h3 = el('h2', null, MORE), ul = el('ul', 'es-rg');
      rel.forEach(function (r) {
        var slug = r.h.replace(/^.*\/(pdf|online)-tools\//, '').replace(/\/$/, ''), li = el('li'), a = el('a'); a.href = r.h; if (r.ext) { a.target = '_blank'; a.rel = 'noopener'; }
        a.appendChild(el('strong', null, r.t)); a.appendChild(el('em', null, r.b || BLURB[slug] || 'Free and private, in your browser')); li.appendChild(a); ul.appendChild(li);
      });
      s3.appendChild(h3); s3.appendChild(ul);
      var all2 = el('a', 'es-all', ALLS); all2.href = BASE; s3.appendChild(all2);
      tp.appendChild(s3);
    }
    root.classList.add('es-faq-root');
    while (root.firstChild) root.removeChild(root.firstChild);
    root.appendChild(tp);
    return true;
  }

  // the Wix "< Back" button becomes a breadcrumb pill that goes to the toolkit page
  function fixBack() {
    var spans = document.querySelectorAll('main [data-testid="linkElement"] span, main [role="button"] span'), sp = null;
    for (var i = 0; i < spans.length; i++) if (/^\s*<?\s*Back\s*$/.test(spans[i].textContent || '')) { sp = spans[i]; break; }
    var comp = sp && sp.closest('[id^="comp-"]');
    if (!comp) return;
    if (!comp.classList.contains('es-backc')) {
      comp.classList.add('es-backc'); sp.textContent = ALLN; comp.setAttribute('aria-label', ALLN);
      comp.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); location.href = BASE; }, true);
      comp.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); location.href = BASE; } }, true);
    }
    var h1 = document.querySelector('main h1'), hc = h1 && h1.closest('[id^="comp-"]');
    if (hc) {
      var d = hc.getBoundingClientRect().left - comp.getBoundingClientRect().left;
      if (Math.abs(d) > 1) comp.style.setProperty('left', ((parseFloat(getComputedStyle(comp).left) || 0) + d) + 'px', 'important');
    }
    if (parseFloat(getComputedStyle(comp).width) < 150) comp.style.setProperty('width', '150px', 'important');
  }
  function markLede() {
    var h1 = document.querySelector('main h1'), hc = h1 && h1.closest('[id^="comp-"]');
    if (!hc) return;
    var all = [].slice.call(document.querySelectorAll('[data-testid="richTextElement"]')), i = all.indexOf(hc.querySelector('[data-testid="richTextElement"]') || hc);
    var n = all[i + 1];
    if (n && !n.classList.contains('es-lede') && !/How to use it/.test(n.textContent || '')) n.classList.add('es-lede');
  }

  var BG = "html body{background:#FFFFFF!important;color:#1B2342}" +
    "main [id^=bgLayers_comp-] *,#PAGES_CONTAINER [id^=bgLayers_comp-] *,#SITE_PAGES [id^=bgLayers_comp-] *{background-color:transparent!important}" +
    "main [data-testid=\"richTextElement\"] h1,main [data-testid=\"richTextElement\"] h1 span,main [data-testid=\"richTextElement\"] h2,main [data-testid=\"richTextElement\"] h2 span{color:#1B2342!important}" +
    "main [data-testid=\"richTextElement\"] p,main [data-testid=\"richTextElement\"] p span{color:#4F5B7C}" +
    "html #ecs-fi{background:#FFFFFF!important;border-top:1px solid #DCE3F5!important;color:#566280!important}html #ecs-fi a{color:#2F3FBF!important}html #ecs-fi a:focus-visible{outline-color:#4558E8!important}" +
    "html #es-nav-host{filter:drop-shadow(0 10px 24px rgba(40,56,120,.14)) drop-shadow(0 0 .6px rgba(40,56,120,.3))}";
  var st = document.createElement('style'); st.id = 'es-pdf-faq-css'; st.textContent = BG + ((HUB || TOOL) ? CSS : '') + (TOOL ? TCSS : ''); document.head.appendChild(st);
  if ((HUB || TOOL) && !document.getElementById('es-font')) { var f = document.createElement('link'); f.id = 'es-font'; f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700;800&display=swap'; document.head.appendChild(f); }
  // Wix draws a dark tint over each page section; clear it so the soft background shows (matched by colour, since Wix re-creates these layers after load).
  function clearTint() {
    var els = document.querySelectorAll('main div, #PAGES_CONTAINER div');
    for (var i = 0; i < els.length; i++) {
      var c = els[i].style && getComputedStyle(els[i]).backgroundColor;
      if (c === 'rgba(6, 9, 22, 0.38)') els[i].style.setProperty('background-color', 'transparent', 'important');
    }
  }
  function tick() { clearTint(); if (HUB) { layout(); buildHub(); } if (TOOL) { fixBack(); markLede(); buildTool(); } }
  var n = 0, iv = setInterval(function () { tick(); if (++n > 240) clearInterval(iv); }, 500);  // keeps checking: Wix can re-draw the text box after load
  tick();
  if (HUB || TOOL) addEventListener('resize', tick);
})();
