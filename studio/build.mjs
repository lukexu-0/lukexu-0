import { mkdir, writeFile } from 'node:fs/promises';
import { loadProfile } from './data.mjs';
import { room } from './room.mjs';
import { about, project, shipment, tailoring, stats, activity } from './cards.mjs';

const profile = await loadProfile();
const directory = new URL('../assets/', import.meta.url);
const renderers = { room, about, shipment, durque: project, tailoring, stats, activity };
await mkdir(directory, { recursive: true });
for (const [name, render] of Object.entries(renderers)) {
  await writeFile(new URL(name + '.svg', directory), render(profile));
}
console.log(`Rendered ${profile.days.length} days, ${profile.commits.length} commits · NYC ${profile.temperature}°F (${profile.weather}).`);
