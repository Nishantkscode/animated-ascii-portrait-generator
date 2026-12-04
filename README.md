# Animated ASCII Portrait Generator

Turn any photo into a **living portrait made of glowing ASCII characters**. It decodes into
place, breathes, blinks, follows your cursor with its eyes, and its hair sways in the wind.
Built with plain **HTML5, CSS3, JavaScript and the Canvas API**: no libraries, no build step,
no server, and **your photo never leaves your browser**.

**Live demo:** _see the repository's "About" link (GitHub Pages)_

## Screenshots

| Desktop (dark) | Desktop (paper) | Mobile |
|---|---|---|
| ![Dark theme](docs/screenshots/desktop-dark.png) | ![Paper theme](docs/screenshots/desktop-paper.png) | ![Mobile](docs/screenshots/mobile.png) |

## Features

- **Image upload and drag-and-drop** (JPG, PNG, WebP, GIF; up to 25 MB), with clear errors for invalid files
- **Customization panel:** character density, brightness, contrast, glow
- **Animation controls:** play/pause, speed (0.25x to 3x), replay the reveal
- **Dark and paper themes**, remembered between visits and following your OS preference
- **PNG export** of the current frame (button or `S`)
- **Eye calibration:** three clicks enable blinking and eye-tracking for your own photo
- Cinematic effects: decoding reveal, breathing, windblown hair strands, drifting ASCII
  backdrop, film grain, cursor spotlight and ripples; respects "reduce motion"
- Responsive layout for desktop, tablet and mobile; keyboard accessible
- Works from `file://` too: just open `index.html`

## Technologies

HTML5, CSS3 (custom properties, grid, `color-mix`), vanilla JavaScript (ES2020), Canvas 2D API,
FileReader, Drag and Drop API, ResizeObserver. Nothing to install.

## Run it

**Just open `index.html`** in Chrome, Edge, Firefox or Safari. Or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Use your own portrait as the default (optional, private)

Browsers cannot read pixels of local image files directly, so a tiny Node script embeds the
photo (Node.js, no packages):

```bash
node tools/embed-photo.js my-photo.jpg
```

This writes `js/my-portrait.js` (git-ignored) and adds a script tag for it to `index.html`.
**Do not commit that tag or file if you publish the site** unless you want the photo public.
The default site uses an original illustrated demo portrait, not a real person.

## Controls and shortcuts

| Key | Action | Key | Action |
|---|---|---|---|
| `P` | Play / pause | `S` | Save PNG |
| `T` | Switch theme | `R` | Replay reveal |
| `C` | Calibrate eyes | `D` | Debug overlay |

Click or tap the portrait for a ripple; move the mouse for a spotlight and eye-tracking.

## Project structure

```
index.html            Landing page + studio
css/style.css         Site styles, themes, responsive layout
js/animated-ascii.js  Rendering engine (photo -> ASCII, animation, export API)
js/app.js             Control panel wiring
js/portrait.js        Default settings
js/sample-portrait.js Built-in demo illustration
tools/embed-photo.js  Optional: embed a personal photo
docs/screenshots/     README images
```

## Deployment (GitHub Pages)

The site is fully static. Repository **Settings -> Pages -> Deploy from a branch ->
`main` / `/ (root)`**. All asset paths are relative, so it works at
`https://<user>.github.io/animated-ascii-portrait-generator/`. A `.nojekyll` file is included.

## Privacy

Images are read with the FileReader API and drawn locally. Nothing is uploaded or stored.
Only your theme choice is saved in `localStorage`.

## Attribution and license

This project builds on the open-source **Animated ASCII Portrait** by its original contributors
(see [@aiwithaarzoo](https://www.instagram.com/aiwithaarzoo/)). The original rendering engine is
preserved; this version adds the landing page, customization panel, animation controls, theming,
PNG export, responsive UI and tests. Released under the [MIT License](LICENSE); the original
copyright notice is retained.
