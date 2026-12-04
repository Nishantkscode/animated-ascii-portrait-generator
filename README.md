# Animated ASCII Portrait Generator

Turn any photo into a **living portrait made of glowing ASCII characters**. It decodes into place, breathes, blinks, follows your cursor with its eyes, and its hair sways in the wind.

Built with **HTML5, CSS3, JavaScript and the Canvas API**: no libraries, no build step, no server, and **your photo never leaves your browser**.

## 🚀 Live Demo

**[View Live Website](https://nishantkscode.github.io/animated-ascii-portrait-generator/)**

**[View GitHub Repository](https://github.com/Nishantkscode/animated-ascii-portrait-generator)**

## 📸 Screenshots

| Desktop (Dark) | Desktop (Paper) | Mobile |
|---|---|---|
| ![Dark theme](docs/screenshots/desktop-dark.png) | ![Paper theme](docs/screenshots/desktop-paper.png) | ![Mobile](docs/screenshots/mobile.png) |

## ✨ Features

- **Image Upload and Drag-and-Drop:** Supports JPG, PNG, WebP and GIF files up to 25 MB, with clear errors for invalid files.
- **Customization Panel:** Adjust character density, brightness, contrast and glow.
- **Animation Controls:** Play/pause, speed control (0.25x to 3x), and replay the reveal.
- **Dark and Paper Themes:** Themes are remembered between visits and follow your operating system preference.
- **PNG Export:** Save the current frame using the export button or `S` shortcut.
- **Eye Calibration:** Three clicks enable blinking and eye tracking for your own photo.
- **Cinematic Effects:** Decoding reveal, breathing, windblown hair strands, drifting ASCII backdrop, film grain, cursor spotlight and ripples.
- **Responsive Design:** Optimized for desktop, tablet and mobile devices.
- **Accessibility:** Keyboard accessible and respects the reduced-motion preference.
- **Browser-Based Processing:** Images are processed locally without uploading them to a server.

## 🛠️ Technologies

- HTML5
- CSS3 (Custom Properties, Grid, `color-mix`)
- Vanilla JavaScript (ES2020)
- Canvas 2D API
- FileReader API
- Drag and Drop API
- ResizeObserver API

No external libraries or installation required.

## 💻 Run Locally

**Simply open `index.html`** in Chrome, Edge, Firefox or Safari.

Alternatively, serve the project folder using Python:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## 🖼️ Use Your Own Portrait as the Default (Optional)

Browsers cannot read pixels of local image files directly, so a small Node.js script embeds the photo without requiring additional packages.

```bash
node tools/embed-photo.js my-photo.jpg
```

This generates `js/my-portrait.js` (git-ignored) and adds a script tag for it to `index.html`.

**Privacy note:** Do not commit the generated personal image or its script reference if you do not want your photo to become publicly accessible.

The default site uses an original illustrated demo portrait, not a real person.

## 🎮 Controls and Keyboard Shortcuts

| Key | Action | Key | Action |
|---|---|---|---|
| `P` | Play / Pause | `S` | Save PNG |
| `T` | Switch Theme | `R` | Replay Reveal |
| `C` | Calibrate Eyes | `D` | Debug Overlay |

Click or tap the portrait for a ripple effect. Move the mouse for a spotlight and eye-tracking interaction.

## 📁 Project Structure

```text
animated-ascii-portrait-generator/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── animated-ascii.js
│   ├── app.js
│   ├── portrait.js
│   └── sample-portrait.js
├── tools/
│   └── embed-photo.js
├── docs/
│   └── screenshots/
├── .nojekyll
└── README.md
```

## 🌐 Deployment

The project is deployed using **GitHub Pages**.

- **Hosting:** GitHub Pages
- **Deployment Source:** `main` branch
- **Directory:** `/ (root)`

**Live Website:** [Animated ASCII Portrait Generator](https://nishantkscode.github.io/animated-ascii-portrait-generator/)

## 🔒 Privacy

- Images are read using the FileReader API and drawn locally.
- Uploaded photographs are not sent to an external server.
- Only your theme preference is saved in browser `localStorage`.
- No account or backend is required.

## 🙌 Attribution

This project builds on the open-source **Animated ASCII Portrait** by its original contributors.

Original contributor: [@aiwithaarzoo](https://www.instagram.com/aiwithaarzoo/).

The original rendering engine is preserved. This version adds the landing page, customization panel, animation controls, theming, PNG export, responsive UI and tests.

---

**Developed by [Nishant Kumar Sharma](https://github.com/Nishantkscode)**

⭐ If you like this project, consider giving the repository a star!
