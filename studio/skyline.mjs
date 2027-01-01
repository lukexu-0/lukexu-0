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

const skies = {
  clear: {
    day: ['#4178cb','#4a87d1','#5396d7','#5ca6de','#69b9e4','#77c9e9','#84d9ef','#b6dfd9','#ffe2b0'],
    night: ['#252556','#313169','#3f3c81','#514b97','#6c59a4','#8469b3','#a27abe','#cb89aa','#ff9d93'],
  },
  cloud: {
    day: ['#596698','#6477a4','#6e83af','#798fb9','#879ec4','#95abcf','#a3bad7','#d8cfc2','#ffe2b0'],
    night: ['#232743','#2c3050','#363a60','#434669','#55527b','#655d89','#776c97','#9881a4','#b992a1'],
  },
  rain: {
    day: ['#45537d','#51628c','#5a7198','#647fa5','#728db0','#809dba','#91afc6','#acbfcd','#c7ccd3'],
    night: ['#181f3b','#202947','#273353','#2d3e60','#35496e','#415478','#53658a','#667796','#8a88a4'],
  },
  snow: {
    day: ['#487596','#5183a3','#5a92ad','#67a2ba','#77b1c6','#88becf','#9bcdd9','#b6dae1','#d3e8e8'],
    night: ['#192d49','#1d3957','#234762','#2a526e','#365f7b','#456e89','#577f99','#7195ad','#90afc1'],
  },
};

function clouds(clear, daylight) {
  const light = daylight ? '#fff1d9' : '#f3c5d6';
  const shade = daylight ? '#a1b3d3' : '#555683';
  const wisps = clear ? [[1, 15], [44, 7]] : [[1, 13], [22, 2], [50, 8]];
  const banks = clear ? [[23, 12]] : [[2, 4], [36, 12]];
  // Each strip fits in 72 pixels. Its left-hand copy replaces it exactly at wrap.
  return `<style>
    @keyframes sky-drift { to{transform:translateX(72px)} }
    .sky-far { animation:sky-drift 36s steps(72) infinite }
    .sky-near { animation:sky-drift 24s steps(72) infinite }
  </style>
  <g fill="${daylight ? '#dce1f0' : '#9892c7'}">
    <g class="sky-far" opacity="${clear ? '.28' : '.52'}">
      <g id="wisps">${wisps.map(([x,y]) => `<g transform="translate(${x} ${y})">
        <path d="M0 3h3V2h2V1h3V0h4v1h2v1h3v1h3v1H0z"/>
        <path fill="${light}" d="M5 1h3V0h4v1H9v1H5z"/>
      </g>`).join('')}</g>
      <use href="#wisps" x="-72"/>
    </g>
    <g class="sky-near" opacity="${clear ? '.38' : '.78'}">
      <g id="banks">${banks.map(([x,y]) => `<g transform="translate(${x} ${y})">
        <path d="M0 5h2V4h3V2h2V1h2V0h5v1h2v2h2V2h4v1h2v1h2v1h3v1H0z"/>
        <path fill="${light}" d="M5 2h2V1h2V0h5v1h-4v1H8v1H5zM18 2h4v1h-4z"/>
        <path fill="${shade}" d="M4 5h5V4h5v1h7V4h3v1h3v1H4z"/>
      </g>`).join('')}</g>
      <use href="#banks" x="-72"/>
    </g>
  </g>`;
}

function rain() {
  const points = [[2, 4], [7, 14], [12, 1], [17, 9], [21, 15], [25, 4], [31, 11],
    [35, 1], [39, 7], [44, 14], [49, 3], [53, 11], [57, 6], [63, 15]];
  // Stagger successive strips by exactly one animation stride for a seamless loop.
  const strips = [-1, 0, 1, 2].map(n => points.map(([x, y]) =>
    `M${x - n * 6} ${y + n * 18}v2h-1v1h-1v-2h1v-1z`).join('')).join('');
  return `<style>
    @keyframes rain-fall { to{transform:translate(-6px,18px)} }
    .sky-drops { animation:rain-fall 1s steps(6) infinite }
  </style><path class="sky-drops" fill="#e1f6ff" opacity=".38" d="${strips}"/>`;
}

function snow() {
  const dust = [[1,3],[5,16],[13,1],[15,12],[20,6],[26,19],[31,9],[41,3],[48,13],[55,6],
    [2,29],[10,36],[18,24],[23,32],[30,39],[36,26],[41,17],[46,35],[53,30],[54,21]];
  return `<style>
    @keyframes snow-fall { to{transform:translateY(44px)} }
    @keyframes snow-sway { to{transform:translateX(3px)} }
    .snow-dust { animation:snow-fall 18s steps(44) infinite }
    .snow-flakes { animation:snow-fall 10s steps(44) infinite }
    .snow-sway { animation:snow-sway 2.7s steps(3) infinite alternate }
  </style>
  <g class="snow-dust" fill="#e4faff" opacity=".72">
    <path id="dust" d="${dust.map(([x,y]) => `M${x} ${y}h1v1h-1z`).join('')}"/>
    <use href="#dust" y="-44"/>
  </g>
  <g class="snow-sway" fill="#f6ffff">
    <g class="snow-flakes">
      <g id="flakes">
        <path id="flake" d="M8 6h1v1h1v1H9v1H8V8H7V7h1z"/>
        <path id="crystal" fill="#c3efff" d="M6 5h1v1H6zM10 5h1v1h-1zM6 9h1v1H6zM10 9h1v1h-1z"/>
        <use href="#flake" x="39" y="18"/><use href="#crystal" x="39" y="18"/>
        <use href="#flake" x="13" y="8"/><use href="#flake" x="26" y="-4"/>
        <use href="#flake" x="7" y="23"/><use href="#flake" x="26" y="27"/>
      </g>
      <use href="#flakes" y="-44"/>
    </g>
  </g>`;
}

export function skyline(weather, daylight) {
  const clear = weather === 'clear';
  const sky = skies[weather][daylight ? 'day' : 'night'];
  return `<style>
    @keyframes sky-glint { to{opacity:.3} }
    .sky-star { animation:sky-glint 2.4s steps(5) infinite alternate }
    .sky-beacon { animation:sky-glint 1s steps(3) infinite alternate }
  </style>
  <path fill="${sky.at(-1)}" d="M0 0h58v43H0z"/>
  ${sky.slice(0,-1).map((fill,i) => `<path fill="${fill}" d="M0 ${i*4}h58v4H0z"/>`).join('\n')}
  ${clouds(clear, daylight)}
  ${!clear ? '' : daylight
    ? `<path fill="#fff3b0" d="M10 4h5v1h2v2h1v5h-1v2h-2v1h-5v-1H8v-2H7V7h1V5h2z"/>`
    : `<path fill="#fff0bd" d="M11 4h3v1h-2v1h-1v3h1v1h1v1h3v-1h1V9h1v2h-1v1h-1v1h-2v1h-3v-1H9v-1H8v-2H7V7h1V6h1V5h2z"/>
  <path fill="#dbdeff" d="M3 8h1v1H3zM20 5h1v1h-1zM24 17h1v1h-1zM34 4h1v1h-1zM46 8h1v1h-1zM55 3h1v1h-1z"/>
  <path class="sky-star" fill="#fff0bd" d="M22 9h1v1h1v1h-1v1h-1v-1h-1v-1h1zM38 12h1v1h1v1h-1v1h-1v-1h-1v-1h1zM5 16h1v1H5zM50 5h1v1h-1z"/>`}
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
  ${weather === 'rain' ? rain() : weather === 'snow' ? snow() : ''}`;
}
