# V10 — Light Parchment Edition

Lighter paper overlay, subtle clipped outer corners, higher contrast ink and larger small labels. Existing content and behavior retained.

# The Engineer’s Dispatch — Vintage Portrait Edition
Static portfolio with six chapters. Run `python3 -m http.server 5500` and open http://localhost:5500. No build step required.

The supplied vintage portrait is included as assets/portrait.jpg. The supplied page-flip recording is included unchanged as assets/page-turn.mp3. Audio playback requires browser interaction; mute and countdown controls remain available. The closing section no longer contains the duplicate return link; corner navigation remains. Keep your original ms1.png favicon in the root. Technology logos use Devicon CDN. HawkPe is in development.

## Antique edition (V7)
The six existing chapters use local parchment artwork split into left and right leaves. The content is real HTML, not baked into the artwork. The new `css/antique.css` is loaded after the original styles. The original portrait, MP3, timer and navigation are retained. Run `python3 -m http.server 5500` from this directory. External fonts and technology logos still require network access. Analytics is not configured.

## V8 — Safe paper layout
Fixed desktop book viewport, inset scrollable reading areas, stronger ink contrast, responsive typography and navigation inside the paper. Mobile uses stacked pages.

## V9 — Parchment Pages
Both panels use the supplied `assets/parchment.webp` texture, without a book cover or outer frame. The light overlay improves text contrast. Desktop uses two full-height pages with independent scrolling; mobile stacks the pages. Existing chapter content, audio and navigation are unchanged.

## V11 typography
The selected OldNewspaper Types font is not bundled: download was unavailable. Place a licensed WOFF2 or TTF in assets as oldnewspaper-types.woff2 or oldnewspaper-types.ttf. Until then the site uses IM Fell English (online) or Georgia (offline). Subtle SVG ink wear applies to large headings only.

## V12 reading refinement
Hidden scrollbars (wheel, touch and keyboard scrolling retained); descriptions 16–18px, labels 14–16px, with consistent line spacing. Existing font fallback remains until the selected font is supplied..

