# Invoice Maker

A simple invoicing app for a small UK business: invoices, quotes, job log, expenses and mileage,
VAT summary and client statements. It runs in the web browser, works with no signal once opened,
and can sync between devices through the user's own Google Drive (a hidden app folder only).

- `index.html` is the whole app.
- `config.js` holds the Google client ID (public by design; Google only accepts it from this site's address).
- `sw.js` and `manifest.webmanifest` let it install on a phone and open offline.

No invoice data is stored in this repository.
