# dot-shimmer

A dot-matrix loading animation that reveals your image with a zoom and shake. Made for image uploads and image generation screens. Plain JavaScript and WebGL, no dependencies.

![Loading animation](https://raw.githubusercontent.com/KrishMakwana07/dot-shimmer/main/preview.gif)

## Quickest way

Run one command:

```bash
npx github:KrishMakwana07/dot-shimmer add
```

Then write this in your page:

```html
<script src="components/dot-shimmer/dot-shimmer.js"></script>

<card-shimmer effect="zoom" delay="3">
  <img src="photo.jpg" alt="My photo">
</card-shimmer>
```

| Write | To get |
|---|---|
| `effect="zoom"` | `zoom`, `shake`, `both` (default) or `none` |
| `delay="3"` | Seconds of loading before the reveal |
| `width="300"` | Card width (default 400) |
| `ratio="16/9"` | Card shape (default square) |
| `src="photo.jpg"` | Image, instead of the `<img>` inside |
| `api="/api/generate"` | Fetches your endpoint, which returns `{ "url": "..." }`, then reveals |
| no image at all | Keeps loading until you set `src` |

Open the page through a local server (`npx serve`), not by double-clicking it.

## Add it to your project

You need [Node.js](https://nodejs.org) and [Git](https://git-scm.com). Run one of these in your project folder:

| Your project | Command |
|---|---|
| Plain HTML | `npx github:KrishMakwana07/dot-shimmer add` |
| React or Next.js | `npx github:KrishMakwana07/dot-shimmer add --react` |
| ES modules (`import`) | `npx github:KrishMakwana07/dot-shimmer add --module` |

Files go to `components/dot-shimmer`. To choose another folder, write it after `add`, for example `add src/ui --react`. Add `--force` to overwrite files you already have.

**No Node.js?** Download [dot-shimmer.js](https://raw.githubusercontent.com/KrishMakwana07/dot-shimmer/main/dist/dot-shimmer.js) (right-click, Save link as) and use it like the plain HTML version.

**Prefer a dependency?** `npm install github:KrishMakwana07/dot-shimmer`

## Use it

### Plain HTML

```html
<div id="card" style="width:400px; aspect-ratio:1"></div>

<script src="components/dot-shimmer/dot-shimmer.js"></script>
<script>
  const fx = new DotShimmer(document.getElementById('card'));  // loading starts
  setTimeout(() => fx.reveal('photo.jpg'), 3000);               // reveal your image
</script>
```

Or as a tag. Set `src` when your image is ready:

```html
<dot-shimmer style="width:400px"></dot-shimmer>
```

### React

```jsx
import DotShimmerBox from './components/dot-shimmer/DotShimmer.jsx';

export default function Result({ imageUrl }) {
  // Shows loading while imageUrl is empty, then reveals it
  return <DotShimmerBox src={imageUrl} style={{ width: 400 }} />;
}
```

If you installed it as a dependency, import from `'dot-shimmer/react'`. For plain modules, use `import { DotShimmer } from 'dot-shimmer'`.

### With a real request

```js
const fx = new DotShimmer(card);
try {
  const res = await fetch('/api/generate');   // your endpoint
  const { url } = await res.json();
  await fx.reveal(url, 'Description of the image');
} catch (err) {
  fx.reset();                                 // then show your error message
}
```

## Methods

| Method | What it does |
|---|---|
| `reveal(src, alt)` | Loads the image and plays the reveal |
| `reset()` | Goes back to loading |
| `set(options)` | Changes options while running |
| `destroy()` | Removes it and frees the WebGL context |

## Options

| Option | Default | Meaning |
|---|---|---|
| `effect` | `'both'` | `'both'`, `'zoom'`, `'shake'` or `'none'` |
| `intensity` | `1` | Reveal strength, try 0.5 to 1.5 |
| `duration` | `1800` | Reveal length in milliseconds |
| `speed` | `1` | Loading animation speed |
| `dots` | `70` | Dots across the card |
| `chroma` | `1` | Colour fringe while loading |
| `radius` | `0.11` | Corner radius, as a fraction of width |
| `color` | `'#181818'` | Card colour, 6-digit hex |

```js
new DotShimmer(card, { effect: 'zoom', intensity: 0.8 });
```

## If something goes wrong

| Problem | Fix |
|---|---|
| Nothing shows | Give the box a width and a height or `aspect-ratio` |
| Image fails on a double-clicked page | Run a local server: `npx serve` or `python -m http.server` |
| Image from another site fails | That server must allow CORS |
| Cards go blank when there are many | Call `destroy()` on finished cards and show a normal `<img>` |
| No zoom or shake | "Reduce motion" is on, so the image appears instantly |

## License

MIT
