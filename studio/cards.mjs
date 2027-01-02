import { escapeText, image, pixel } from './art.mjs';

const mint = '#76e6aa';
const white = '#edf4ff';
const levels = ['#253147', '#194e49', '#20765b', '#38ae77', mint];
const format = n => n.toLocaleString('en-US');
const caption = text => pixel('> ' + text, 38, 32, 2.55, mint);

function panel(title, height, body, { description, joinTop, joinBottom } = {}) {
  // Extend the rounded ends beyond the viewport where adjacent SVGs meet.
  const top = joinTop ? -16 : 1;
  const bottom = joinBottom ? height + 16 : height - 1;
  return image(title, height, `<rect x="1" y="${top}" width="958" height="${bottom-top}" rx="16" fill="#141d2b" stroke="#2b374c" stroke-width="2"/>
<style>
  text {font: 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; fill: #d4ddeb}
  .title {font-size: 36px; font-weight: 750; fill: ${white}}
  .mono {font: 18px ui-monospace, Menlo, Consolas, monospace; fill: #abbaD0}
</style>
${body}`, { description });
}

export function about() {
  return panel('About Luke', 312, `<text x="38" y="56" style="font-size:30px;font-weight:600;font-size-adjust:.52;letter-spacing:-.5px;fill:${white}">Hi! I'm Luke, a junior at NYU studying computer science.</text>
<text x="38" y="112" style="font-size:30px">I'm interested in backend engineering and applied AI.
  <tspan x="38" dy="40">I enjoy building APIs, designing and implementing</tspan>
  <tspan x="38" dy="40">business logic, and working on distributed systems.</tspan>
  <tspan x="38" dy="40">I'm also passionate about building AI agents</tspan>
  <tspan x="38" dy="40">to reduce human workloads and improve productivity.</tspan>
</text>`);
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
  const items = [[format(contributions), 'Contributions'], [format(active), 'Active days'],
    [best + 'D', 'Best streak'], [current + 'D', 'Current streak']];
  return panel('GitHub activity over the last year', 111, items.map(([value, label], i) => {
    const x = 120 + i * 240;
    return `${i ? `<path stroke="#2e3b51" stroke-width="2" d="M${x-120} 25v61"/>` : ''}
${pixel(value, x, 24, 4.65, white, true)}
<text class="mono" x="${x}" y="87" text-anchor="middle">${label.toUpperCase()}</text>`;
  }).join('\n'), { description: items.map(([value, label]) => `${label}: ${value}`).join(' · ') });
}

// A small three-level stack of checkpoints, built on an isometric pixel grid.
function checkpoints() {
  return `<rect width="144" height="144" fill="#1a3052" rx="10"/>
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
  </g>`;
}

function parcel() {
  return `<rect width="144" height="144" rx="10" fill="#3c2b31"/>
  <g transform="scale(3)" shape-rendering="crispEdges">
    <path fill="#c06a3e" d="M7 12h32v19h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-4v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1H9v-1H7z"/>
    <path fill="#ef984d" d="M7 12h16v26h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1H9v-1H7z"/>
    <path fill="#ffcd77" d="M7 12h2v-1h2v-1h2V9h2V8h2V7h2V6h2V5h4v1h2v1h2v1h2v1h2v1h2v1h2v1h2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-4v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1H9v-1H7z"/>
    <path fill="#fff0ae" d="M13 9h2V8h2V7h2v1h2v1h2v1h2v1h2v1h2v1h2v1h2v1h2v1h-2v1h-2v1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2z"/>
    <path fill="#f1b968" d="M29 18h2v-1h2v-1h2v6h-2v1h-2v1h-2z"/>
    <path fill="#fff3d3" d="M10 21h2v1h2v1h2v1h2v1h2v7h-2v-1h-2v-1h-2v-1h-2v-1h-2z"/>
    <path fill="#864635" d="M11 23h1v4h-1zM13 24h2v4h-2zM16 25h1v4h-1zM18 26h1v4h-1z"/>
    <path fill="#154543" d="M30 24h8v1h2v2h2v2h1v8h-1v2h-2v2h-2v1h-8v-1h-2v-2h-2v-2h-1v-8h1v-2h2v-2h2z"/>
    <path fill="${mint}" d="M31 25h6v1h2v2h2v2h1v6h-1v2h-2v2h-2v1h-6v-1h-2v-2h-2v-2h-1v-6h1v-2h2v-2h2z"/>
    <path fill="#154543" d="M29 32h2v2h2v-2h2v-2h2v-1h2v3h-2v2h-2v2h-2v1h-2v-2h-2z"/>
  </g>`;
}

function resume() {
  return `<rect width="144" height="144" rx="10" fill="#30294d"/>
  <g transform="scale(3)" shape-rendering="crispEdges">
    <path fill="#8b80c6" d="M11 7h18v2h2v2h2v2h2v2h2v27H11z"/>
    <path fill="#ede8ff" d="M9 5h18v8h8v27H9z"/>
    <path fill="#c0b4f8" d="M27 5h2v2h2v2h2v2h2v2h-8z"/>
    <path fill="#8972d4" d="M12 9h11v11H12zM12 23h19v2H12z"/>
    <path fill="#f7f5ff" d="M16 10h3v1h1v3h-1v1h-3v-1h-1v-3h1zM15 16h5v1h2v3h-9v-3h2z"/>
    <path fill="#aaa2d5" d="M12 28h19v2H12zM12 32h16v2H12zM12 36h9v1h-9z"/>
    <style>@keyframes scan { 45%,65% {transform:translate(-3px,-3px)} }</style>
    <g style="animation:scan 5s steps(3) infinite">
      <path fill="#5e89cf" d="M33 35v-3h4v2h2v2h2v2h2v4h-4v-2h-2v-2h-2v-2h-2z"/>
      <path fill="#a3ddff" d="M36 34h2v2h2v2h2v2h-2v-2h-2v-2h-2z"/>
      <path fill="#30518a" d="M25 18h8v1h2v2h2v2h1v8h-1v2h-2v2h-2v1h-8v-1h-2v-2h-2v-2h-1v-8h1v-2h2v-2h2z"/>
      <path fill="#75e0f5" d="M26 19h6v1h2v2h2v2h1v6h-1v2h-2v2h-2v1h-6v-1h-2v-2h-2v-2h-1v-6h1v-2h2v-2h2z"/>
      <path fill="#ccf3ff" d="M26 21h6v2h2v2h1v5h-2v2h-2v1h-5v-2h-2v-2h-1v-5h2v-2h1z"/>
      <path fill="#527fc0" d="M24 25h8v2h-8zM25 29h5v2h-5z"/>
      <path fill="#fff" d="M26 21h4v1h-4zM24 22h2v2h-2z"/>
    </g>
  </g>`;
}

function projectRow({position, name, icon, lines, tech, color, arrow = '', stars = ''}) {
  const first = position === 'first';
  const top = first ? 76 : 30;
  const header = first ? caption('PROJECTS') : '<path stroke="#2b374c" stroke-width="2" d="M38 1H922"/>';
  const firstLine = 65;
  const lineHeight = 30;
  const techY = firstLine + lines.length * lineHeight + 10;
  const contentHeight = techY + 5;
  const description = lines.map((line, i) =>
    `<text x="213" y="${firstLine + i * lineHeight}">${escapeText(line)}</text>`).join('\n');
  return panel(`Featured project: ${name}`, top + contentHeight + 28, `${header}
<g transform="translate(0 ${top})">
<g transform="translate(38 ${(contentHeight - 144) / 2})">
  ${icon}
</g>
<text class="title" x="212" y="26">${escapeText(name)}</text>${arrow}
${description}
<g transform="translate(0 ${techY})">
<circle cx="221" cy="-6" r="8" fill="${color}"/><text class="mono" x="239">${escapeText(tech)}</text>${stars}
</g>
</g>`, { joinTop: !first, joinBottom: position !== 'last' });
}

export function shipment() {
  return projectRow({
    position: 'first',
    name: 'Shipment Verification App', icon: parcel(),
    tech: 'Python · FastAPI · PostgreSQL · React', color: '#ffcf65',
    lines: [
      'Recovered $10,000 in unreported losses across',
      '$600,000+ in orders. The app matches tracking numbers',
      'and item counts from Gmail to warehouse records,',
      'cutting the time to detect losses by 99%.',
    ],
  });
}

export function project({stars, languages}) {
  return projectRow({
    position: 'middle',
    name: 'durque', icon: checkpoints(),
    tech: `${languages[0]} · Spring Boot · PostgreSQL`, color: '#ef995e',
    arrow: `
<path fill="none" stroke="${mint}" stroke-width="4" d="M890 27l24-24m-22 0h22v22"/>`,
    stars: stars > 0 ? `
<text class="mono" x="883" text-anchor="end">${format(stars)}</text>
<path fill="#ffd278" d="M904 -17l3 7h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z"/>` : '',
    lines: [
      'A PostgreSQL-based distributed workflow engine designed',
      'to be embedded directly into Spring Boot applications.',
      'Supports automatic crash recovery, distributed worker',
      'coordination, and durable checkpoints, allowing',
      'interrupted workflows to resume from their last saved state.',
      'Achieved 88% higher throughput and 22% lower',
      'p99 completion latency than DBOS Direct in a',
      'custom benchmark of sequential workflows.',
    ],
  });
}

export function tailoring() {
  return projectRow({
    position: 'last',
    name: 'Resume Tailoring System', icon: resume(),
    tech: 'TypeScript · React · SQLite · RAG · Playwright', color: '#5099e1',
    lines: [
      'Built an AI assistant that matches job requirements',
      'to my past work. It retrieves relevant projects and',
      'achievements, drafts tailored résumé bullets and',
      'uses Playwright to fill in application forms.',
    ],
  });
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
