const user = 'lukexu-0';
const repo = `/repos/${user}/durque`;

async function request(url, source, html = false) {
  const headers = { 'Accept-Language': 'en' };
  if (url.startsWith('https://api.github.com/') && process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(15_000), redirect: 'error' });
  if (!response.ok) throw new Error(`${source}: HTTP ${response.status}`);
  return html ? response.text() : response.json();
}

function github(path) {
  return request(`https://api.github.com${path}`, `GitHub ${path}`);
}

function count(value, label) {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error(`Invalid ${label} count`);
  return value;
}

async function calendar() {
  const html = await request(`https://github.com/users/${user}/contributions`, 'GitHub calendar', true);
  const total = html.match(/<h2\b[^>]*>\s*([\d,]+)\s+contributions?\s+in the last year\s*<\/h2>/i);
  if (!total) throw new Error('Missing GitHub yearly contribution total');
  const contributions = count(Number(total[1].replaceAll(',', '')), 'contribution');

  // GitHub renders one row per weekday, not one row per week.
  const days = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*\bdata-date=[^>]*>/g)) {
    const date = cell.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const level = cell.match(/\bdata-level="([0-4])"/)?.[1];
    if (!date || !level) throw new Error('Invalid GitHub contribution cell');
    days.push({ date, level: Number(level) });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  const start = Date.parse(days[0]?.date);
  if (days.length < 365 || days.length > 372 || !Number.isFinite(start)) {
    throw new Error('Invalid GitHub calendar range');
  }
  for (const [index, day] of days.entries()) {
    if (day.date !== new Date(start + index * 86_400_000).toISOString().slice(0, 10)) {
      throw new Error('Invalid or nonconsecutive GitHub calendar dates');
    }
  }
  return { contributions, days };
}

async function project() {
  const metadata = await github(repo);
  if (metadata?.private !== false) throw new Error('durque is not a public repository');
  const stars = count(metadata.stargazers_count, 'star');
  const [bytes, history] = await Promise.all([
    github(`${repo}/languages`),
    github(`${repo}/commits?author=${user}&per_page=10`),
  ]);
  const languages = Object.keys(bytes).sort((a, b) => bytes[b] - bytes[a]);
  if (!languages.length || !history.length) throw new Error('Missing durque languages or commits');
  const commits = history.map(entry => {
    const message = entry?.commit?.message;
    const subject = message.split(/\r?\n/, 1)[0].trim();
    if (!subject || entry.author?.login !== user || !/^[a-f0-9]{40}$/.test(entry.sha)) {
      throw new Error('Invalid durque commit');
    }
    return { sha: entry.sha.slice(0, 7), subject };
  });
  return { stars, languages, commits };
}

// Open-Meteo uses the WMO weather interpretation codes.
function condition(code) {
  if ([0, 1].includes(code)) return 'clear';
  if ([2, 3, 45, 48].includes(code)) return 'cloud';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code)) return 'rain';
  throw new Error('Invalid Open-Meteo weather code');
}

async function newYork() {
  const { current } = await request(
    'https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060' +
      '&current=temperature_2m,weather_code,is_day&temperature_unit=fahrenheit',
    'Open-Meteo NYC',
  );
  if (!Number.isFinite(current.temperature_2m) || ![0, 1].includes(current.is_day)) {
    throw new Error('Missing NYC temperature or daylight data');
  }
  return {
    weather: condition(current.weather_code),
    daylight: Boolean(current.is_day),
    temperature: Math.round(current.temperature_2m),
  };
}

export async function loadProfile() {
  const [account, durque, activity, city] = await Promise.all([
    github(`/users/${user}`), project(), calendar(), newYork(),
  ]);
  return {
    followers: count(account?.followers, 'follower'),
    repos: count(account?.public_repos, 'public repository'),
    ...durque,
    ...activity,
    ...city,
  };
}
