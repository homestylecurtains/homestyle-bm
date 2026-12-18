HomeStyle BM v2.0 — PWA / design upgrade
=======================================

INSTALLING
Open the hosted HTTPS app URL in Chrome (Android/laptop), Edge (Windows), or Safari (iPhone/iPad).
Tap "Install App" or your browser's Install app / Add to Home Screen option.
On iPhone/iPad: Safari > Share > Add to Home Screen.
This is a Progressive Web App (PWA), not an APK or a Windows EXE.

HOSTING / UPDATING
Extract this ZIP. Upload all files except this README together, to the same
folder on your HTTPS static host (e.g. GitHub Pages). Open the hosted URL;
opening index.html directly as a file does not enable PWA installation.
If replacing a current hosted app, retain a backup of your original files.
For GitHub Pages use the index.html file as the entry point.
No SQL migration or Supabase database modification is required by this update.

DATA AND LOGIN
The existing Supabase project URL and publishable key remain in index.html.
Use the original HomeStyle BM email and password. No data has been copied,
modified, deleted or imported. Cloud data requires an internet connection.
The service worker caches only selected static assets and an offline notice;
it deliberately does not cache database responses or support offline accounting.
The existing accounting formulas, database queries, write operations, reports,
PDF and WhatsApp sharing logic remain unchanged from the supplied HTML.
Live database authentication, RLS and financial workflows require owner testing.
Potential issues in the original handover report are not addressed in this release.

VERSION CHANGES
- New dark-green brand palette and curtain app icon.
- Responsive sidebar, mobile menu overlay, accessible install dialog.
- Redesigned login, dashboard cards, inputs, buttons, forms, reports and tables.
- Quick access to existing order, purchase, payment and expense screens.
- Web app manifest, service worker, offline information page and install controls.

FILES
index.html             Existing app with updated interface.
theme.css              New visual styling.
app-shell.js           PWA installation and UI shell.
manifest.json          PWA metadata.
service-worker.js      Static asset and offline-screen support.
offline.html           Safe offline notice.
icon-192.png           App icon.
icon-512.png           App icon.
icon-maskable-512.png  Maskable icon.
apple-touch-icon.png   Apple home-screen icon.

No additional framework, packages, SQL scripts or service-role credentials.
