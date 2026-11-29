# Sanket & Karuna — Wedding Website (Clean GitHub Pages Upload)

This package is prepared to be uploaded **directly into the repository root** (not inside another folder).

## Files and assets
- `index.html`, `style.css`, `script.js` are at the package root.
- `assets/background/palace-garden.png` is the animated palace backdrop source image.
- `assets/wedding-monogram.jpg` is the wedding monogram.
- `assets/gallery/udaipur-01.jpg` through `udaipur-17.jpg` are the supplied pre-wedding photographs.

All local image references are relative paths and were checked against the files included in this package.

## Design/features
- Mobile-first layout, with desktop as a secondary responsive layout.
- No Our Story section.
- No guest photo upload feature.
- Horizontal swipeable Polaroid-style pre-wedding gallery.
- Animated palace backdrop, event cards, countdown, map links and family closing section.

## GitHub Pages deployment
1. Extract this ZIP on your computer.
2. Open the extracted folder. Select **everything inside it** (not the enclosing folder).
3. In your GitHub repository, open the root of branch `main`.
4. Choose **Add file → Upload files** and drag the selected contents into the upload area.
5. Commit the changes. Replace the existing root-level `index.html`, `style.css`, and `script.js` when prompted; upload the `assets` folder into the root.
6. Keep GitHub Pages configured as `main` and `/(root)`.
7. Wait for the Pages deployment to complete, then hard-refresh the website (`Ctrl+Shift+R`).

Do not upload the enclosing extracted folder itself. The final repository root must contain `index.html`, `style.css`, `script.js`, and `assets/` side by side.
