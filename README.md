# Sanket & Karuna — Royal Indian Wedding Website (v5 Final Build)

## What's New in v5
- **Sitting Indian Spitz (Jerry):** Replaced the running animation with a cute sitting white Indian Spitz right below *"With love and tail wags, Jerry"* featuring a gentle head tilt, occasional blink, and wagging fluffy tail.
- **WhatsApp Link Preview Fix:** Added `assets/background/opening-palace.jpg` and updated `og:image` / `og:url` to use full absolute GitHub Pages URLs so WhatsApp reliably shows the royal preview thumbnail.
- **Audio Ready:** Drop any soft instrumental MP3 named `wedding-music.mp3` into `assets/audio/` to enable the top-right mute/unmute button (paused by default until tapped).

## Live URL
`https://sanketbhalbar-a11y.github.io/sanket-karuna-wedding/`

## v6 Update
- **Audio Auto-Start:** `script.js` now attempts to play `assets/audio/wedding-music.mp3` immediately on load and automatically starts on the guest's first tap or scroll if blocked by mobile browsers.

## v7 Update
- **Home Page Explore Cue:** Added a discreet bottom-centre `Swipe to Explore` pill with a gently animated downward chevron on `#opening` linking smoothly to `#invitation`.

## v8 Update
- **Home — Music Label:** Added a discreet `Tap for music` label beside the top-right audio icon; it disappears automatically once the music starts playing.
- **Home — Date:** Removed `• Mumbai` beside `11 February 2027`.
- **Page 2 — Couple Names:** Wrapped `Sanket & Karuna` in `white-space: nowrap` so it always stays on one line.
- **Reception — Date & Day:** Removed the highlighted box/borders around `Thursday / 11 February 2027` so it sits cleanly and plainly.
- **Link Thumbnail:** Confirmed `og:image` uses `assets/background/opening-palace.jpg`, which is the exact home page illustration without any timer box.

## v9 Update
- **WhatsApp Preview Fix:** Compressed the thumbnail to under 200 KB as `assets/background/wa-preview-v2.jpg` and added `og:image:type`, `og:image:width`, and `og:image:height` meta tags in `index.html` to bypass WhatsApp caching.
