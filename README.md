# dot-shimmer

Dot-matrix image loading effect with a zoom and shake reveal. No dependencies.

## Copy the source into your project

```bash
npx dot-shimmer add            # plain <script> version
npx dot-shimmer add --react    # React component
npx dot-shimmer add src/ui --module
```

Files go to `components/dot-shimmer` unless you name a folder.

With the shadcn CLI:

```bash
npx shadcn@latest add https://cdn.jsdelivr.net/npm/dot-shimmer@1.0.0/registry/dot-shimmer.json
```

## Or install it

```bash
npm install dot-shimmer
```

```js
import { DotShimmer } from 'dot-shimmer';
const fx = new DotShimmer(document.querySelector('#card'));
fx.reveal('/photo.jpg', 'Description of the image');
```

```jsx
import DotShimmerBox from 'dot-shimmer/react';
<DotShimmerBox src={url} effect="both" style={{ width: 400 }} />
```

## Or use a CDN

```html
<script src="https://cdn.jsdelivr.net/npm/dot-shimmer@1.0.0/dist/dot-shimmer.js"></script>
<dot-shimmer style="width:400px" src="photo.jpg"></dot-shimmer>
```

## API

`reveal(src, alt)`, `reset()`, `set(options)`, `destroy()`.

Options: `effect` (`both`, `zoom`, `shake`, `none`), `intensity`, `duration`, `speed`, `dots`, `chroma`, `radius`, `color`.

The element needs a size. Images from another domain need CORS headers, and local files need a web server.
