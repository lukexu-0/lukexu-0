function tower(x, y, wall, rows) {
  const width = rows[0].length * 2 + 2;
  const lights = { g: '', m: '' };
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      if (row[i] !== '.') lights[row[i]] += `M${1 + i * 2} ${2 + j * 3}h1v1h-1z`;
    }
  });
  return `<g transform="translate(${x} ${y})">
    <rect width="${width}" height="${43 - y}" fill="${wall}"/>
    <path fill="#141735" opacity=".5" d="M${width - 2} 0h2v${43 - y}h-2z"/>
    <path fill="#a395ce" opacity=".5" d="M0 0h${width - 2}v1H0z"/>
    <path fill="#ffcf84" d="${lights.g}"/><path fill="#92e6d7" d="${lights.m}"/>
  </g>`;
}

function cloud(x, y) {
  return `<g transform="translate(${x} ${y})">
    <path fill="#c1b0eb" d="M0 4h3V3h3V1h2V0h5v1h2v2h4v1h3v1H0z"/>
    <path fill="#8276bf" d="M3 5V4h5V3h6v1h3v1z"/>
  </g>`;
}

function precipitation(weather) {
  if (weather !== 'rain' && weather !== 'snow') return '';
  const rain = weather === 'rain';
  const drop = rain ? 'v2h-1v1h-1v-2h1v-1z' : 'h1v1h-1z';
  const points = [[2, 4], [7, 14], [12, 1], [17, 9], [21, 15], [25, 4], [31, 11],
    [35, 1], [39, 7], [44, 14], [49, 3], [53, 11], [57, 6], [63, 15]];
  // Stagger successive strips by exactly one animation stride for a seamless loop.
  const dx = rain ? -6 : 0;
  const strips = [-1, 0, 1, 2].map(n => points.map(([x, y]) =>
    `M${x + n * dx} ${y + n * 18}${drop}`).join('')).join('');
  return `<style>
    @keyframes sky-fall { ${rain ? '' : '50%{transform:translate(2px,9px)}'} to{transform:translate(${dx}px,18px)} }
    .sky-drops { animation:sky-fall ${rain ? '1s' : '5s'} steps(18) infinite }
  </style><path class="sky-drops" fill="#e1f6ff" opacity="${rain ? '.38' : '.85'}" d="${strips}"/>`;
}

export function skyline(weather, daylight) {
  const cloudy = weather === 'cloud' || weather === 'rain';
  return `<style>
    @keyframes sky-glint { to{opacity:.3} }
    @keyframes sky-drift { to{transform:translateX(5px)} }
    .sky-star { animation:sky-glint 2.4s steps(5) infinite alternate }
    .sky-beacon { animation:sky-glint 1s steps(3) infinite alternate }
    .sky-cloud { animation:sky-drift 12s steps(5) infinite alternate }
  </style>
  <defs><linearGradient id="sky-dusk" x2="0" y2="1">
    ${daylight ? `<stop stop-color="${cloudy ? '#596698' : '#4178cb'}"/><stop offset=".55" stop-color="${cloudy ? '#a3bad7' : '#84d9ef'}"/><stop offset=".8" stop-color="#ffe2b0"/>`
      : '<stop stop-color="#252556"/><stop offset=".34" stop-color="#514b97"/><stop offset=".55" stop-color="#a27abe"/><stop offset=".72" stop-color="#ff9d93"/>'}
  </linearGradient></defs>
  <rect width="58" height="43" fill="url(#sky-dusk)"/>
  ${daylight
    ? `<path fill="#fff3b0" opacity="${cloudy ? '.4' : '1'}" d="M10 4h5v1h2v2h1v5h-1v2h-2v1h-5v-1H8v-2H7V7h1V5h2z"/>`
    : `<path fill="#fff0bd" d="M11 4h3v1h-2v1h-1v3h1v1h1v1h3v-1h1V9h1v2h-1v1h-1v1h-2v1h-3v-1H9v-1H8v-2H7V7h1V6h1V5h2z"/>
  <path fill="#dbdeff" d="M3 8h1v1H3zM20 5h1v1h-1zM24 17h1v1h-1zM34 4h1v1h-1zM46 8h1v1h-1zM55 3h1v1h-1z"/>
  <path class="sky-star" fill="#fff0bd" d="M22 9h1v1h1v1h-1v1h-1v-1h-1v-1h1zM38 12h1v1h1v1h-1v1h-1v-1h-1v-1h1zM5 16h1v1H5zM50 5h1v1h-1z"/>`}
  <g class="sky-cloud" opacity="${cloudy ? '.67' : '.34'}">
    ${cloud(39, 9)}${weather === 'clear' ? '' : cloud(-7, 14)}
    ${cloudy ? cloud(17, 15) + cloud(27, 3) : ''}
  </g>
  <path fill="#6a599a" d="M0 26h13v-2h4v4h3v-2h3v3h4v2h4v-4h3v-2h3v4h4v-3h10v-2h4v-4h3v23H0z"/>
  <path fill="#ffbd9c" d="M14 26h2v1h-2zM21 28h1v1h-1zM32 29h1v1h-1zM35 27h1v1h-1zM52 26h1v1h-1z"/>
  <path fill="#383869" d="M5 24v-4h2v-4h1v4h2v4zM40 20v-4h1v-3h1v-2h1V6h1v5h1v2h1v3h1v4z"/>
  <path fill="#ffd8ad" d="M42 12h3v1h-3zM41 15h5v1h-5zM42 17h1v3h-1zM44 17h1v3h-1z"/>
  ${tower(3, 23, '#39376d', ['gg.m', '.g..', 'm.mm', '..gg'])}
  ${tower(39, 20, '#333466', ['..g.', 'mm..', 'm.gg', '..g.', 'gg.m', '...m'])}
  <path class="sky-beacon" fill="#ff796c" d="M43 5h1v1h-1zM7 16h1v1h-1z"/>
  ${tower(12, 30, '#32335f', ['g..mg', '..m..', 'gg..g'])}
  ${tower(24, 33, '#353565', ['m..', '.gg', 'g.g'])}
  ${tower(32, 31, '#242952', ['mg.', '..m', 'gg.'])}
  ${tower(48, 28, '#272953', ['g.mm', 'g...', '.gg.', 'm..g'])}
  ${tower(0, 29, '#1b2047', ['.m.g', 'gg..', '..mg', 'g..g'])}
  <path fill="#171c40" d="M0 40h13v-2h4v-3h1v3h2v2h7v2h11v-4h5v-2h4v2h5v2h6v3H0z"/>
  ${precipitation(weather)}`;
}
