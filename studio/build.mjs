import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { loadProfile } from './data.mjs';
import { room } from './room.mjs';
import { about, project, shipment, tailoring, stats, activity } from './cards.mjs';

const profile = await loadProfile();
const directory = new URL('../assets/', import.meta.url);
const renderers = { room, about, shipment, durque: project, tailoring, stats, activity };
const readmePath = new URL('../README.md', import.meta.url);
const readme = await readFile(readmePath, 'utf8');
let updatedReadme = readme;
await mkdir(directory, { recursive: true });
for (const [name, render] of Object.entries(renderers)) {
  const svg = render(profile);
  await writeFile(new URL(name + '.svg', directory), svg);
  const imageUrl = new RegExp(String.raw`(https://raw\.githubusercontent\.com/lukexu-0/lukexu-0/main/assets/${name}\.svg)(?:\?v=[^)\s"'<>]*)?`);
  const match = updatedReadme.match(imageUrl);
  if (!match) throw new Error(`${name}.svg URL not found in README.md`);
  const version = createHash('sha256').update(svg, 'utf8').digest('hex').slice(0, 16);
  updatedReadme = updatedReadme.replace(match[0], `${match[1]}?v=${version}`);
}
if (updatedReadme !== readme) await writeFile(readmePath, updatedReadme);
console.log(`Rendered ${profile.days.length} days, ${profile.commits.length} commits · NYC ${profile.temperature}°F (${profile.weather}).`);
