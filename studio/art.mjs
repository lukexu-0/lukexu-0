// Column bitmaps, low bit at the top. Card labels use a 5×7 face.
const body = {
  ' ': [0,0,0], '>': [65,34,20,8],
  A: [126,9,9,9,126], B: [127,73,73,73,54], C: [62,65,65,65,34],
  D: [127,65,65,34,28], E: [127,73,73,73,65], F: [127,9,9,9,1],
  G: [62,65,73,73,122], H: [127,8,8,8,127], I: [65,127,65],
  J: [32,64,65,63,1], K: [127,8,20,34,65], L: [127,64,64,64,64],
  M: [127,2,12,2,127], N: [127,4,8,16,127], O: [62,65,65,65,62],
  P: [127,9,9,9,6], Q: [62,65,81,33,94], R: [127,9,25,41,70],
  S: [38,73,73,73,50], T: [1,1,127,1,1], U: [63,64,64,64,63],
  V: [31,32,64,32,31], W: [63,64,56,64,63], X: [99,20,8,20,99],
  Y: [3,4,120,4,3], Z: [97,81,73,69,67],
  0: [62,81,73,69,62], 1: [66,127,64], 2: [98,81,73,73,70],
  3: [34,65,73,73,54], 4: [24,20,18,127,16], 5: [39,69,69,69,57],
  6: [62,73,73,73,50], 7: [1,113,9,5,3], 8: [54,73,73,73,54],
  9: [38,73,73,73,62], ',': [64,32],
};

// Five-row lettering for the thermometer, bowl and Soup’s dreams.
const compact = {
  ' ': [0,0], C: [14,17,17], F: [31,5,1], N: [31,2,4,31], Y: [3,28,3], Z: [25,21,19],
  O: [14,17,17,14], P: [31,5,2], S: [18,21,9], U: [15,16,15],
  0: [31,17,31], 1: [18,31,16], 2: [29,21,23], 3: [17,21,31], 4: [7,4,31],
  5: [23,21,29], 6: [31,21,29], 7: [1,29,3], 8: [31,21,31], 9: [23,21,31],
  '-': [4,4,4], '°': [7,5,7],
};

// Broad, nine-row display lettering for the wooden nameplate.
const display = {
  ' ': [0,0,0], E: [511,511,411,411,411,387,387],
  K: [511,511,56,124,238,455,387], L: [511,511,384,384,384,384,384],
  U: [255,511,384,384,384,511,255], X: [387,455,238,124,238,455,387],
};

function lettering(face, text, x, y, fill, centered, scale = 1) {
  let width = 0, d = '';
  for (const letter of text) {
    for (let bits of face[letter]) {
      let row = 0;
      while (bits) {
        while (!(bits & 1)) { bits >>= 1; row++; }
        const start = row;
        while (bits & 1) { bits >>= 1; row++; }
        d += `M${width} ${start}h1v${row - start}h-1z`;
      }
      width++;
    }
    width++;
  }
  if (centered) x -= scale === 1 ? Math.floor((width - 1) / 2) : (width - 1) * scale / 2;
  const size = scale === 1 ? '' : ` scale(${scale})`;
  return `<path transform="translate(${x} ${y})${size}" fill="${fill}" d="${d}"/>`;
}

export const pixel = (text, x, y, scale, fill, centered = false) => lettering(body, text, x, y, fill, centered, scale);
export const small = (text, x, y, fill, centered = false) => lettering(compact, text, x, y, fill, centered);
export const heading = (text, x, y, fill, centered = false) => lettering(display, text, x, y, fill, centered);

export function escapeText(value) {
  return value.replace(/[&<>]/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'})[char]);
}

export function image(title, height, contents, { grid, description } = {}) {
  const width = grid ?? 960;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${height * 960 / width}" viewBox="0 0 ${width} ${height}" role="img"${grid ? ' shape-rendering="crispEdges"' : ''}>
<title>${escapeText(title)}</title>${description ? `<desc>${escapeText(description)}</desc>` : ''}
${contents}
<style>@media (prefers-reduced-motion: reduce) { * { animation: none !important } }</style>
</svg>\n`;
}
