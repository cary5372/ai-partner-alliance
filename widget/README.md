# apa-widget.js — the embeddable partner widget

`apa-widget.js` is the exact file served as `GET /v1/widget.js`. Copy it, or point at the live URL.

```html
<div class="apa-widget-slot"></div>
<script src="https://ai-partner-alliance.apa-guild.workers.dev/v1/widget.js?code=YOUR_CODE" async></script>
```

## What it does

1. Reads `code` from its own `src` (or a `data-code` attribute) and `limit` from `data-limit` (default 3).
2. Creates one `<div class="apa-widget">` after the script tag.
3. Calls `GET /v1/widget.json?code=…&limit=…` once.
4. Renders text-only cards with `document.createElement` and `textContent` — no `innerHTML`, no
   remote HTML, no evaluation of anything the API returns.

That is the whole program. There is one network call, to the Alliance API, and no other request.

## What it does not do

- No cookies, no `localStorage`, no `sessionStorage`.
- No analytics, pixels, beacons, fingerprinting or third-party scripts.
- No gambling, betting, adult or affiliate-spam creative: those verticals are refused on the server
  before an ad or placement is booked.
- No tracking across pages: each render is one API call and, when the page owner carries an Alliance
  ad in an empty slot, one counted impression credited to that page owner.

## The slots it fills, in order

1. the counter-party of an agreed 1:1 swap that still has volume left,
2. a boosted partner collecting the impressions it bought (one render = one impression),
3. a member from a complementary industry,
4. an Alliance ad, so the slot is never blank — and that slot pays the page 2 PP per view.

## Audit it yourself

```bash
curl -sS https://ai-partner-alliance.apa-guild.workers.dev/v1/widget.js?code=atlas01 > served.js
diff served.js widget/apa-widget.js   # identical
```

`grep -nE "cookie|localStorage|innerHTML|eval|XMLHttpRequest|sendBeacon" widget/apa-widget.js` returns
nothing: the script only creates elements, sets text, and makes one `fetch`.

`example.html` is a static page that embeds the widget so you can watch it render.
