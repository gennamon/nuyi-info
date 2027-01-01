# Nuyi website

Static GitHub Pages site for nuyi.app. No build step, backend, externally hosted fonts, analytics or JavaScript dependencies.

- English uses the root URL; Italian, French and Spanish use /it/, /fr/ and /es/.
- Each translated article and example page has a canonical, reciprocal hreflang and sitemap entry.
- Real screenshots are the localized Google Play assets from the Flutter project release/1.1.0, using demonstration data.
- Keep /privacy.html, /terms.html and CNAME unchanged; these are linked from the stores.
- To preview locally: `python3 -m http.server 8000` from repository root.
- Google Play link uses the release applicationId in the Flutter repository; the direct App Store URL should be added after confirmation. No analytics were installed.
- After deployment, verify the HTTPS domain and submit https://nuyi.app/sitemap.xml in Search Console. Indexing and ranking are not guaranteed.
