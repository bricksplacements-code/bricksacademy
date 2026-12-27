# BRICKS ACADEMY

Producer education brand for **Bricks** — free class signup on the home page, a dark webinar/class signup variant that keeps the proof sections, and the full program page behind them.

Live at <https://bricksacademy-rho.vercel.app> · repo: <https://github.com/bricksplacements-code/bricksacademy>

Run locally at <http://localhost:8100> while the dev server is running.

This is a separate project from the storefront at <https://bricksdamane.vercel.app> — different folder,
repo and Vercel project, so deploying this site does not touch the old one.

## Run it

No build step, no dependencies. Fonts, images and video are bundled locally.

```bash
python3 -m http.server 8100
```

Then open <http://localhost:8100>.

## Pages

| Page | What it is |
| --- | --- |
| `/` (`index.html`) | **Free Class signup** — light, single-screen opt-in page: wordmark + minimal nav, cutout of Bricks holding the 500,000-sold RIAA plaque, "Get Paid To Make Beats." headline, free class offer (selling beats + placements), white email card with the larger amber "Sign Up For The Free Class" button, placement credits, slim footer. |
| `/webinar.html` | **Dark class signup variant** — dark page in the program page's palette and typography: wordmark bar, "Free Class · By Bricks" pill eyebrow, "Get Paid To Make Beats." Inter Tight headline with gradient accent on "Paid", cutout of Bricks, blue "Register" button (WebinarJam embed that opens the WebinarJam registration form in a modal), placement credits. Below it: receipts marquee, artist wall, trophy wall, then a bottom registration section with a second "Register" button, then the slim footer. No film section. |
| `/program.html` | The full long-form program page (dark, cinematic): main film / VSL, receipts marquee, artist wall, trophy wall, community, founder, the Program bento, Inside the Vault, curriculum, results, 160 video reviews, how it works, who it's for, FAQ. |

The old long-form page used to live at `index.html`; it was renamed to `program.html` and the home page
was rebuilt as the simple signup page.

## Signup pages — how they work

Free class page: `index.html` + `css/signup.css` + `js/signup.js` (built-in email form, `SIGNUP` config).
Dark class page: `webinar.html` + `css/webinar.css` (on top of `css/site.css`) + `js/site.js`, plus the
WebinarJam button embed (hero + bottom registration section); it does not use `js/signup.js`.

- **Design** — light `#f4f4f4` page, `#fdfdfd` header and form card, near-black Inter Tight headline,
  amber `#eeaa14` CTA, grayscale placement wordmarks. Layout follows the Sam Ovens opt-in page:
  cutout photo on the left, headline / offer / white form card / credibility row on the right.
  On mobile the copy and form come first, then the full-bleed cutout sits on the footer line.
- **Hero cutout** — `assets/signup/bricks-plaque.jpg` (1000w) and `bricks-plaque-640.jpg` (640w).
  Background removed from the original photo, cutout composited onto flat `#f4f4f4` so it melts
  into the page background. If you change the page background colour, re-composite the photo on the
  new colour (or swap in a transparent PNG/WebP) or the rectangle will show.
- **Social image** — `assets/signup/og.jpg` (light free class page) and `assets/signup/og-webinar.jpg`
  (dark class page), both 1200×630. Regenerate after layout/copy changes.
- **Email form** — configured at the top of `js/signup.js`:

  ```js
  const SIGNUP = {
    endpoint: "",      // paste your form action URL (Formspree, Kit, Beehiiv, Skool, …)
    trainingUrl: "",   // optional: URL revealed after signup ("Watch the training now")
    storageKey: "bricks-free-training",
  };
  ```

  This form is only on `index.html`. With `endpoint` empty, the form still validates, shows the success state and stores
  signups in the browser's `localStorage` under `bricks-free-training` (testing only — no email is
  sent). When `endpoint` is set, the email is POSTed as form data (`email` field) and the success state
  only shows after a 2xx response. Set `trainingUrl` to reveal a button linking to the training /
  webinar after signup.
- **Copy to review** — headline "Get Paid To Make Beats."; offer "Get My FREE Class On How To Sell Your
  Beats, Get Placements With Major Artists, And Turn Making Beats Into Real Income — the exact system
  I used to go from homeless to producing for Drake, Young Thug & Lil Baby."; CTA "Sign Up For The Free
  Class" on the light home page (larger 64px pill, 1.34rem) and "Register" on the WebinarJam button
  (24px, `#005eff` at 95% opacity, pill radius); credits "Placements with: Drake, Lil Wayne, Lil Baby,
  Young Thug, Gunna".
- **WebinarJam button** (`webinar.html`) — the hero has the WebinarJam embed button instead of the email
  form; a second identical button sits in the bottom `#register` section (heading "Get Paid To Make
  Beats." + offer line). The snippet's markup is:

  ```html
  <div style="text-align:center;">
    <button data-testid="registration-embed-button-btn" type="button" class="wj-embed-button"
      data-webinarHash="okxn0t3" style="...">Register</button>
  </div>
  <script src="https://event.webinarjam.com/register/okxn0t3/embed-button?formTemplate=2&formColor=1&buttonText=Register"></script>
  ```

  One script tag at the end of `webinar.html` binds every `[data-webinarHash="okxn0t3"]` button and
  opens WebinarJam's registration modal (injected `.wj_registration-overlay` / `#wj_registration_frame`).
  Button text and the form template/colour live in the embed URL query; the inline button style is on
  the `<button>` itself. `css/webinar.css` adds only layout/hover/focus styles (`.so-reg`) and the
  bottom `.wj-cta` section; the modal itself is styled by WebinarJam (`styles_bottombar.css`).
- **Dark class variant** (`webinar.html`) — same offer copy, but the top uses the dark
  program-page design language instead of the light Sam Ovens layout: fixed brand bar (reused `.nav`
  styles, hamburger on mobile/tablet), "Free Class · By Bricks" `.eyebrow--pill`, Inter Tight 800
  headline with the tight tracking and gradient accent on "Paid", old `.hero__lede` copy colours,
  blue WebinarJam "Register" pill, and mono sky credits label. The cutout is composited onto flat `#05070d`
  (`bricks-plaque-dark.jpg` / `bricks-plaque-dark-640.jpg`), with the blue/violet glow kept on the
  copy side so no rectangle seam shows. Below the hero: `#proof` (receipts marquee), `#placements`
  (artist wall), `#awards` (trophy wall), `#register` (bottom registration section with the second
  WebinarJam button), then the slim dark footer (`.wfoot`). The "Start here" /
  main-film section has been removed, and the community, founder, program, vault, curriculum,
  results, reviews, FAQ and join sections are not included. `js/site.js` is guarded for the sections
  that are absent from this page.

## Full program page (`program.html`)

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
- **How it works**, **who it's for / not for**, **FAQ** and footer.
- **Join buttons** — link straight to Skool (Producer Pathway VIP). There is no on-site
  enrollment/pricing section or email form on this page.

## Swap the media

| What | Where |
| --- | --- |
| Signup cutout (light home page) | `assets/signup/bricks-plaque.jpg` + `bricks-plaque-640.jpg` |
| Signup cutout (dark webinar page) | `assets/signup/bricks-plaque-dark.jpg` + `bricks-plaque-dark-640.jpg` |
| Signup social image | `assets/signup/og.jpg` |
| Dark class social image | `assets/signup/og-webinar.jpg` (regenerate from the dark hero) |
| Hero video | `assets/video/hero.mp4` (16:9, muted-friendly, ~20s loop) |
| Hero poster | `assets/video/hero-poster.jpg` |
| Main film / VSL | `assets/video/hero.mp4` — swap the `src` in the `.vsl__frame` video for your sales video |
| Retreat film (modal) | same `hero.mp4` — change the `<video>` source in the `.film` block |
| Member screenshots | `assets/reviews/*.jpg` (9:16 crops) |
| Video review thumbs | `assets/video-reviews/<youtube-id>.jpg` (9:16 crops) |
| Plaque-night photos | `assets/awards/*.jpg` (4:3 / 3:4 / square crops) |
| Community photos | `assets/community/*.jpg` |

The program page hero is a cut from the retreat footage in `~/Desktop/retreat`. Re-encode with:

```bash
ffmpeg -i input.mp4 -an -vf "scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,fps=30" \
  -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart assets/video/hero.mp4
```

## Add or change video reviews

Each card is a `<button class="video" data-video="YOUTUBE_ID">` in `program.html`. The lightbox loads
`youtube-nocookie.com/embed/<id>` on click. Add a matching 9:16 thumbnail in
`assets/video-reviews/<id>.jpg` and update the name/quote in `video__meta`.

## Structure

```
index.html        Free Class signup page (home)
webinar.html      Dark class signup hero + receipts, artist wall, trophy wall
program.html      Full long-form program page
css/
  fonts.css       local @font-face (Inter, Inter Tight, JetBrains Mono)
  signup.css      light class signup page layout, opt-in card, responsive
  webinar.css     dark signup hero (.so-hero/.so-*), WebinarJam button (.so-reg), bottom CTA (.wj-cta), slim footer (.wfoot)
  site.css        dark program tokens, layout, sections, responsive, reduced motion
js/
  signup.js       email capture for index.html
  site.js         webinar/program: film, reveal, marquee, video lightbox (guarded)
assets/
  signup/         cutouts (light + dark) + social images (og.jpg, og-webinar.jpg)
  video/          hero.mp4 + poster
  reviews/        member screenshots
  video-reviews/  YouTube thumbnails
  vault/          Bricks Audio product covers
  artists/        placement artist portraits (Wikimedia Commons)
  founder/        Bricks with plaques (portrait, 500K plaque, plaque wall)
  awards/         plaque-night and Billboard-wall photos + Grammy silhouette
  community/      retreat and mentorship photos
  fonts/          woff2 files
  img/            favicon
```

## Notes

- Home signup page palette: `#f4f4f4` background, `#fdfdfd` surfaces, `#070708` ink, `#eeaa14` amber CTA.
  Webinar page + program page palette: near-black `#05070d`, blue `#3b82f6` / sky `#7cc4ff`,
  Inter Tight display, Inter body, JetBrains Mono labels.
- Motion respects `prefers-reduced-motion`; the program page hero falls back to its poster.
- Pages cache-bust their CSS/JS with `?v=` query strings; bump the version after editing a file so
  deploys and local reloads don't serve a stale copy.
- `js/signup.js` wraps its code in an IIFE so it can load alongside other scripts without global
  `$` / `$$` collisions. `webinar.html` uses the WebinarJam button embed instead; its script injects
  its own jQuery and modal overlay. The bottom `#register` section is part of `webinar.html` and sits
  between `#awards` and the footer.
- Screenshots are the member's own submissions. Add the same "results vary" disclaimer wherever
  they're reused.
- Deploy as a static site from this folder: `vercel --prod`.
