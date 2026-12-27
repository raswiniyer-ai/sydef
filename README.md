# Reckon Cook — website

Static single-page site for **Reckon Cook** masalas, built along the lines of bawamasalacompany.com:
hero with rotating headline → trust strip → product carousel → legacy pillars → recipes → dealerships → contact form → footer, plus a floating **Quick Enquiry** button and two modals (product details, enquiry).

## Files

```
index.html
assets/css/style.css
assets/js/main.js
assets/img/  (pack shots + recipe/lifestyle stills)
preview-desktop.png / preview-mobile.png  (screenshots)
```

## Open it

Double-click `index.html` — no build step, no server needed.

## Make the enquiry form deliver

Open `assets/js/main.js` and fill `CONTACT` at the top:

```js
var CONTACT = { whatsapp: "919876543210", email: "" };
```

- `whatsapp` — digits only with country code. The form opens WhatsApp with the enquiry pre-typed.
- `email` — used if WhatsApp is blank; opens the visitor's mail app with the enquiry pre-typed.

Until one is set, the form validates and shows a note that no number is connected (nothing is silently lost).

## Content to replace / confirm

- Contact points on the Contact section: currently only "Kerala, India" — add phone, email, full address.
- "Coming soon" product tiles (Garam Masala is dropped; product line is Chicken Masala, Meat Masala, Sambar Masala, Chilli Powder) — swap for real products as they launch, with their pack shots.
- Recipes — the three dishes use the Chicken Masala; edit freely.
- No prices are shown anywhere; add them when you have them.

## Deploy

Any static host works (Netlify / Cloudflare Pages / GitHub Pages / a folder on Caddy). To serve from Caddy, point `root` at this folder.
