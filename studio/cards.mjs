import { heading, image, pixel, small, smallWidth } from './art.mjs';

const mint = '#76e6aa';
const white = '#edf4ff';
const ink = '#d4ddeb';
const muted = '#afc1dc';
const levels = ['#253147', '#194e49', '#20765b', '#38ae77', mint];
const format = n => n.toLocaleString('en-US');
const caption = text => small('> ' + text, 9, 7, mint);

function panel(title, height, body, description) {
  return image(title, height, `<path fill="#31405a" d="M3 0h234v1h2v2h1v${height-6}h-1v2h-2v1H3v-1H1v-2H0V3h1V1h2z"/>
<path fill="#141d2b" d="M3 1h234v1h1v1h1v${height-6}h-1v1h-1v1H3v-1H2v-1H1V3h1V2h1z"/>
${body}`, description);
}

export function about({followers, repos}) {
  const bio = ['I build backend systems in Java.', 'Right now I’m working on how to', 'resume a workflow after a crash.'];
  const counts = `${format(followers)} follower${followers === 1 ? '' : 's'} · ${format(repos)} public repo${repos === 1 ? '' : 's'}`;
  const account = `Since 2024 · ${counts}`;
  const split = smallWidth(account) > 220;
  return panel('About Luke Xu · @lukexu-0', split ? 81 : 73, `${caption('ABOUT')}
${heading('LUKE XU',9,17,white)}
${pixel('@lukexu-0',68,19,muted)}
${bio.map((line, i) => pixel(line,9,31+i*10,ink)).join('\n')}
${(split ? ['Since 2024', counts] : [account]).map((line,i) => small(line,9,62+i*8,muted)).join('\n')}
<g transform="translate(192 18)">
  <path fill="#0a101c" d="M2 2h37v37H2z"/><path fill="#c5d3e9" d="M0 0h37v37H0z"/>
  <path fill="#1b2537" d="M1 1h35v35H1z"/><path fill="#efefef" d="M3 3h31v31H3z"/>
  <path fill="#70d481" d="M11 6h5v10H6v-5h5zM21 6h5v5h5v5H21zM16 16h5v5h-5zM6 21h25v10H21v-5h-5v5H6z"/>
</g>`, `${bio.join(' ')} ${account}`);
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
  const items = [[31, format(contributions), 'Contributions'], [88, format(active), 'Active days'],
    [143, best + 'D', 'Best streak'], [205, current + 'D', 'Current streak']];
  return panel('GitHub activity over the last year', 29, `<path fill="#31405a" d="M61 6h1v17h-1zM116 6h1v17h-1zM171 6h1v17h-1z"/>
${items.map(([x, value, label]) => `${pixel(value,x,6,white,true)}\n${small(label,x,18,muted,true)}`).join('\n')}`,
    items.map(([, value, label]) => `${label}: ${value}`).join(' · '));
}

// The slab faces share the same 2:1 staircase as the checkpoint tick.
function checkpoints() {
  return `<g transform="translate(9 21)">
  <path fill="#1a3052" d="M2 0h38v1h1v1h1v38h-1v1h-1v1H2v-1H1v-1H0V2h1V1h1z"/>
  <defs><g id="slab" transform="translate(-3 0)">
    <path fill="#2465ad" d="M8 8h32v5h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-4v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1H8z"/>
    <path fill="#418edb" d="M8 8h16v12h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1H8z"/>
    <path fill="currentColor" d="M8 8h2V7h2V6h2V5h2V4h2V3h2V2h2V1h4v1h2v1h2v1h2v1h2v1h2v1h2v1h2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-4v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1H8z"/>
    <path fill="#bdf6ff" d="M11 11h2v1h-2zM15 13h2v1h-2zM22 15h4v1h-4z"/>
  </g></defs>
  <use href="#slab" y="19" color="#519fe2"/><use href="#slab" y="11" color="#72c8ff"/>
  <style>@keyframes lift { 50% {transform:translateY(-2px)} }</style>
  <g style="animation:lift 4.5s steps(2) infinite"><use href="#slab" y="3" color="#86eff2"/>
    <path fill="#156787" d="M14 10h3v1h2v1h2v-1h2v-1h2V9h3v2h-2v1h-2v1h-2v1h-4v-1h-2v-1h-2z"/>
  </g>
</g>`;
}

export function project({stars, languages}) {
  const lines = ['Durable workflows for Spring Boot,', 'backed by PostgreSQL. Run jobs in', 'your app without a separate coordinator.'];
  const language = languages[0];
  const starX = 76 + smallWidth(language);
  return panel('Featured project: durque', 74, `${caption('PROJECT')}
${checkpoints()}
${heading('DURQUE',56,17,white)}
<path fill="${mint}" d="M222 7h9v9h-2v-6h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-2v-2h1v-1h1v-1h1v-1h1v-1h1V9h-4z"/>
${lines.map((line, i) => pixel(line,56,31+i*10,ink)).join('\n')}
<path fill="#ef995e" d="M57 63h3v1h1v3h-1v1h-3v-1h-1v-3h1z"/>
${small(language,64,63,muted)}
<path transform="translate(${starX} 62)" fill="#ffd278" d="M3 0h1v2h3v1H6v1H5v1h1v2H5V6H4V5H3v1H2v1H1V5h1V4H1V3H0V2h3z"/>
${small(format(stars),starX+10,63,muted)}`, `${lines.join(' ')} ${language} · ${format(stars)} stars`);
}

export function activity({days}) {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const paths = levels.map(() => '');
  const offset = new Date(days[0].date).getUTCDay();
  let labels = '';
  for (const [i, {date, level}] of days.entries()) {
    const row = (offset+i) % 7;
    const x = 17 + Math.floor((offset+i) / 7) * 4;
    const y = 28 + row * 4;
    paths[level] += `M${x} ${y}h3v3h-3z`;
    if (!row && Number(date.slice(-2)) <= 7 && x <= 220) {
      labels += small(months[Number(date.slice(5, 7))-1],x,19,muted);
    }
  }
  return panel('GitHub contribution calendar for the last year', 63, `${caption('ACTIVITY')}
${small('M',8,31,muted)}${small('W',8,39,muted)}${small('F',8,47,muted)}
${labels}
${small('Less',171,7,muted)}${small('More',214,7,muted)}
${levels.map((fill, i) => `<path fill="${fill}" d="M${190+4*i} 8h3v3h-3z${paths[i]}"/>`).join('\n')}`);
}
