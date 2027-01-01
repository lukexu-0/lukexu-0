// Column bitmaps, low bit at the top. Each bit is one studio pixel in every face.
const body = {
  ' ': [0,0], '>': [65,34,20,8],
  A: [126,9,9,9,126], B: [127,73,73,73,54], C: [62,65,65,65,34],
  D: [127,65,65,65,62], E: [127,73,73,73,65], F: [127,9,9,9,1],
  G: [62,65,65,81,114], H: [127,8,8,8,127], I: [65,127,65],
  J: [32,64,65,63,1], K: [127,8,20,34,65], L: [127,64,64,64,64],
  M: [127,2,12,2,127], N: [127,4,8,16,127], O: [62,65,65,65,62],
  P: [127,9,9,9,6], Q: [62,65,81,33,94], R: [127,9,25,41,70],
  S: [38,73,73,73,50], T: [1,1,127,1,1], U: [63,64,64,64,63],
  V: [31,32,64,32,31], W: [63,64,56,64,63], X: [99,20,8,20,99],
  Y: [7,8,112,8,7], Z: [97,81,73,69,67],
  a: [32,84,84,120], b: [127,68,68,56], c: [56,68,68,40], d: [56,68,68,127],
  e: [56,84,84,88], f: [8,126,9,1], g: [24,164,164,124], h: [127,4,4,120],
  i: [125], j: [128,125], k: [127,16,40,68], l: [63,64], m: [124,4,120,4,120],
  n: [124,4,4,120], o: [56,68,68,56], p: [252,36,36,24], q: [24,36,36,252],
  r: [124,8,4], s: [72,84,84,36], t: [4,63,68], u: [60,64,64,124],
  v: [28,32,64,32,28], w: [60,64,48,64,60], x: [68,40,16,40,68],
  y: [28,160,160,124], z: [68,100,84,76,68],
  0: [62,81,73,69,62], 1: [66,127,64], 2: [98,81,73,73,70],
  3: [34,65,73,73,54], 4: [24,20,18,127,16], 5: [39,69,69,69,57],
  6: [62,73,73,73,50], 7: [1,113,9,5,3], 8: [54,73,73,73,54],
  9: [38,73,73,73,62], ',': [128,96], '.': [64], '-': [8,8,8], '°': [7,5,7],
  '’': [4,3], '@': [62,65,93,85,93,81,14], '?': [2,1,81,9,6],
};

// The narrower five-row face keeps labels and terminal lines on the same grid.
const compact = {
  ' ': [0,0], A: [30,5,30], B: [31,21,10], C: [14,17,17], D: [31,17,14],
  E: [31,21,17], F: [31,5,1], G: [14,17,21,29], H: [31,4,31], I: [17,31,17],
  J: [8,16,15], K: [31,4,27], L: [31,16,16], M: [31,2,4,2,31], N: [31,2,4,31],
  O: [14,17,14], P: [31,5,2], Q: [14,17,25,30], R: [31,5,26], S: [18,21,9],
  T: [1,31,1], U: [15,16,15], V: [7,8,16,8,7], W: [15,16,12,16,15],
  X: [27,4,27], Y: [3,28,3], Z: [25,21,19],
  0: [31,17,31], 1: [18,31,16], 2: [29,21,23], 3: [17,21,31], 4: [7,4,31],
  5: [23,21,29], 6: [31,21,29], 7: [1,29,3], 8: [31,21,31], 9: [23,21,31],
  '>': [17,10,4], '<': [4,10,17], '?': [1,21,2], '!': [23], '·': [4],
  ':': [10], ',': [32,16], '.': [16], '…': [16,0,16,0,16], '°': [7,5,7],
  '-': [4,4,4], '+': [4,14,4], '=': [10,10,10], '_': [16,16,16], '/': [24,4,3],
  '(': [14,17], ')': [17,14], '[': [31,17], ']': [17,31], '#': [10,31,10,31,10],
  "'": [3], '’': [3], '"': [3,0,3], '`': [1,2], '*': [10,4,10], '|': [31],
  '&': [10,21,18,8,20], '%': [17,8,4,2,17], '~': [4,2,4,2], '@': [14,17,21,23,6],
};

// Broad, nine-row display lettering for the wooden nameplate and card headings.
const display = {
  ' ': [0,0,0], D: [511,511,387,387,387,254,124], E: [511,511,411,411,411,387,387],
  K: [511,511,56,124,238,455,387], L: [511,511,384,384,384,384,384],
  Q: [254,511,387,419,451,511,446], R: [511,511,51,115,243,479,398],
  U: [255,511,384,384,384,511,255], X: [387,455,238,124,238,455,387],
};

function lettering(face, text, x, y, fill, centered) {
  let width = 0, d = '';
  for (const letter of text) {
    for (let bits of face[letter] ?? face['?']) {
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
  if (centered) x -= Math.floor((width - 1) / 2);
  return `<path transform="translate(${x} ${y})" fill="${fill}" d="${d}"/>`;
}

export const pixel = (text, x, y, fill, centered = false) => lettering(body, text, x, y, fill, centered);
export const small = (text, x, y, fill, centered = false) => lettering(compact, text.toUpperCase(), x, y, fill, centered);
export const heading = (text, x, y, fill, centered = false) => lettering(display, text, x, y, fill, centered);

export function smallWidth(text) {
  let width = -1;
  for (const letter of text.toUpperCase()) width += (compact[letter] ?? compact['?']).length + 1;
  return width;
}

export function escapeText(value) {
  return value.replace(/[&<>]/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'})[char]);
}

export function image(title, height, contents, description = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${height * 4}" viewBox="0 0 240 ${height}" role="img" shape-rendering="crispEdges">
<title>${escapeText(title)}</title>${description ? `<desc>${escapeText(description)}</desc>` : ''}
${contents}
<style>@media (prefers-reduced-motion: reduce) { * { animation: none !important } }</style>
</svg>\n`;
}
