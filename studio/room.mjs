import { escapeText, heading, image, pixel, small, smallWidth } from './art.mjs';
import { skyline } from './skyline.mjs';

// Walk the integer grid between two corners of a filled shape.
function stairs(dx, dy) {
  const steps = Math.min(Math.abs(dx), Math.abs(dy));
  let d = '', x = 0, y = 0;
  for (let i = 1; i <= steps; i++) {
    const u = Math.round(i * dx / steps), v = Math.round(i * dy / steps);
    d += `h${u-x}v${v-y}`;
    x = u;
    y = v;
  }
  return d;
}

// Overlapping bands of flat color keep the light soft without subpixel shading.
function glow(x, y, rx, ry, color, opacity) {
  const bands = Math.min(6, rx);
  let light = '';
  for (let i = 1; i <= bands; i++) {
    const w = Math.round(rx * i / bands), h = Math.round(ry * i / bands);
    let outline = '', start = 0, r = w;
    for (let row = 1; row <= h; row++) {
      const next = row === h ? 0 : Math.round(w * Math.sqrt(1 - ((row + .5) / h) ** 2));
      if (next === r) continue;
      outline += `M${-r} ${start}h${r*2}V${row}H${-r}zM${-r} ${-start}h${r*2}V${-row}H${-r}z`;
      start = row;
      r = next;
    }
    light += `<path d="${outline}"/>`;
  }
  return `<g transform="translate(${x} ${y})" fill="${color}" fill-opacity="${opacity}">${light}</g>`;
}

function architecture(weather, daylight, temperature) {
  return `<defs>
  <clipPath id="room"><path d="M3 0h234v1h2v2h1v110h-1v2h-2v1H3v-1H1v-2H0V3h1V1h2z"/></clipPath>
  <clipPath id="window"><path d="M11 14h58v43H11z"/></clipPath>
  <pattern id="paper" width="12" height="93" patternUnits="userSpaceOnUse"><path d="M0 0h6v93H0z" fill="#080b22" opacity=".105"/><path d="M6 0h1v93H6z" fill="#bdb7fe" opacity=".024"/></pattern>
  <pattern id="planks" width="68" height="12" patternUnits="userSpaceOnUse">
    <path fill="#5f3a3d" d="M0 0h68v6H0z"/><path fill="#684141" d="M0 6h68v6H0z"/>
    <path fill="#452c37" d="M0 5h68v1H0zM0 11h68v1H0zM48 0h1v5h-1zM13 6h1v5h-1z"/>
    <path fill="#895044" d="M1 0h46v1H1zM50 0h18v1H50zM15 6h52v1H15zM0 6h12v1H0z"/>
    <path fill="#52323a" d="M3 3h9v1H3zM24 2h16v1H24zM50 8h7v1h-7zM17 9h7v1h-7zM60 2h6v1h-6z"/>
  </pattern>
</defs>
<path fill="#292b46" d="M0 0h240v97H0z"/>
${['#171a32','#1b1e37','#20223d','#242642','#292b48','#2d2f4d','#303251','#2f3150','#2d2f4d','#2b2d49'].map((fill,i) => `<path fill="${fill}" d="M0 ${9*i}h240v9H0z"/>`).join('\n')}
<path fill="url(#paper)" d="M0 0h240v94H0z"/>
<path fill="#101428" d="M0 92h240v6H0z"/><path fill="#99594a" d="M0 92h240v1H0z"/><path fill="#533342" d="M0 93h240v3H0z"/>
<path fill="url(#planks)" d="M0 97h240v19H0z"/>
<path fill="#19142d" opacity=".51" d="M0 97h240v2H0zM63 99h114v2H63z"/>
<path fill="#30223c" d="M64 97h110${stairs(18,14)}H47${stairs(17,-14)}z"/>
<path fill="#665386" d="M64 97h110${stairs(15,12)}H50${stairs(14,-12)}z"/>
<path fill="#372e54" d="M66 98h106${stairs(11,10)}H55${stairs(11,-10)}z"/>
<path fill="#a17078" d="M56 109${'h2v1h-2z m4 0'.repeat(32)}h2v1h-2z"/>
${glow(40,35,57,57,'#8a99ff',.07)}
<path fill="#13152c" d="M6 10h68v53H6z"/><path fill="#4a4874" d="M7 10h66v51H7z"/>
<path fill="#716491" d="M7 10h66v1H7zM7 11h1v48H7z"/><path fill="#202039" d="M9 12h62v47H9z"/>
<g clip-path="url(#window)"><g transform="translate(11 14)">${skyline(weather, daylight)}</g></g>
<path fill="#21213c" d="M39 14h2v43h-2zM11 35h58v2H11z"/>
<path fill="#7679b4" d="M11 34h28v1H11zM41 34h28v1H41zM38 14h1v20h-1zM38 37h1v20h-1zM10 57h60v1H10z"/>
<path fill="#a6baff" opacity=".16" d="M12 15h10${stairs(-10,15)}zM42 15h7${stairs(-7,11)}zM44 56${stairs(14,-18)}h3${stairs(-14,18)}zM64 15h4${stairs(-15,19)}h-4${stairs(15,-19)}z"/>
<path fill="#10152c" d="M4 60h72v4H4z"/><path fill="#7e5971" d="M4 59h72v3H4z"/>
<path fill="#b6a2d8" d="M4 59h72v1H4z"/><path fill="#211831" opacity=".68" d="M8 64h64${stairs(-5,3)}H13${stairs(-5,-3)}z"/>
<path fill="#47476d" d="M29 50h39v9H29z"/><path fill="#10192b" d="M30 51h37v8H30z"/>
${small(`NYC ${temperature}°F`,48,52,'#97ffd5',true)}
<path fill="#9299f8" opacity=".075" d="M10 64h52${stairs(-36,34)}H0V79${stairs(10,-15)}zM0 99h26${stairs(-22,16)}H0z"/>`;
}

function sign() {
  return `${glow(120,16,55,25,'#ffbf6a',.026)}
<path fill="#0f1326" d="M82 8h76v18H82z"/><path fill="#784744" d="M82 7h76v17H82z"/>
<path fill="#d48a5e" d="M82 7h76v1H82zM82 8h1v15h-1z"/>
<path fill="#342339" d="M84 9h72v13H84z"/><path fill="#211b30" d="M85 10h70v11H85z"/>
<path fill="#ffdd87" d="M86 15h1v1h-1zM153 15h1v1h-1z"/>
${heading('LUKE XU',120,12,'#b66a46',true)}
${heading('LUKE XU',120,11,'#fff0b4',true)}`;
}

function prefix(text, limit) {
  let width = -1, end = 0;
  for (const letter of text) {
    width += smallWidth(letter) + 1;
    if (width > limit) break;
    end += letter.length;
  }
  return text.slice(0,end);
}

// Drop conventional-commit scopes on the monitor, but keep the full log in desc.
function excerpt(subject) {
  const message = subject.replace(/^([\w-]+)\([^)]+\)(!?):/, '$1$2:').toUpperCase();
  let first = prefix(message,46);
  if (first === message) return [first, ''];
  const space = message.lastIndexOf(' ',first.length);
  if (space > 0) first = first.slice(0,space);
  const rest = message.slice(first.length).trimStart();
  const second = prefix(rest,64);
  return [first, second === rest ? second : prefix(second,58).trimEnd() + '…'];
}

function terminal(commits) {
  const rows = commits.map(({sha, subject}, i) => {
    const [first, second] = excerpt(subject);
    const y = 39 + i * 12;
    return small(sha.slice(0,4),88,y,'#ffbe70') + small(first,106,y,'#84ebc5') +
      small(second,88,y+6,'#84ebc5');
  }).join('\n');
  const pause = commits.map((_, i) => `${100*i/commits.length}%,${100*(i+.75)/commits.length}% {transform:translateY(-${12*i}px)}`).join('\n');
  return `${glow(120,47,54,38,'#49ffd0',.04)}
<path fill="#111328" d="M83 29h74v38H83zM116 66h8v5h-8zM110 71h20v1h-20z"/>
<path fill="#525875" d="M84 28h72v37H84zM116 68h2v3h-2zM111 70h18v1h-18z"/>
<path fill="#9394ac" d="M84 28h72v1H84zM84 29h1v35h-1z"/>
<path fill="#242a42" d="M85 29h70v36H85z"/><path fill="#0b172a" d="M87 31h66v31H87z"/>
<path fill="#1d3547" d="M87 31h66v7H87z"/><path fill="#ff7772" d="M89 33h2v2h-2z"/>
<path fill="#ffd680" d="M92 33h2v2h-2z"/><path fill="#83efad" d="M95 33h2v2h-2z"/>
${small('DURQUE LOG',126,32,'#caf2f1',true)}
<clipPath id="console"><path d="M87 38h66v24H87z"/></clipPath>
<defs><g id="history">${rows}</g></defs>
<style>@keyframes log { ${pause} to {transform:translateY(-${12*commits.length}px)} }</style>
<g clip-path="url(#console)"><g style="animation:log ${4*commits.length}s steps(12) infinite"><use href="#history"/><use href="#history" y="${12*commits.length}"/></g></g>
<path class="led" fill="#8affcd" d="M150 63h2v1h-2z"/>`;
}

function desk() {
  return `<path fill="#201a31" d="M71 77h100v3H71zM75 80h6v19h-6zM161 80h6v19h-6z"/>
<path fill="#77403c" d="M75 78h4v19h-4zM161 78h4v19h-4zM80 82h81v4H80z"/>
<path fill="#ae5f43" d="M75 80h1v17h-1zM161 80h1v17h-1z"/>
<path fill="#ad604a" d="M69 72h104v5H69z"/><path fill="#593344" d="M69 76h104v2H69z"/>
<path fill="#f1a961" d="M69 72h104v1H69z"/><path fill="#d57948" d="M69 73h104v1H69z"/>
<path fill="#854038" d="M72 75h13v1H72zM98 74h6v1h-6zM140 75h20v1h-20z"/>
<path fill="#18172b" d="M140 80h17v18h-17z"/><path fill="#2b304b" d="M141 80h12v17h-12z"/>
<path fill="#121729" d="M143 83h8v2h-8zM143 87h8v6h-8z"/>
<path fill="#485372" d="M143 88h8v1h-8zM143 90h8v1h-8zM143 92h8v1h-8z"/>
<path fill="#65eacc" class="led" d="M149 95h2v1h-2z"/>
<path fill="#101325" d="M88 78h1v7h1v3h1v2h3v-1h1v-2h1v-2h2v-2h1v-2h2v-2h1v-1h1v2h-1v2h-2v2h-1v2h-2v2h-1v2h-1v1h-5v-2h-1v-3h-1zM95 78h1v6h1v3h2v2h4v-1h1v-2h1v-3h1v-3h1v-2h1v3h-1v3h-1v3h-1v2h-1v1h-6v-2h-2v-3h-1z"/>
<path fill="#10152b" d="M95 70h28v2H95zM132 70h6v2h-6z"/>
<path fill="#8297b8" d="M96 70h25v1H96zM133 70h4v1h-4z"/>
<path fill="#7fffe2" d="M96 71${'h2v1h-2z m3 0'.repeat(8)}h1v1h-1z"/>
<path fill="#d3914f" d="M72 70h9v2h-9zM75 46h2v24h-2zM73 41h7v2h-7z"/>
<path fill="#ffe098" d="M73 43h7v2h1v2h1v2h1v2H70v-2h1v-2h1v-2h1z"/>
<path fill="#fff8c4" d="M70 50h13v2H70z"/>
<path fill="#b06c47" d="M70 52h13v1H70zM75 53h2v2h-2z"/>
<g class="light">${glow(76,51,24,28,'#ffbf6a',.058)}
<path fill="#ffbc61" opacity=".135" d="M70 53h13${stairs(4,19)}H60${stairs(10,-19)}z"/></g>
<path fill="#a37367" d="M159 64h9v7h-1v1h-7v-1h-1zM168 65h3v1h1v3h-1v1h-3v-1h2v-3h-2z"/>
<path fill="#fed3a1" d="M159 64h8v6h-7v-1h-1zM168 65h3v1h-3zM171 66h1v2h-1z"/>
<path fill="#fff7c9" d="M159 64h9v1h-9zM160 65h1v4h-1z"/>
<path fill="#dd7257" d="M162 66h1v1h1v-1h1v2h-1v1h-1v-1h-1z"/>
<g fill="#ffe8d2" opacity=".5"><path class="steam" d="M161 62h1v2h-1z"/><path class="steam" style="animation-delay:-1.4s" d="M163 61h1v2h-1z"/><path class="steam" style="animation-delay:-.7s" d="M165 62h1v2h-1z"/></g>
<path fill="#18172d" d="M104 101h32v2h-32zM117 89h5v11h-5zM105 99h29v2h-29zM106 101h3v3h-3zM130 101h3v3h-3z"/>
<path fill="#626589" d="M118 90h2v8h-2zM108 98h24v2h-24z"/>
<path fill="#121529" d="M102 85h23V70h2v-2h8v2h2v15h-2v4h-3v2h-29v-1h-2v-4h1z"/>
<path fill="#374467" d="M103 85h24V70h7v15h-2v3h-29z"/>
<path fill="#637294" d="M103 85h24V70h2v14h-1v2h-25zM129 69h5v1h-5z"/>
<path fill="#232c4e" d="M131 71h3v12h-3zM104 88h26v1h-26zM110 81h12v2h-12zM115 83h2v2h-2z"/>
<path fill="#535b7d" d="M110 80h12v1h-12z"/>`;
}

const spines = {
  Java: '#e68256', Lean: '#839ade', Python: '#4e99c9', TLA: '#aa81e1',
  Shell: '#77cc97', PLpgSQL: '#52c4bd', Dockerfile: '#5495e9',
};

function shelves(languages) {
  const books = languages.slice(0, 9).map((name, i) => {
    const h = [13,10,12,11,14,10,11,12,11][i];
    return `<g transform="translate(${181 + 4*i} ${44 - h})"><title>${escapeText(name)}</title>
  <rect width="4" height="${h}" fill="${spines[name] ?? '#dca360'}"/>
  <path fill="#1d1538" opacity=".46" d="M3 0h1v${h}H3zM0 ${h-1}h3v1H0z"/>
  <path fill="#fff2ba" opacity=".72" d="M0 2h3v1H0zM0 ${h-4}h3v1H0z"/></g>`;
  }).join('\n');
  return `<path fill="#14142b" d="M178 45h54v4h-54zM186 66h46v4h-46z"/>
<path fill="#8f4d43" d="M177 44h56v3h-56zM185 65h48v3h-48z"/>
<path fill="#e7965d" d="M177 44h56v1h-56zM185 65h48v1h-48z"/>
<path fill="#432639" d="M181 47h4v5h-4zM224 47h4v5h-4zM189 68h4v4h-4zM224 68h4v4h-4z"/>
${books}
<path fill="#f5c589" d="M219 38h10v2h-1v4h-8v-4h-1z"/><path fill="#bc7056" d="M220 40h8v1h-8zM226 41h2v3h-2z"/>
<path fill="#207368" d="M222 39v-6h-5v-3h4v1h2v-4h4v4h-2v6h2v-4h5v4h-2v7h2v5h-2v5h-2v-7h1v-8h-3v2h-2v-3h-2z"/>
<path fill="#59b87e" d="M218 36h-3v-3h5v2h2v3h-4zM223 33v-4h3v4zM225 36v-3h3v-2h4v3h-3v2zM227 41v-3h5v2h-3v1zM231 42h3v3h-3zM227 46h3v3h-3zM230 51h3v3h-3zM227 55h3v3h-3z"/>
<path fill="#a3e498" d="M221 35h3v2h-3zM224 29h1v2h-1zM217 33h3v1h-3zM230 31h2v1h-2zM227 46h2v1h-2z"/>
<path fill="#17172f" d="M188 52h15v13h-15z"/><path fill="#dabd99" d="M189 53h13v11h-13z"/>
<path fill="#d3899b" d="M190 54h11v9h-11z"/><path fill="#ffde88" d="M197 55h2v2h-2z"/>
<path fill="#754f87" d="M190 60${stairs(4,-4)}${stairs(5,6)}${stairs(2,-2)}v3h-11z"/><path fill="#40325d" d="M190 62${stairs(2,-2)}${stairs(3,2)}${stairs(4,-4)}${stairs(2,2)}v3h-11z"/>
<path fill="#d39956" d="M207 55h4v-1h7v1h4v5h-2v1h-3v1h-2v1h3v2h-8v-2h3v-1h-2v-1h-3v-1h-1z"/>
<path fill="#ffe486" d="M211 54h6v4h-1v2h-3v-1h-1v-3h-1zM210 63h6v1h-6z"/>
<path fill="#272943" d="M208 56h3v3h-2v-1h-1zM218 56h3v2h-1v1h-2z"/>
<path fill="#19182c" d="M212 6h10v2h3v3h2v10h-2v3h-3v2h-10v-2h-3v-3h-2V11h2V8h3z"/>
<path fill="#b77851" d="M213 6h8v2h3v3h2v8h-2v3h-3v2h-8v-2h-3v-3h-2v-8h2V8h3z"/>
<path fill="#ffe7af" d="M213 8h8v2h2v2h1v6h-1v2h-2v2h-8v-2h-2v-2h-1v-6h1v-2h2z"/>
<path fill="#915650" d="M217 8h1v2h-1zM217 20h1v2h-1zM210 15h2v1h-2zM222 15h2v1h-2z"/>
<path fill="#422c42" d="M212 12h2v1h1v1h2v1h1v-2h1v-1h1v-1h1v-1h2v1h-1v1h-1v1h-1v1h-1v2h-3v-1h-2v-1h-1v-1h-1z"/>
<path fill="#df7f58" d="M216 14h2v2h-2z"/>`;
}

function greenery() {
  return `<path fill="#161329" opacity=".65" d="M19 98h30v2H19zM24 100h20v1H24z"/>
<g class="leaves">
  <path fill="#307362" d="M32 85V66h2v9h4v-8h2v9h-4v3h-2v6zM32 79h-5v-8h2v5h3zM28 84h-2v-4h-5v-2h7zM36 85v-5h3v-2h4v2h-2v2h-3v3z"/>
  <path fill="#329776" d="M31 71h-2v-4h-2v-5h4v1h3v3h2v6h-2v2h-2v-2h-1zM37 71v-4h2v-2h3v-2h6v5h-2v3h-5v2h-4zM27 76h-5v-2h-3v-2h-2v-4h7v1h3v2h2v3h-2zM41 79v-4h3v-2h6v2h2v2h-3v2h-4v2h-5v-2zM28 81h-8v1h-4v-4h3v-2h5v1h3v2h1z"/>
  <path fill="#6ed592" d="M27 62h4v2h3v2h-4v-2h-3zM39 67h3v-2h3v-2h3v2h-2v2h-4v2h-3zM17 68h7v1h3v2h-6v-1h-4zM42 75h3v-2h5v2h-3v1h-5zM16 78h3v-2h5v2h-4v1h-4z"/>
  <path fill="#245561" d="M29 70h2v3h-2zM22 71h3v2h2v2h-2v-2h-3zM33 73h1v3h-1zM37 71h3v-2h3v1h-2v2h-4z"/>
</g>
<path fill="#291c33" d="M22 83h21v5h-2v8h-1v3H26v-2h-1v-9h-3z"/>
<path fill="#bb5644" d="M23 83h19v4h-2v8h-1v3H27v-2h-1v-9h-3z"/>
<path fill="#e67850" d="M26 88h11v7h-1v2h-9v-2h-1zM23 84h16v2H23z"/>
<path fill="#ffaf67" d="M23 83h17v1H23zM27 89h2v6h-2z"/>
<path fill="#8e4141" d="M26 87h14v1H26z"/>
<path fill="#ffc087" d="M4 55h14v4H4zM7 51h13v4H7z"/><path fill="#ce7055" d="M4 55h14v1H5v2h13v1H4z"/><path fill="#4b678e" d="M6 51h14v1H8v2h12v1H6z"/>`;
}

function bowl() {
  return `<g transform="translate(137 99)">
<path fill="#21182f" opacity=".7" d="M-1 13h33v2h-4v1H3v-1h-4z"/>
<path fill="#25182d" d="M5 0h21v1h3v4h-1v2h1v3h1v3h1v2H0v-2h1v-3h1V7h1V5H2V1h3z"/>
<path fill="#a33343" d="M4 4h23v3h1v3h1v4H2v-4h1V7h1z"/>
<path fill="#db514a" d="M3 7h1v3H3v3H2v-3h1zM1 14h29v1H1z"/>
<path fill="#ff9a63" d="M3 2h25v2h-2v1H5V4H3zM2 14h5v1H2z"/>
<path fill="#275472" d="M5 1h21v1h1v1H4V2h1z"/>
<path fill="#70dbe0" d="M6 2h19v2H6z"/><path fill="#edffea" d="M7 2h7v1H7zM19 3h3v1h-3z"/>
${pixel('SOUP',15,6,'#fff6d6',true)}
</g>`;
}

function sleepingHead() {
  return `<path fill="#0c1021" d="M11 1H22V2H25V4H28V5H30V7H31V9H32V13H33V18H32V20H30V21H26V20H23V21H21V22H12V21H10V20H7V21H3V20H1V18H0V13H1V9H2V7H3V5H5V4H8V2H11Z"/>
<path fill="#242b43" d="M11 2H22V3H25V5H28V10H27V15H28V17H26V19H23V20H10V19H7V17H5V15H6V10H5V5H8V3H11Z"/>
<path fill="#465371" d="M11 2H22V3H25V5H22V4H12V5H8V3H11Z"/>
<path fill="#8291b4" d="M11 2h7v1h-7zM8 3h3v1H8z"/>
<g id="soup-side">
  <path fill="#151b30" d="M5 5H9V6H8V10H7V15H6V19H5V20H3V19H2V17H1V13H2V9H3V7H4V6H5Z"/>
  <path fill="#3f4d6c" d="M5 5H9V6H7V7H6V9H5V13H4V16H3V14H2V9H3V7H4V6H5Z"/>
  <path fill="#69799f" d="M5 5h3v1H5v1H4v2H3V7h1V6h1z"/>
  <path fill="#b85834" d="M8 12H13V18H12V19H9V18H7V14H8Z"/>
  <path fill="#ed9048" d="M8 12h5v3h-3v2H8zM9 6h4v1h1v1H8V7h1z"/>
  <path fill="#ffba69" d="M9 6h3v1H9zM8 12h2v1H8z"/>
  <path fill="#606c85" d="M8 9h6v2h-1v1H9v-1H8z"/>
  <path fill="#080c18" d="M8 10h1v1h4v-1h1v1h-1v1H9v-1H8z"/>
</g>
<use href="#soup-side" transform="translate(33 0) scale(-1 1)"/>
<path fill="#c5cce1" d="M14 2H19V6H18V10H19V12H21V13H23V15H24V18H23V20H21V21H12V20H10V18H9V15H10V13H12V12H14V10H15V6H14Z"/>
<path fill="#fff3db" d="M14 2H18V5H17V7H18V11H19V13H21V14H23V18H21V19H18V20H15V19H11V18H10V15H11V14H13V13H14V11H15V6H14Z"/>
<path fill="#0b1020" d="M14 14H19V15H20V16H19V17H18V18H15V17H14V16H13V15H14Z"/>
<path fill="#697892" d="M14 14h3v1h-3z"/>
<path fill="#463646" d="M13 17h1v1h2v1h-2v-1h-1zM19 17h1v1h-1v1h-2v-1h2z"/>`;
}

function soup() {
  return `<g transform="translate(170 78)">
<path fill="#21192f" opacity=".76" d="M0 24h65v3h-4v2H5v-1H0z"/>
<path fill="#183345" d="M3 19h56v1h3v2h2v3h-2v2h-3v1H5v-1H2v-2H0v-4h3z"/>
<path fill="#388885" d="M3 20h56v1h2v2h2v1h-2v2h-3v1H6v-1H3v-2H1v-2h2z"/>
<path fill="#79cfaf" d="M2 21h5v1H2zM1 22h3v2H1zM30 24h20v1H30zM54 23h8v1h-8z"/>
<path fill="#24606d" d="M5 25h24v1H5zM33 25h9v1h-9zM52 25h7v1h-7z"/>
<g class="tail">
  <path fill="#0d1225" d="M48 13H54V15H57V14H59V13H61V12H64V11H66V16H65V18H64V20H62V21H60V22H52V21H48Z"/>
  <path fill="#293149" d="M50 15H54V16H58V15H61V20H59V21H52V20H50Z"/>
  <path fill="#52617d" d="M53 15h4v-1h3v2h-3v1h-4z"/>
  <path fill="#b2bed6" d="M59 14h2v-1h3v-1h1v4h-1v2h-1v1h-2v1h-2v-2h1v-2h-1z"/>
  <path fill="#fff2d8" d="M60 14h2v-1h3v2h-1v2h-2v-1h-2z"/>
</g>
<g class="breathing">
  <path fill="#0d1225" d="M22 9H26V7H29V5H33V4H40V5H44V6H48V7H51V9H53V11H54V14H55V19H53V21H50V22H44V23H29V24H22Z"/>
  <path fill="#21283e" d="M25 9H28V7H31V6H34V5H40V6H44V7H48V8H50V10H52V12H53V15H54V18H52V20H49V21H32V22H25Z"/>
  <path fill="#394560" d="M28 8H31V6H34V5H40V6H44V7H48V8H50V10H52V13H50V11H46V10H43V9H39V10H37V9H34V11H32V10H28Z"/>
  <path fill="#647398" d="M30 7h3V5h7v1h4v1h-7V6h-3v2h-4zM46 7h2v1h2v1h-3V8h-1z"/>
  <path fill="#12192c" d="M39 17h2v-2h3v-1h5v1h-4v1h-2v2h-2v2h-2zM50 15h2v3h-2z"/>
  <path fill="#b0bed9" d="M27 7H32V9H35V11H36V14H38V17H37V19H35V21H32V22H27Z"/>
  <path fill="#fff0d5" d="M28 8H32V10H34V12H35V15H36V17H34V19H32V20H28Z"/>
</g>
<path fill="#9b482f" d="M25 18h7v2h3v2h-3v1h-7zM40 19h4v-2h6v3h-2v1h-8z"/>
<path fill="#e78a43" d="M27 19h4v1h2v1h-6zM41 19h3v-1h4v1h-2v1h-5z"/>
<path fill="#b4bed6" d="M37 20h2v-1h3v1h1v2h-7v-1h1z"/><path fill="#fff1d7" d="M37 20h4v1h-4z"/>
<g id="soup-paw">
  <path fill="#101427" d="M7 18h7v2h2v4h-1v1H5v-1H4v-3h1v-1h2z"/>
  <path fill="#c56637" d="M6 19h7v3H5v-2h1z"/>
  <path fill="#c0c9de" d="M6 21h7v1h2v2H5v-2h1z"/>
  <path fill="#fff3d9" d="M6 21h7v1h1v1h-2v-1h-1v1H9v-1H8v1H5v-1h1z"/>
</g>
<use href="#soup-paw" transform="translate(34 0) scale(-1 1)"/>
${sleepingHead()}
<g class="dream">${small('Z',10,-5,'#ced6ff')}</g>
<g class="dream" style="animation-delay:-2.2s">${small('Z',6,-11,'#ced6ff')}</g>
</g>`;
}

function lights() {
  const bulbs = [[163,6],[170,10],[178,13],[186,14],[194,12],[201,9]];
  return `<path fill="#111225" d="M154 0h2v1h2v1h2v1h2v1h2v1h2v1h2v1h3v1h3v1h4v1h8V9h5V8h4V7h3V6h3V5h2V4h2V3h2V2h1V1h1V0h2v1h-1v1h-1v1h-1v1h-2v1h-2v1h-2v1h-3v1h-3v1h-4v1h-5v1h-10v-1h-4V9h-3V8h-3V7h-2V6h-2V5h-2V4h-2V3h-2V2h-2V1h-1z"/>
<defs><g id="bulb-glow">${glow(0,4,7,7,'#ffbf6a',.06)}</g></defs>
${bulbs.map(([x,y], i) => `<g transform="translate(${x} ${y})">
<path fill="#111225" d="M0 -3h1v6H0z"/><g class="light" style="animation-delay:-${i * .4}s">
<use href="#bulb-glow"/><path fill="#fbab62" d="M-1 3h3v3h-3z"/><path fill="#fff2a1" d="M-1 3h2v2h-2z"/></g></g>`).join('')}`;
}

export function room({ weather, temperature, daylight, commits, languages }) {
  return image(`Luke Xu’s studio · NYC ${temperature}°F · durque on the monitor · ${languages.join(', ')} on the shelf · Soup the Bernese mountain dog asleep beside his bowl`, 116,
    `<style>
    @keyframes glimmer { 0%,100% {opacity:1} 40% {opacity:.79} 44% {opacity:.96} 48% {opacity:.82} }
    @keyframes vapor { 0% {opacity:0} 33% {opacity:.9} 100% {opacity:0;transform:translateY(-6px)} }
    @keyframes breathe { 40%,78% {transform:translateY(-1px)} }
    @keyframes dreamTwitch { 83%,88% {transform:translateY(-1px)} 89% {transform:translateY(0)} }
    @keyframes drift { 0% {opacity:0} 25% {opacity:.9;transform:translateY(-1px)} 50% {opacity:.9;transform:translate(-1px,-2px)} 75% {opacity:.5;transform:translate(-1px,-3px)} 100% {opacity:0;transform:translate(-2px,-4px)} }
    @keyframes sway { 50% {transform:translateX(1px)} }
    .light {animation:glimmer 4.8s steps(3) infinite}
    .led {animation:glimmer 1.1s steps(2) infinite}
    .steam {animation:vapor 2.2s steps(6) infinite}
    .leaves {animation:sway 8s steps(1) infinite}
    .breathing {animation:breathe 4.4s steps(1) infinite}
    .tail {animation:dreamTwitch 11s steps(1) infinite}
    .dream {animation:drift 4.4s steps(1) infinite}
    </style>
<g clip-path="url(#room)">
${architecture(weather, daylight, temperature)}
${lights()}
${sign()}
${shelves(languages)}
${greenery()}
${terminal(commits)}
${desk()}
${bowl()}
${soup()}
</g>`, commits.map(({sha, subject}) => `${sha} ${subject}`).join('\n'));
}
