# Heliatick Website

Static marketing site for [Heliatick](https://heliatick.com) — IT company behind RentTick (PG/hostel management) and retail billing & stock software.

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Home |
| `products.html` | RentTick & retail suite features |
| `about.html` | Company overview |
| `contact.html` | Contact form → Zoho email |
| `thank-you.html` | Post-submit redirect |
| `privacy.html` | Website privacy policy |

## Local preview

```bash
cd heliatick-website
python3 -m http.server 8080
# open http://localhost:8080
```

## Configuration

Edit `js/config.js` before deploy:

- `contactEmail` — your Zoho address (e.g. `contact@heliatick.com`)
- `formSubmitUrl` — FormSubmit endpoint (same inbox)
- `siteUrl` — production URL (used for thank-you redirect)

## Contact form (Zoho)

The form uses [FormSubmit.co](https://formsubmit.co) to POST to your Zoho inbox without a backend.

1. Deploy the site (or run locally and submit once).
2. Check **contact@heliatick.com** for a FormSubmit activation email and click the link.
3. Submit the form again — messages should arrive in Zoho Mail.

After activation, successful submits redirect to `thank-you.html`.

## Deploy on Cloudflare Pages

1. Push this repo to GitHub.
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → Connect Git.
3. Build settings: **None** (static). Build command empty. Output directory: `/` (repo root).
4. **Custom domains** → add `heliatick.com` and `www` (DNS should already be on Cloudflare).
5. Ensure `js/config.js` has the correct `siteUrl` for redirects.

## Structure

```
heliatick-website/
├── index.html
├── about.html
├── products.html
├── contact.html
├── thank-you.html
├── privacy.html
├── css/styles.css
├── js/config.js
└── js/main.js
```
