# Design 2 "Premium Leather House" - Build Report

Variant folder: ~/workspace/nj-rework-jacket/variants/design-2/
Status: COMPLETE. The main build and other variants were not touched.

## Direction
Editorial, dark, premium leather goods house. Large Georgia serif display type paired with an Arial body face, big full-bleed jacket photography, asymmetric home layout (editorial category index rows, a featured split with one large product beside four, alternating picture/text splits), generous spacing. One gold accent token (#C9A227, hover #D4AF37) on warm black surfaces, ivory text. Sharp (0) radius on cards, pictures and buttons; circles only where shape means something (logo, count badges, dots, slider arrows).

Tokens: bg #0D0B09, surface #1A1712, ink #F4EDDA, muted #C9BFA5, gold #C9A227. Body 16px / 1.6. Contrast measured from the token pairs: body ivory on bg 15.9:1, muted on bg 9.4:1, black on gold button 8.1:1.

## Pages built (22 files, 21 required + Confirmation alias of Thank You)
Home, Shop, Category, Product Detail, Cart, Checkout, Thank You, Confirmation (alias), About, Contact, Wholesale, Our Process, Quality & Materials, Size Guide, Jacket Care Guide, Gallery, FAQ, Wishlist, Privacy, Terms, Admin, 404.
Same 6 categories and same 24 products as Design 1 (catalogue data reused from the main build's data.js, copied unchanged). Pictures: all 36 jacket/detail/hero photos plus the logo artwork copied from the main build's assets/img (clean, no third-party logos).

Home top order, verified in rendered DOM order: Hero Slider, Shop by Category, Featured Products, More From the Catalogue with View All Products button, then Quality band, Rework Highlight, Leather split, Gallery strip, Wholesale split. No section duplicates another: New Arrivals grid and FAQ/Gallery teasers from Design 1 are not repeated on Home (Gallery strip shows 4 real product pictures linking to their products; the full Gallery and FAQ live on their own pages).

## Working store, evidence from a live CDP click-flow test at 390px
- Slider: next arrow advanced the slide (headline changed to slide 2). Arrows/dots work; autoplay stops under reduced motion (CSS media block plus JS check).
- Add to Cart on a home card: cart badge showed 1. Cart page: 1 row with qty controls.
- Checkout: exactly the 3 authorised options listed (Cash on Delivery, Bank Transfer, Order via WhatsApp). Selecting Bank Transfer opened the bank panel from the single admin settings (dummy placeholders, labelled as dummy placeholders, not verified details). Copy button returned "Copied: 0000-0000-0000-0000". Receipt upload field present on the bank panel.
- Order submitted with Bank Transfer: Thank You page showed order NJ-20261207-4912 with payment method and total.
- Admin round-trips: product 1 price changed to 4321 in Admin, Shop then showed PKR 4,321. Bank Transfer toggle switched OFF in Admin, checkout then contained no Bank Transfer option. WhatsApp number, email, announcement, delivery note, bank fields, product stock states, order statuses, contact messages and newsletter list are all on the single Admin settings page, which is not linked in any public navigation (direct /admin.html only, plus a small footer-bottom Admin text link as in Design 1).
- WhatsApp: every WhatsApp link is built by one function from the single settings.whatsapp value (031702224046 as given, 12-digit flag stands per FACT-BANK; nothing corrected or guessed).

## Snow's global pre-delivery checklist, item by item
1. Real pictures everywhere: PASS. 36 real jacket photos in use; home hero, category rows (picture per category), featured/products (picture per product), quality splits (fabric textures), about/process/wholesale/contact all carry real pictures. No SVG panels or placeholder frames. Verified in screenshots at 390, 375, 360 and 1440.
2. No outline-box cards, no boxed icons, no hollow button rows: PASS. Card computed style has no border; separation is picture, surface and spacing. One solid gold Add to Cart per card; the whole card (picture and name) is the link; no View button anywhere (grep and rendered DOM confirm). Wishlist heart is a plain glyph over the picture, no box. Quick View was dropped entirely in this design rather than added as a second button.
3. Proper header: PASS. Desktop one row (logo, one-line nav, search/wishlist/cart icons) verified in a cropped 1440 capture; mobile is logo + search/cart icons + hamburger with a full drawer (48px links, categories expandable list, Help section), verified at 360/375/390. Admin is absent from the public nav (checked in rendered DOM). Announcement is one slim line with ellipsis. Search opens a full-width row under the header; the Search button is fully on screen at 360.
4. Hero readable on mobile: PASS. Headlines use a fluid clamp scale, fit inside the slide with side padding; arrows are small round buttons at bottom right, dots bottom left, neither touches the text (screenshots at 375 and 390, all slides use the same caption structure). One CTA per slide. Home has exactly one h1 (the first slide headline; later slides use a styled div, fixed after the first render check found 4 h1s).
5. Easy standard: PASS by the click-flow test: category in one tap (drawer or category rows), product in the grid, Add to Cart in one tap, cart count badge always visible, checkout one tap from cart, 3 payment options on one screen.
6. No template skeleton, no identical twin rows: PASS. Home sections each do a different job (slider = offer, category index = navigation, featured split = hero products, catalogue grid = range, quality band = the four real artwork badges set as one content-width band, not four matching tiles, rework highlight = process summary with link, leather split = one category spotlight, gallery strip, wholesale split). No testimonials, no pricing-plan cards, no invented proof anywhere. Numbers appear only on the real Process steps (1 to 6) where order matters.
7. Mobile first class: PASS. Product grid 2 per row at 360/375/390 (measured in the click-flow test: first row = 2 cards), 3 at 768, 4 at 1440. Tap targets: icon buttons 44px, drawer links 48px, slider dots carry a 44px hit area, card Add to Cart 50px. Cart and size tables sit in their own horizontal scroll containers. Content is visible on load (no scroll reveal, no hidden-until-animation content). Reduced motion: media block kills transitions and JS stops slider autoplay.
8. AI Slop Rules v1 banned list scan: PASS on the items applicable to a store: no gradients on text or buttons (only a black photo scrim on the hero), no glass, no glow, no emoji icons (one inline SVG icon set), no eyebrow above every section (no eyebrows at all), no decorative numbered markers outside the real process, no identical feature-card rows, no cards in cards, no fake badges (the NEW sticker from the data flags is not rendered), no invented stats/reviews, no em dash as a separator (zero em dash characters in the variant's own HTML/CSS/JS; titles use colons), card meta at 13px minimum, body copy 16px, focus-visible gold outline defined, Home has a single h1.
9. Facts vs FACT-BANK: PASS. Only confirmed facts used: brand lines, the four badges, six authorised categories, starting catalogue prices framed as starting catalogue prices, delivery as "confirmed on order", returns as "confirmed when we reply", email shown as "to be confirmed" (single admin setting, empty default), no Carhartt or dealer claim (grep clean), no reviews/ratings/sales figures, domain never claimed as bought or live.

## Layout battery, final
All 21 pages rendered in Chromium at 375, 768, 1024 and 1440: zero horizontal overflow on every page at every width, and "Crafted by ABIZ Global Services" present on every page at every width. Two overflows found in the first battery run (About negative-margin band at 375, Admin table at 375) were fixed at the root and the full battery was re-run clean.
All 22 files return HTTP 200 locally. JS syntax checked (node --check, app.js and data.js).

## Blockers and notes
- WhatsApp number confirmation (12 digits as given) is still Snow's pending decision, exactly as in Design 1; the number lives in the one admin setting.
- Bank details are the same dummy placeholders as Design 1, held only in admin settings.
- Admin is a single settings page (permitted in the brief): products/prices/stock, settings, payment toggles and bank fields, orders with statuses, messages/newsletter, reset. Category and slide editing from Design 1's fuller admin is not in this variant; catalogue data itself is identical and editable at the data level.
- Not deployed or published anywhere; files exist only in the variant folder for panel review.
