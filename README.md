# AI × Computer Science 2046 — Ibong Adarna Website Presentation V4

This version is rebuilt as a minimalist vertical presentation with one viewport per section.

## Canva source

The titles, three primary questions, Selected Question, Desired, Undesired, Expected, group member names/questions, and Thank You section were rechecked against:

https://www.canva.com/design/DAHSdk-BcfI/up1bBIpw1fPcTZu5KRLiVQ/edit

## Main improvements

- 16 vertical sections matching the Canva sequence
- One-screen-per-section sizing on desktop, tablet, and phone
- Extra compact rules for short-height screens
- No horizontal/right-slide presentation flow
- Larger Ibong Adarna hero treatment
- Exact 4096 × 4096 local Adarna asset
- Non-generative background effects: CSS light, ember particles, SVG feathers, glass surfaces
- Minimal professional member cards
- Responsive typography and spacing
- Active top navigation
- Keyboard Up/Down/Page Up/Page Down navigation
- Scroll progress and page rail
- Reduced-motion support

## Images

The Ibong Adarna artwork is local and always available:

- assets/ibong-adarna-4096.png
- assets/ibong-adarna-4096.webp
- assets/ibong-adarna-original.png

The 4096 files were produced by non-generative resampling and sharpening only. The original supplied image was lower resolution, so the 4096 version has 4K pixel dimensions but cannot create true source detail that did not exist in the original.

### Member images

The Canva connector exposes the exact member-page renders but not downloadable original portrait bytes. The website therefore:

1. Loads the exact portrait area from the matching Canva member page.
2. Keeps a minimalist initials image layer behind it.
3. Automatically falls back to the initials layer if the Canva signed image expires or cannot load.

The exact current source URLs and page mapping are saved in:

assets/members/canva-member-sources.json

This prevents empty/broken image boxes. For a fully offline portrait build, place exported original portraits in `assets/members/` and replace the member image `src` values in `index.html`.

## Run

Open the folder in VS Code and use **Live Server** on `index.html`.
