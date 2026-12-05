# Software & App Tutorials

Static HTML/CSS/JS site, no build step, ready for GitHub Pages. Preview: `python -m http.server 8000`.

## Before publishing
1. Contact email is set via `SITE_EMAIL` at the top of `script.js` (fills Contact and Privacy pages).
2. After publishing, run `python set-site-url.py https://your-real-site` to replace the `YOUR-SITE-URL.example` placeholder in `sitemap.xml` and `robots.txt` (or edit them by hand). Then submit the sitemap in Google Search Console.
3. Review Privacy and Terms for the services you actually use.
4. Read every tutorial and check steps on real devices; edit anything that does not match.
5. Test on a real phone.

## Adding a tutorial
Copy any tutorial `.html` file in the project root, edit the text, then add a card in `index.html`, an entry in `sitemap.xml`, and update filter counts.

## AdSense readiness (no approval guarantee)
Content is original, navigation is clear, and About, Contact, Privacy and Terms are linked in the header/footer. Before applying: publish more original tutorials, use your own domain, set the contact email, and follow Google's current publisher policies. If you add ads or analytics, update the Privacy policy first. Ad code and `ads.txt` are intentionally not included.
