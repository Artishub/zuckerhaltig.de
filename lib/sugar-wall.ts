// Draws a wall of sugar cubes as SVG markup. Used for the inline SVG and, as a data URI, for the 365 small walls of a year.

const edge = 40;
const depth = 13;
// Free space above and to the right, so the walls of a year stay apart when tiled.
const gap = 22;

const sugar = { front: "#fffffb", top: "#ffffff", side: "#cfd8b4", line: "#8b9a68" };
const caramel = { front: "#c8692a", top: "#e29150", side: "#8f4316", line: "#7a3610" };
const ghostLine = "#6d8068";

export type SugarWall = { width: number; height: number; markup: string };

function columns(cubes: number) {
  if (cubes <= 24) return 6;
  return cubes <= 45 ? 9 : 11;
}

function block(x: number, y: number, width: number, colors: typeof sugar) {
  const face = (d: string, fill: string) => `<path d="${d}" fill="${fill}"/>`;
  return `<g stroke="${colors.line}">${
    face(`M${x + width} ${y}l${depth} ${-depth}v${edge}l${-depth} ${depth}z`, colors.side)
  }${face(`M${x} ${y}l${depth} ${-depth}h${width}l${-depth} ${depth}z`, colors.top)
  }${face(`M${x} ${y}h${width}v${edge}h${-width}z`, colors.front)}</g>`;
}

const round = (value: number) => Math.round(value * 100) / 100;

// Splits cube number `index` (0-based) into the part up to the daily limit and the part above it.
export function cubeParts(index: number, cubes: number, limit: number | null) {
  const end = Math.min(index + 1, cubes);
  const cut = limit === null ? end : Math.min(Math.max(limit, index), end);
  return { below: round(cut - index), above: round(end - cut) };
}

export function sugarWall({ cubes, ghost = 0, limit, cols = columns(Math.max(cubes, ghost)) }: { cubes: number; ghost?: number; limit: number | null; cols?: number }): SugarWall {
  const most = Math.max(cubes, ghost);
  const rows = Math.max(Math.ceil(most / cols), 1);
  const width = cols * edge + depth + gap;
  const height = rows * edge + depth + gap;
  const position = (index: number) => ({
    x: 1 + (index % cols) * edge,
    y: height - 1 - (Math.floor(index / cols) + 1) * edge,
  });

  let markup = "";
  if (ghost > cubes) {
    for (let index = Math.floor(cubes); index < ghost; index += 1) {
      const { x, y } = position(index);
      markup += `<rect x="${x + 2}" y="${y + 2}" width="${round(Math.max(Math.min(1, ghost - index) * edge - 4, 1))}" height="${edge - 4}" fill="none" stroke="${ghostLine}" stroke-width="1.2" stroke-dasharray="4 4"/>`;
    }
  }
  for (let index = 0; index < cubes; index += 1) {
    const { x, y } = position(index);
    const { below, above } = cubeParts(index, cubes, limit);
    const parts = `${below > 0 ? block(x, y, below * edge, sugar) : ""}${above > 0 ? block(x + below * edge, y, above * edge, caramel) : ""}`;
    markup += `<g class="cube" style="--i:${index}">${parts}</g>`;
  }
  return { width, height, markup: `<g stroke-linejoin="round">${markup}</g>` };
}

export function sugarWallDataUri(wall: SugarWall) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wall.width} ${wall.height}" width="${wall.width}" height="${wall.height}">${wall.markup}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
