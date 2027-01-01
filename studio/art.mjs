// A 5×7 bitmap face. Paths keep the lettering sharp without downloading a font.
const glyphs = {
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
  9: [38,73,73,73,62], ',': [64,32], '-': [8,8,8], '°': [7,5,7],
};

export function pixel(text, x, y, scale, fill, centered = false) {
  let width = 0;
  let d = '';
  for (const letter of text) {
    for (const column of glyphs[letter]) {
      for (let row = 0; row < 7; row++) {
        if (!(column & (1 << row))) continue;
        const start = row;
        while (column & (1 << (row + 1))) row++;
        d += `M${width} ${start}h1v${row - start + 1}h-1Z`;
      }
      width++;
    }
    width++;
  }
  const left = centered ? x - (width - 1) * scale / 2 : x;
  return `<path transform="translate(${left} ${y}) scale(${scale})" fill="${fill}" d="${d}"/>`;
}

export function escapeText(value) {
  return value.replace(/[&<>]/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'})[char]);
}

export function image(title, height, contents, width = 960) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${height * 960 / width}" viewBox="0 0 ${width} ${height}" role="img">
<title>${escapeText(title)}</title>
${contents}
<style>@media (prefers-reduced-motion: reduce) { * { animation: none !important } }</style>
</svg>\n`;
}
