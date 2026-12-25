# dot-shimmer

### A different way to reveal images.

A WebGL-powered dot-matrix image reveal animation built with plain JavaScript.

Transform ordinary image loading into a visual experience using animated particles, smooth transitions, zoom, and shake effects.

Designed for AI image generation, image uploads, image previews, galleries, and modern web interfaces.

<p align="center">
  <img src="https://raw.githubusercontent.com/KrishMakwana07/dot-shimmer/main/preview.gif" alt="dot-shimmer preview" width="600">
</p>

<p align="center">
  <b>Vanilla JavaScript · WebGL · React · Zero Runtime Dependencies</b>
</p>

---

## Features

- **Dot-matrix animation:** Reveal images through an animated particle pattern.
- **Multiple effects:** Zoom, shake, both, or none.
- **Easy integration:** Use a custom HTML element or JavaScript API.
- **React support:** Dedicated React component included.
- **API integration:** Reveal images returned by your own generation endpoint.
- **Customizable:** Adjust animation duration, intensity, speed, dot density, and appearance.
- **Lightweight:** No external runtime dependencies.
- **WebGL powered:** GPU-accelerated visual rendering.
- **Open source:** Released under the MIT License.

## Installation

There are three ways to add dot-shimmer to your project.

### Method 1: Clone the repository

**1. Clone the GitHub repository**

```bash
git clone https://github.com/KrishMakwana07/dot-shimmer.git
```

**2. Locate the compiled JavaScript file**

```text
dot-shimmer/
└── dist/
    ├── dot-shimmer.js
    └── dot-shimmer.mjs
```

**3. Copy the browser build**

Copy `dist/dot-shimmer.js` into your project.

Recommended project structure:

```text
your-project/
│
├── index.html
├── photo.jpg
│
└── components/
    └── dot-shimmer/
        └── dot-shimmer.js
```

**4. Import the script**

Add this before the closing `</body>` tag:

```html
<script src="./components/dot-shimmer/dot-shimmer.js"></script>
```

**5. Start using dot-shimmer**

```html
<card-shimmer effect="zoom" delay="2">
    <img src="./photo.jpg" alt="Image preview">
</card-shimmer>
```

You're ready to go!

### Method 2: Download the JavaScript file

Don't want to clone the entire repository?

Download the compiled browser build directly:

**[Download dot-shimmer.js](https://raw.githubusercontent.com/KrishMakwana07/dot-shimmer/main/dist/dot-shimmer.js)**

Place it inside your project and import it using a script tag.

### Method 3: Download the complete source code

Download the repository as a ZIP archive:

**[Download ZIP](https://github.com/KrishMakwana07/dot-shimmer/archive/refs/heads/main.zip)**

Extract the archive and copy the required files into your project.

---

## Quick Start

Create an `index.html` file:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>dot-shimmer Demo</title>
</head>
<body>

    <card-shimmer effect="zoom" delay="2">
        <img src="./photo.jpg" alt="My image">
    </card-shimmer>

    <script src="./components/dot-shimmer/dot-shimmer.js"></script>

</body>
</html>
```

Place `photo.jpg` beside your HTML file.

### Run your project

Use a local development server:

```bash
npx serve .
```

Or use Python:

```bash
python -m http.server 8000
```

Open the local URL displayed in your terminal.

---

## Usage

### 1. HTML Custom Element

The simplest way to use dot-shimmer is with `<card-shimmer>`.

```html
<card-shimmer effect="both" delay="2">
    <img src="./photo.jpg" alt="Preview">
</card-shimmer>
```

### 2. Using an image URL directly

Instead of placing an image inside the component, provide its URL through `src`.

```html
<card-shimmer
    src="./photo.jpg"
    effect="zoom">
</card-shimmer>
```

### 3. Empty loading card

Create a loading card without an initial image.

```html
<card-shimmer effect="zoom"></card-shimmer>
```

Set the `src` attribute when your image becomes available.

### 4. Alternative custom element

The original `<dot-shimmer>` element is also supported.

```html
<dot-shimmer
    style="width:400px"
    src="./photo.jpg"
    effect="zoom">
</dot-shimmer>
```

---

## Animation Effects

| Effect | Description |
|---|---|
| `zoom` | Reveals the image with a zoom transition. |
| `shake` | Adds a shake effect during the reveal. |
| `both` | Combines zoom and shake effects. |
| `none` | Removes the additional reveal effects. |

Example:

```html
<card-shimmer effect="shake">
    <img src="./photo.jpg" alt="Shake effect">
</card-shimmer>
```

## HTML Attributes

| Attribute | Default | Description |
|---|---|---|
| `effect` | `both` | Reveal animation type. |
| `delay` | `0` | Loading delay in seconds. |
| `width` | `400px` | Card width. |
| `ratio` | `1` | Card aspect ratio. |
| `src` | — | Image source URL. |
| `api` | — | Image-generation API endpoint. |
| `speed` | `1` | Loading animation speed. |
| `intensity` | `1` | Reveal effect strength. |
| `radius` | `0.11` | Corner radius. |
| `dots` | `70` | Dot density. |
| `chroma` | `1` | Colour fringe intensity. |
| `duration` | `1800` | Reveal duration in milliseconds. |
| `color` | `#181818` | Card background colour. |

Example:

```html
<card-shimmer
    effect="zoom"
    delay="2"
    width="400"
    ratio="16/9"
    speed="1"
    intensity="1"
    src="./photo.jpg">
</card-shimmer>
```

**Note:** Initialization-only attributes should be set before the component mounts. Only `src`, `api`, `speed`, `effect`, and `intensity` are currently observed for subsequent attribute changes.

---

## JavaScript API

For more control, initialize dot-shimmer directly.

```html
<div id="preview" style="width:400px; aspect-ratio:1"></div>

<script src="./components/dot-shimmer/dot-shimmer.js"></script>

<script>
    const card = document.getElementById('preview');

    const shimmer = new DotShimmer(card, {
        effect: 'zoom',
        intensity: 1,
        duration: 1800
    });

    // Reveal an image
    shimmer.reveal('./photo.jpg', 'Image preview');
</script>
```

### Available Methods

| Method | Description |
|---|---|
| `reveal(src, alt)` | Loads and reveals an image. |
| `reset()` | Resets the animation to its loading state. |
| `set(options)` | Updates supported configuration options. |
| `destroy()` | Stops the animation and releases resources. |

Example:

```javascript
// Reveal an image
await shimmer.reveal('./photo.jpg');

// Reset
shimmer.reset();

// Update settings
shimmer.set({
    effect: 'shake',
    intensity: 1.2
});

// Clean up
shimmer.destroy();
```

### JavaScript Configuration

| Option | Default | Description |
|---|---|---|
| `effect` | `'both'` | Reveal animation. |
| `intensity` | `1` | Reveal strength. |
| `duration` | `1800` | Animation duration in milliseconds. |
| `speed` | `1` | Loading animation speed. |
| `dots` | `70` | Dot density. |
| `chroma` | `1` | Colour fringe intensity. |
| `radius` | `0.11` | Corner radius relative to width. |
| `color` | `'#181818'` | Background colour. |

---

## React Integration

A React component is included in the repository.

### Installation

Clone the repository and copy these files into your project:

```text
components/
└── dot-shimmer/
    ├── dot-shimmer.js
    └── DotShimmer.jsx
```

For `DotShimmer.jsx`, use the supplied `react/index.js` component with its import path adjusted to the copied JavaScript module build.

### Usage

```jsx
import DotShimmerBox from './components/dot-shimmer/DotShimmer.jsx';

export default function ImagePreview({ imageUrl }) {
    return (
        <DotShimmerBox
            src={imageUrl}
            effect="zoom"
            style={{ width: 400 }}
        />
    );
}
```

React must be installed in your project. The supplied React component uses React hooks and the ES module build.

---

## Image Generation API

You can connect dot-shimmer to your own image-generation endpoint.

```html
<card-shimmer
    effect="zoom"
    api="/api/generate">
</card-shimmer>
```

Your endpoint must respond to a GET request with JSON:

```json
{
    "url": "https://example.com/generated-image.jpg"
}
```

The component retrieves the returned image URL and uses it for the reveal animation.

**Important:** dot-shimmer handles the loading and reveal experience. You must build and host the actual image-generation API yourself.

---

## Browser Compatibility

dot-shimmer uses:

- JavaScript
- WebGL
- HTML Custom Elements
- Image decoding
- Intersection Observer

Use a modern browser with WebGL support enabled.

The component includes a fallback path when WebGL is unavailable, although the fallback appearance should be tested in your target browsers.

---

## Troubleshooting

| Problem | Solution |
|---|---|
| Image does not appear | Verify the image URL and file path. |
| Component does not load | Check the JavaScript import path. |
| Animation does not start | Inspect browser console errors. |
| Works with VS Code but not directly | Use a local development server. |
| External image fails | Check the image server's CORS permissions. |
| Card appears blank | Check WebGL support and image decoding. |
| Animation looks different | Check reduced-motion browser settings. |
| Multiple cards affect performance | Destroy unused JavaScript API instances. |

### Correct image paths

Incorrect:

```html
<img src="D:\images\photo.jpg">
```

Correct:

```html
<img src="./photo.jpg">
```

---

## Project Structure

```text
dot-shimmer/
│
├── bin/
│   └── cli.js
│
├── dist/
│   ├── dot-shimmer.js
│   └── dot-shimmer.mjs
│
├── react/
│   └── index.js
│
├── registry/
│   └── dot-shimmer.json
│
├── preview.gif
├── package.json
├── LICENSE
└── README.md
```

## Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your implementation.
5. Submit a pull request.

For bugs, suggestions, or feature requests, visit [GitHub Issues](https://github.com/KrishMakwana07/dot-shimmer/issues).

## License

Released under the MIT License.

See [LICENSE](./LICENSE) for details.

## Links

- **Repository:** [GitHub](https://github.com/KrishMakwana07/dot-shimmer)
- **Source code:** [Browse files](https://github.com/KrishMakwana07/dot-shimmer/tree/main)
- **Issues:** [Report bugs](https://github.com/KrishMakwana07/dot-shimmer/issues)
- **Releases:** [Project releases](https://github.com/KrishMakwana07/dot-shimmer/releases)

---

<p align="center">
    <b>dot-shimmer</b>
    <br>
    Built by <a href="https://github.com/KrishMakwana07">Krish Makwana</a>
    <br><br>
    <sub>Making image loading feel different.</sub>
</p>
