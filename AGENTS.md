# Project conventions
- Keep custom-quoted project packages separate from fixed-price ongoing subscriptions in the shared package catalog; public project offers must lead to inquiries, while ongoing subscriptions retain their existing checkout flow.
- Keep approved-project payment packages in a separate private catalog, with an unlisted noindex page excluded from navigation and sitemaps; this preserves public custom-quote offers while allowing direct client payments.- Private preview offers are priced per request (preview_requests columns) and charged with Stripe price_data; the 24h expiry is set once by a DB trigger and never reset, so the countdown cannot be gamed client-side.
- Preview pages are reached by a secret access_token and read through server functions with the admin client; preview_requests has no anon access.
- Shared page sections live in src/components/cam, never exported from route files — route code-splitting can drop them.
- Keep client website screenshots in the separate client-sites catalog and shared ClientSitesGallery, apart from fictional design concepts and generic demos, to avoid misleading portfolio labels.
- Keep the six standalone demo URLs in public/demos with shared premium.css and per-page theme tokens; portfolio thumbnails must show the actual demo pages, and fictional brands/generated imagery must remain labelled.

- Serve compact emblem-only favicons from public/favicon.png and the matching touch icon; keep root icon links versioned when artwork changes so browsers refresh cached icons.
- Public prices live in src/lib/public-pricing.ts; the homepage shows only the growth trial (GrowthTrial sections) and /pricing renders the shared PricingSection, both reading the same constants so they cannot drift; plans without a verified checkout link to /contact?service=<inquiry option>.
