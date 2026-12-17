const colors = [
  "#021d49", "#00babc", "#52b7ba", "#84dade",
  "#bbe7e9", "#d0d3d4", "#84d9dd", "#00b9ba",
];
const tileWidth = 95;
const columnStep = 103;
const rowStep = 86;
const tiles = document.querySelector(".tiles");

function drawTiles() {
  const width = tiles.clientWidth;
  const compact = width < 950;
  const tilt = compact ? 0 : width >= 2000 ? 10 : 15;
  const columns = Math.max(2, Math.ceil((width + columnStep) / columnStep));
  const count = compact ? 16 : Math.max(100, columns * 4);
  const gapChance = compact ? 0.3 : 0.35;
  const layer = document.createDocumentFragment();

  for (let index = 0; index < count; index++) {
    if (Math.random() < gapChance) continue;

    const row = Math.floor(index / columns);
    const column = index % columns;
    const offset = row % 2 === 0 ? 0 : columnStep / 2;
    const tile = document.createElement("div");

    tile.className = "tile";
    tile.style.left = `${column * columnStep + offset - tileWidth / 2}px`;
    tile.style.bottom = `${row * rowStep}px`;
    tile.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    layer.append(tile);
  }

  tiles.style.setProperty("--tilt", `${tilt}deg`);
  tiles.replaceChildren(layer);
}

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(drawTiles, 200);
});

drawTiles();
