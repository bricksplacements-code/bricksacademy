# BRICKS ACADEMY

Sales site for **Producer Pathway VIP** and **Bricks Academy** — built to borrow the structure of
[editingevolution.com](https://www.editingevolution.com/) (cinematic video hero, proof, offer,
sprint, reviews, who-it's-for, FAQ) with Bricks' own brand, content and real results.

Live at <https://bricksacademy-rho.vercel.app> · repo: <https://github.com/bricksplacements-code/bricksacademy>

Run locally at <http://localhost:8100> while the dev server is running.

This is a separate project from the storefront at <https://bricksdamane.vercel.app> — different folder,
repo and Vercel project, so deploying this site does not touch the old one.

## Run it

No build step, no dependencies. Fonts, video and review screenshots are bundled locally.

```bash
python3 -m http.server 8100
```

Then open <http://localhost:8100>.

## What's inside

- **Hero** — full-bleed retreat montage with gradient scrim, headline, stats and two CTAs.
- **Main film** — a large 16:9 video sales-letter block at the top (`#film`). Click plays inline
  with sound and native controls; the poster is `assets/video/hero-poster.jpg`.
- **Receipts marquee** — BeatStars/Ledger screenshots of member sales, paused on hover.
- **Artist wall** — "Our members have gotten placements with": two counter-scrolling rows of circular
  artist photos (Drake, Lil Wayne, Lil Baby, Young Thug, Gunna, Meek Mill, Kevin Gates, Migos,
  21 Savage, NBA YoungBoy), styled after cymatics.fm. Photos via Wikimedia Commons.
- **Trophy wall** — real photos from plaque night: members holding RIAA platinum and gold plaques,
  a Billboard No. 1 wall, and a Kevin Gates gold single, plus a three-Grammy shelf panel. The Grammy
  silhouette path is public-domain (Wikimedia Commons, CC0); every other frame is a real photo.
- **Community / The room** — retreat group photo with a Jaitoven placement quote and two mentorship
  portraits. Photographed at the Academy.
- **The Program** — twelve-part bento: Vault (1,000+ sounds, presets and MIDI packs), Placement
  Pipeline, beats played for multi-platinum artists working on albums, label partnerships for
  newly signed artists, piano classes, beat reviews from top producers, exclusive bonus content,
  Pro Technique Vault, weekly coaching, Verified Producer Network, Academy Lite and Content
  Creation Blueprint.
- **Inside the Vault** — eight real Bricks Audio pack covers (Ultimate Bundle, All White Bricks 1–3,
  Issa Brick, Bricks City, Digital Trap, Pablo's Hi-Hat) linking to their product pages.
- **Curriculum** — six-week accordion with real lesson lists from the Academy.
- **Results** — member quote cards with result chips, plus a screenshot wall.
- **160 video reviews** — portrait YouTube cards that open a 9:16 lightbox player. All 160 live on
  [@thebricksacademy1157](https://www.youtube.com/@thebricksacademy1157).
- **How it works**, **who it's for / not for**, **FAQ**, **pricing/enrollment** and footer.
- **Email capture** — no backend; emails are stored in `localStorage` (`bricks-waitlist`) and the UI
  confirms. Wire it to ConvertKit/Mailchimp/Skool when ready.
- **Checkout buttons** — currently show "Enrollment opens soon" and focus the email field. Add the
  real URLs in `js/site.js`.

## Add the real checkout links

Open `js/site.js` and set:

```js
const CHECKOUT = {
  vip: "https://www.skool.com/producer-pathway-vip-4416",
  academy: "https://goodmusicproducer.com/order-page1648134542108",
};
```

With a URL present, the plan buttons open it in a new tab. With it empty, they scroll to the
enrollment form and show a toast.

## Swap the media

| What | Where |
| --- | --- |
| Hero video | `assets/video/hero.mp4` (16:9, muted-friendly, ~20s loop) |
| Hero poster | `assets/video/hero-poster.jpg` |
| Main film / VSL | `assets/video/hero.mp4` — swap the `src` in the `.vsl__frame` video for your sales video |
| Retreat film (modal) | same `hero.mp4` — change the `<video>` source in the `.film` block |
| Member screenshots | `assets/reviews/*.jpg` (9:16 crops) |
| Video review thumbs | `assets/video-reviews/<youtube-id>.jpg` (9:16 crops) |
| Plaque-night photos | `assets/awards/*.jpg` (4:3 / 3:4 / square crops) |
| Community photos | `assets/community/*.jpg` |

The current hero is a cut from the retreat footage in `~/Desktop/retreat`. Re-encode with:

```bash
ffmpeg -i input.mp4 -an -vf "scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,fps=30" \
  -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart assets/video/hero.mp4
```

## Add or change video reviews

Each card is a `<button class="video" data-video="YOUTUBE_ID">` in `index.html`. The lightbox loads
`youtube-nocookie.com/embed/<id>` on click. Add a matching 9:16 thumbnail in
`assets/video-reviews/<id>.jpg` and update the name/quote in `video__meta`.

## Structure

```
index.html
css/
  fonts.css     local @font-face (Inter, Inter Tight, JetBrains Mono)
  site.css      tokens, layout, sections, responsive, reduced motion
js/
  site.js       nav, reveal, counters, video lightbox, checkout, email capture
assets/
  video/        hero.mp4 + poster
  reviews/      member screenshots
  video-reviews/ YouTube thumbnails
  vault/        Bricks Audio product covers
  artists/      placement artist portraits (Wikimedia Commons)
  founder/      Bricks with plaques (portrait, 500K plaque, plaque wall)
  awards/       plaque-night and Billboard-wall photos + Grammy silhouette
  community/    retreat and mentorship photos
  fonts/        woff2 files
  img/          favicon
```

## Notes

- Colours and type: near-black `#05070d`, blue `#3b82f6` / sky `#7cc4ff`, Inter Tight display,
  Inter body, JetBrains Mono labels.
- Motion respects `prefers-reduced-motion`; the hero falls back to its poster.
- `index.html` loads `css/site.css?v=6` and `js/site.js?v=2`; bump the version after editing either
  file so deploys and local reloads don't serve a stale copy.
- Screenshots are the member's own submissions. Add the same "results vary" disclaimer wherever
  they're reused.
- Deploy as a static site (Vercel: `vercel --prod`).
