// Draws the contribution calendar of my Raven work account as two SVGs
// (light and dark) for the profile README. Runs daily in GitHub Actions.
// Private repositories show as counts only; GitHub does that, not this script.
import { readFileSync, writeFileSync } from 'node:fs';

const user = process.argv[2] || 'suryansh-raven-dev';
const html = process.env.FIXTURE
  ? readFileSync(process.env.FIXTURE, 'utf8')
  : await (await fetch(`https://github.com/users/${user}/contributions`, { headers: { 'User-Agent': 'heysuryansh-profile' } })).text();

const counts = {};
for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
  const n = m[2].match(/^(\d[\d,]*) contribution/);
  counts[m[1]] = n ? Number(n[1].replace(/,/g, '')) : 0;
}
const days = [];
for (const m of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
  const get = (k) => (m[0].match(new RegExp(`${k}="([^"]*)"`)) || [])[1];
  const date = get('data-date');
  if (!date) continue;
  days.push({ date, level: Number(get('data-level') || 0), count: counts[get('id')] ?? 0 });
}
if (days.length < 300) throw new Error(`Only ${days.length} days parsed; GitHub's markup may have changed.`);
days.sort((a, b) => a.date.localeCompare(b.date));

const total = days.reduce((s, d) => s + d.count, 0);
const fmt = (n) => n.toLocaleString('en-US');
const utc = (s) => new Date(`${s}T00:00:00Z`);
const start = utc(days[0].date);
const startDow = start.getUTCDay();
const weeks = Math.ceil((days.length + startDow) / 7);

const CELL = 12, GAP = 3, STEP = CELL + GAP, PAD = 40, LABEL = 32;
const gridX = PAD + LABEL, gridY = 112;
const W = gridX + weeks * STEP - GAP + PAD;
const H = gridY + 7 * STEP - GAP + 72;
const FONT = "'Inter Tight','Inter',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const last = utc(days[days.length - 1].date);
const updated = `${last.getUTCDate()} ${MONTHS[last.getUTCMonth()]} ${last.getUTCFullYear()}`;

const themes = {
  light: { bg: '#F8F8F8', ink: '#222222', muted: '#666666', rule: '#DEDEDE', ramp: ['#EBEBEB', '#C9C9C9', '#9A9A9A', '#5E5E5E', '#222222'] },
  dark: { bg: '#1A1A1A', ink: '#F8F8F8', muted: '#A7A7A7', rule: '#333333', ramp: ['#2A2A2A', '#4D4D4D', '#808080', '#B8B8B8', '#F8F8F8'] },
};

function svg(t) {
  const cells = [];
  const months = [];
  let lastMonth = -1;
  days.forEach((d, i) => {
    const idx = i + startDow;
    const col = Math.floor(idx / 7), row = idx % 7;
    const x = gridX + col * STEP, y = gridY + row * STEP;
    const lv = Math.max(0, Math.min(4, d.level));
    cells.push(`<rect x="${x}" y="${y}" width="${CELL}" height="${CELL}" rx="2.5" fill="${t.ramp[lv]}"><title>${d.count ? fmt(d.count) : 'No'} contribution${d.count === 1 ? '' : 's'} on ${d.date}</title></rect>`);
    const m = utc(d.date).getUTCMonth();
    if (row === 0 && m !== lastMonth) {
      if (col < weeks - 2) months.push(`<text x="${x}" y="${gridY - 10}" class="s">${MONTHS[m]}</text>`);
      lastMonth = m;
    }
  });
  const dayLabels = [[1, 'Mon'], [3, 'Wed'], [5, 'Fri']].map(([r, s]) => `<text x="${PAD}" y="${gridY + r * STEP + CELL - 2}" class="s">${s}</text>`).join('');
  const legendX = W - PAD - 34 - (5 * STEP - GAP);
  const legend = t.ramp.map((c, i) => `<rect x="${legendX + i * STEP}" y="${H - 44}" width="${CELL}" height="${CELL}" rx="2.5" fill="${c}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${fmt(total)} contributions in the last year on the work account ${user}">
<style>text{font-family:${FONT};fill:${t.ink}}.s{font-size:11px;fill:${t.muted}}.t{font-size:26px;font-weight:600;letter-spacing:-0.4px}.k{font-size:12px;font-weight:500;letter-spacing:0.6px}</style>
<rect width="${W}" height="${H}" rx="10" fill="${t.bg}" stroke="${t.rule}"/>
<text x="${PAD}" y="44" class="k">WORK AT RAVEN · @${user.toUpperCase()}</text>
<text x="${PAD}" y="78" class="t">${fmt(total)} contributions in the last year</text>
${months.join('')}${dayLabels}${cells.join('')}
<text x="${PAD}" y="${H - 34}" class="s">Mostly private repositories, shown as counts only. Updated ${updated}.</text>
<text x="${legendX - 8}" y="${H - 34}" class="s" text-anchor="end">Less</text>${legend}<text x="${legendX + 5 * STEP + 3}" y="${H - 34}" class="s">More</text>
</svg>
`;
}

writeFileSync('assets/work-activity.svg', svg(themes.light));
writeFileSync('assets/work-activity-dark.svg', svg(themes.dark));
console.log(`${days.length} days, ${fmt(total)} contributions, ${weeks} weeks, ${W}x${H}`);
