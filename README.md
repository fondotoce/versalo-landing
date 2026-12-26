# Versalo Landing Page

One-page landing site for **Versalo** (a fictional product) that translates Shopify stores into 30 languages in one click.

## Features

- Exact hero headline: **Sell in 30 languages by Friday**
- Interactive storefront language preview (`EN`, `FR`, `DE`, `ES`, `JA`)
- Three benefit blocks tailored to Shopify merchants
- Single pricing card: **Starter — $19/month**
- Accessible signup form with inline validation and no-reload confirmation
- Exact analytics event on valid signup: `window.dataLayer.push({event: "generate_lead", plan: "starter"})`
- Complete SEO & social metadata (`<title>`, meta description, Open Graph title/description/image, and canonical link)
- Responsive down to 390 px phone width with zero sideways scrolling
- Zero external font requests or heavy frameworks for fast mobile PageSpeed scores

## Local Preview

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173` in your browser.
