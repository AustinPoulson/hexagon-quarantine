# Hexagon Quarantine

[See the hexagons on GitHub Pages](https://austinpoulson.github.io/hexagon-quarantine/).

This is a standalone recreation of the old Merchology storefront's decorative hexagon background. The page is blank apart from the tiles.

- [`index.html`](index.html) sets up the white page and styles the tiles. CSS clips each tile into a hexagon and makes the pattern translucent.
- [`tiles.js`](tiles.js) lays out staggered rows of tiles, randomly picks their colors, and leaves some positions empty. It redraws after a resize, using a smaller, flat pattern on narrow screens and a tilted pattern on wider screens.
- [`.nojekyll`](.nojekyll) lets GitHub Pages serve the files directly from `main`.

Open `index.html` in a browser to run it locally. There are no dependencies or build steps.
