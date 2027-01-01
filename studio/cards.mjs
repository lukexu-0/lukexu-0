import { escapeText, image, pixel } from './art.mjs';

const mint = '#76e6aa';
const white = '#edf4ff';
const levels = ['#253147', '#194e49', '#20765b', '#38ae77', mint];
const format = n => n.toLocaleString('en-US');
const caption = text => pixel('> ' + text, 38, 32, 2.55, mint);

function panel(title, height, body) {
  return image(title, height, `<rect x="1" y="1" width="958" height="${height-2}" rx="16" fill="#141d2b" stroke="#2b374c" stroke-width="2"/>
<style>
  text {font: 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; fill: #d4ddeb}
  .title {font-size: 36px; font-weight: 750; fill: ${white}}
  .mono {font: 18px ui-monospace, Menlo, Consolas, monospace; fill: #abbaD0}
</style>
${body}`);
}

export function about({followers, repos}) {
  return panel('About Luke Xu · @lukexu-0', 234, `${caption('ABOUT')}
<text class="title" x="37" y="100">Luke Xu</text>
<text class="mono" x="205" y="98">@lukexu-0</text>
<text x="38" y="139">I build backend systems in Java. Right now I’m working on</text>
<text x="38" y="168">how to resume a workflow after a crash.</text>
<text class="mono" x="38" y="205">Since 2024 · ${format(followers)} follower${followers === 1 ? '' : 's'} · ${format(repos)} public repo${repos === 1 ? '' : 's'}</text>
<g transform="translate(774 45)">
  <path fill="#0a101c" d="M6 6h144v144H6z"/><path fill="#c5d3e9" d="M0 0h144v144H0z"/>
  <path fill="#1b2537" d="M4 4h136v136H4z"/><path fill="#efefef" d="M10 10h124v124H10z"/>
  <path fill="#70d481" d="M42 22h20v40H22V42h20zM82 22h20v20h20v20H82zM62 62h20v20H62zM22 82h100v40H82v-20H62v20H22z"/>
</g>`);
}

function streaks(days) {
  let active = 0, current = 0, best = 0;
  for (const {level} of days) {
    current = level ? current + 1 : 0;
    if (level) active++;
    best = Math.max(best, current);
  }
  return { active, current, best };
}

export function stats({contributions, days}) {
  const { active, best, current } = streaks(days);
  const items = [[format(contributions), 'CONTRIBUTIONS'], [format(active), 'ACTIVE DAYS'],
    [best + 'D', 'BEST STREAK'], [current + 'D', 'CURRENT STREAK']];
  return panel('GitHub activity over the last year', 111, items.map(([value, label], i) => {
    const x = 120 + i * 240;
    return `${i ? `<path stroke="#2e3b51" stroke-width="2" d="M${x-120} 25v61"/>` : ''}
${pixel(value, x, 24, 4.65, white, true)}
<text class="mono" x="${x}" y="87" text-anchor="middle">${label}</text>`;
  }).join('\n'));
}

// A small three-level stack of checkpoints, built on an isometric pixel grid.
function checkpoints() {
  return `<g transform="translate(38 76)">
  <rect width="144" height="144" fill="#1a3052" rx="10"/>
  <defs><g id="slab" transform="scale(3)" shape-rendering="crispEdges">
    <path fill="#2465ad" d="M8 8h32v5h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-4v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1H8z"/>
    <path fill="#418edb" d="M8 8h16v12h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1H8z"/>
    <path fill="currentColor" d="M8 8h2V7h2V6h2V5h2V4h2V3h2V2h2V1h4v1h2v1h2v1h2v1h2v1h2v1h2v1h2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-4v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1H8z"/>
    <path fill="#bdf6ff" d="M11 11h2v1h-2zM15 13h2v1h-2z"/>
  </g></defs>
  <use href="#slab" y="66" color="#519fe2"/><use href="#slab" y="42" color="#72c8ff"/>
  <style>@keyframes lift { 50% {transform: translateY(-6px)} }</style>
  <g style="animation:lift 4.5s steps(4) infinite"><use href="#slab" y="16" color="#86eff2"/>
    <path fill="#156787" d="M51 40h9v6h6v6h9v-6h6v-6h6v-6h-9v6h-6v6h-6v-6h-6v-6h-9z"/>
  </g>
</g>`;
}

export function project({stars, languages}) {
  return panel('Featured project: durque', 255, `${caption('PROJECT')}
${checkpoints()}
<text class="title" x="212" y="102">durque</text>
<path fill="none" stroke="${mint}" stroke-width="4" d="M890 54l24-24m-22 0h22v22"/>
<text x="213" y="141">Durable workflows for Spring Boot, backed by PostgreSQL.</text>
<text x="213" y="171">Run jobs in your app without a separate coordinator.</text>
<circle cx="221" cy="210" r="8" fill="#ef995e"/><text class="mono" x="239" y="216">${escapeText(languages[0])}</text>
<path fill="#ffd278" d="M345 199l3 7h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z"/>
<text class="mono" x="366" y="216">${format(stars)}</text>`);
}

export function activity({days}) {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const paths = levels.map(() => '');
  const offset = new Date(days[0].date).getUTCDay();
  let labels = '';
  for (const [i, {date, level}] of days.entries()) {
    const row = (offset+i) % 7;
    const x = 77 + Math.floor((offset+i) / 7) * 16;
    const y = 109 + row * 16;
    paths[level] += `M${x} ${y}h13v13h-13z`;
    if (!row && Number(date.slice(-2)) <= 7 && x < 900) {
      labels += `<text x="${x}" y="94" class="mono">${months[Number(date.slice(5, 7))-1]}</text>`;
    }
  }
  return panel('GitHub contribution calendar for the last year', 253, `${caption('ACTIVITY')}
<text class="mono" x="38" y="138">M</text><text class="mono" x="38" y="170">W</text><text class="mono" x="38" y="202">F</text>
${labels}
<text class="mono" x="731" y="49">Less</text><text class="mono" x="879" y="49">More</text>
${levels.map((fill, i) => `<path fill="${fill}" d="M${787+17*i} 36h13v13h-13z${paths[i]}"/>`).join('\n')}`);
}
