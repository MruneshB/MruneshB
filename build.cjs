// Builds the profile cards in ./ui and README.md. Edit the text below, then run: node build.cjs
const fs = require('fs'), path = require('path');
const here = (...p) => path.join(__dirname, ...p);
const THEMES = {
  light: { bg: '#f6f9ff', panel: '#ffffff', text: '#132b4a', muted: '#526982', accent: '#1673d1', on: '#ffffff', second: '#0b8074', line: '#d3e1f0' },
  dark: { bg: '#171716', panel: '#21211f', text: '#eee9df', muted: '#b3aea4', accent: '#f07855', on: '#171716', second: '#f0b95a', line: '#3b3a36' },
};
const SANS = `'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif`;
const MONO = `Consolas, 'SF Mono', Menlo, 'DejaVu Sans Mono', monospace`;
const LINKS = {
  portfolio: 'https://mruneshb.github.io/Portfolio/',
  linkedin: 'https://www.linkedin.com/in/mrunesh-babar',
  email: 'mailto:mruneshbabar7@gmail.com',
  repo: 'https://github.com/MruneshB/Projects',
};
LINKS.event = LINKS.repo + '/tree/main/Salesforce%20Projects/Developer%20Projects/Event%20Management%20App';
LINKS.leave = LINKS.repo + '/tree/main/Salesforce%20Projects/Developer%20Projects/Leave%20Tracker%20App';
const PAGES = 'https://mruneshb.github.io/Projects/', TREE = LINKS.repo + '/tree/main/';
// Projects in the public repository. `live` is a path on GitHub Pages; without it the card opens the code.
const BUILT = [
  { id: 'solar', name: 'Solar Desk', sub: 'Salesforce LWC, Sales and Service Cloud', path: 'Salesforce%20Projects/Solar%20Desk', live: 'demo/', text: 'Quote, installation and support screens for a solar installer, with an Agentforce design.' },
  { id: 'trust', name: 'Trust Ledger', sub: 'Zoho Catalyst, Zoho Books, React', path: 'Zoho%20Projects/Trust%20Ledger', live: 'demo/', text: 'Statutory Balance Sheet and Income & Expenditure reports built from Zoho Books balances.' },
  { id: 'pause', name: 'Pause', sub: 'Flutter screen-time warning app', path: 'Flutter%20Projects/Pause', live: 'demo/', text: 'Warns before and at a daily app limit. Web demo in a phone frame, plus an Android build.' },
  { id: 'keyline', name: 'Keyline K60', sub: 'React and Three.js 3D product page', path: 'React%20Projects/Keyline%20K60', live: 'demo/', text: 'A keyboard that turns and comes apart as you scroll, with a live colour picker.' },
  { id: 'lumen', name: 'Lumen House', sub: 'React scroll-in villa tour', path: 'React%20Projects/Lumen%20House', live: 'demo/', text: 'A ray-traced villa walk-through that plays on any phone, by day or by night.' },
  { id: 'portfolio3d', name: '3D Portfolio', sub: 'React scroll-animated portfolio', path: 'React%20Projects/3D%20Portfolio', live: 'demo/', text: 'A one-page portfolio with a 3D shape that follows the scroll.' },
  { id: 'wayfare', name: 'Wayfare', sub: 'Travel booking in HTML, CSS and JS', path: 'Front%20End%20Projects/Wayfare', live: '', text: 'Search, trip planner, currency switcher and booking form with no framework.' },
  { id: 'expense', name: 'Expense Desk', sub: 'Python, FastAPI approval tracker', path: 'Python%20Projects/Expense%20Desk', text: 'Expense claims with two-stage approval, roles and month-end close, all in Python.' },
  { id: 'stockroom', name: 'Stockroom', sub: 'PostgreSQL inventory database', path: 'SQL%20Projects/Stockroom', text: 'Stock ledger, no-oversell rules, reordering and ten analytical reports in SQL.' },
];
BUILT.forEach(p => { p.code = TREE + p.path; p.href = p.live === undefined ? p.code : PAGES + p.path + '/' + p.live; });

const ABOUT = [
  'I turn business requirements into reliable applications and automations across Zoho and Salesforce.',
  'I start with how a process works end to end, then build tools that make it clearer and easier to manage.',
];
const CODE = ['developer = Map();', 'developer.put("name", "Mrunesh Babar");', 'developer.put("role", "Software Developer");', 'developer.put("stack", {"Zoho", "Salesforce"});', 'developer.put("focus", "Finance automation");', 'info developer;'];
const JOBS = [
  { role: 'Software Developer', org: 'Tech Magify', date: 'Oct 2025 to present', now: true, pts: ['Build Zoho Creator applications with Deluge, workflows, blueprints, and multi-level approvals', 'Write Zoho Analytics query tables and SQL reports for profit and loss, project costing, and provisions', 'Automate month-end finance processing, including Zoho Books journal entries and reversals', 'Connect Zoho with external systems through REST APIs and OAuth, including Microsoft Graph'] },
  { role: 'Salesforce Developer Intern', org: 'Intellipaat', date: 'Apr to Sep 2025', pts: ['Built features with Apex, Lightning Web Components, Visualforce, Flows, and Process Builder', 'Worked on REST and SOAP integrations, data migration, reports, and dashboards'] },
  { role: 'Project Engineer', org: 'APJ Engineers', date: 'Jan 2022 to Mar 2025', pts: ['Defined project specifications and tracked project finances in Zoho Books', 'Planned schedules and led on-site client coordination, with a 95% on-time delivery rate'] },
];
const PROJECTS = [
  { name: 'Project costing', art: 'layers', text: 'Tracks four cost layers with three-level approvals and record versioning.', tags: 'Creator, Analytics, SQL' },
  { name: 'Month-end provisions', art: 'merge', text: 'Compares order settlements, then posts and reverses journals in Zoho Books.', tags: 'Creator, Books, Deluge' },
  { name: 'Directory sync', art: 'sync', text: 'Keeps users and reporting managers in step across both systems.', tags: 'People, Microsoft Graph' },
];
const ICONS = [['Deluge', 'deluge.png'], ['Apex', 'salesforce.svg'], ['SQL', 'database.svg'], ['Python', 'python.svg'], ['React', 'react.svg'], ['Flutter', 'flutter.svg'], ['JavaScript', 'javascript.svg'], ['HTML', 'html5.svg'], ['CSS', 'css3.svg'], ['Canva', 'canva.svg'], ['Git', 'git.svg'], ['GitHub', 'github']];
const ZOHO = ['Creator', 'Catalyst', 'Analytics', 'Books', 'CRM', 'People', 'Projects', 'Recruit', 'Cliq', 'Flow'];
const INTEGRATION = ['REST APIs', 'OAuth', 'JSON', 'Microsoft Graph', 'Postman'];
const CERTS = [['Salesforce Certified Platform Administrator', 'January 2025'], ['Salesforce Certified Platform Developer I', 'March 2025'], ['Salesforce Master Certification', 'Intellipaat'], ['SQL and Relational Databases', 'Coursera'], ['HTML, CSS & JavaScript', 'Coursera']];

// ---------- drawing helpers ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const est = (s, size, bold) => s.length * size * (bold ? 0.57 : 0.52);
const T = (x, y, s, size, fill, o = {}) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}"${o.b ? ` font-weight="${o.b}"` : ''}${o.a ? ` text-anchor="${o.a}"` : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${esc(s)}</text>`;
function wrap(s, w, size, bold) {
  const out = []; let cur = '';
  for (const word of s.split(' ')) { const n = cur ? cur + ' ' + word : word; if (cur && est(n, size, bold) * 0.92 > w) { out.push(cur); cur = word; } else cur = n; }
  out.push(cur); return out;
}
// Returns [svg, y after the last line]
function para(x, y, s, w, size, fill, o = {}) {
  const lh = Math.round(size * 1.5), ls = wrap(s, w, size, o.b);
  return [ls.map((l, i) => T(x, y + i * lh, l, size, fill, o)).join(''), y + ls.length * lh];
}
const flow = (d, c) => `<path d="${d}" fill="none" stroke="${c.accent}" stroke-width="2" opacity=".3"/><path class="flow" d="${d}" fill="none" stroke="${c.accent}" stroke-width="3" stroke-linecap="round"/>`;
function chip(x, y, s, size, c, o = {}) {
  const w = o.w || Math.round(est(s, size) + size * 1.7), h = Math.round(size * 2);
  return [`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c.panel}" stroke="${o.stroke || c.line}" stroke-width="1.5"/>` + T(x + w / 2, y + h / 2 + size * 0.35, s, size, c.text, { a: 'middle' }), w, h];
}
function chips(x, y, list, maxX, size, c) {
  let cx = x, out = ''; const h = Math.round(size * 2);
  for (const s of list) { let [g, w] = chip(cx, y, s, size, c); if (cx + w > maxX) { cx = x; y += h + 8; [g, w] = chip(cx, y, s, size, c); } out += g; cx += w + 8; }
  return [out, y + h];
}
const svg = (w, h, c, label, body, o = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">
<style>text{font-family:${SANS}}.mono text,text.mono{font-family:${MONO}}.flow{stroke-dasharray:2 22;animation:f 1.4s linear infinite}.pulse{animation:p 2.4s ease-out infinite;transform-box:fill-box;transform-origin:center}.blink{animation:b 1.1s steps(1) infinite}@keyframes f{to{stroke-dashoffset:-24}}@keyframes p{0%{transform:scale(1);opacity:.45}100%{transform:scale(2.1);opacity:0}}@keyframes b{50%{opacity:0}}@media(prefers-reduced-motion:reduce){.flow,.pulse,.blink{animation:none}.pulse{opacity:0}}</style>
<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="${o.r || 16}" fill="${o.fill || c.bg}" stroke="${o.stroke || c.line}" stroke-width="1.5"/>
${body}
</svg>
`;
const uri = f => `data:image/${f.endsWith('png') ? 'png' : 'svg+xml'};base64,${fs.readFileSync(here('assets', f)).toString('base64')}`;
const title = (x, y, s, c, sm) => T(x, y, s, sm ? 24 : 30, c.text, { b: 800, ls: -0.6 });

// ---------- cards: each takes (theme colours, small?, theme name) ----------
const cards = {
  hero(c, sm) {
    const hub = (x, y, r) => `<circle class="pulse" cx="${x}" cy="${y}" r="${r}" fill="${c.accent}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c.accent}"/><path d="M${x - r * .42} ${y}l${r * .3} ${r * .32} ${r * .55} ${-r * .62}" fill="none" stroke="${c.on}" stroke-width="${r * .18}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const label = 'Mrunesh Babar, Software Developer. Building business tools that make work flow.';
    if (sm) {
      let b = T(24, 48, 'Software Developer', 15, c.muted) + `<text x="22" y="98" font-size="44" font-weight="800" letter-spacing="-1.8" fill="${c.text}">Mrunesh <tspan fill="${c.accent}">Babar</tspan></text>` + T(24, 130, 'Building business tools that', 16, c.text) + T(24, 152, 'make work flow.', 16, c.text);
      b += flow('M104 202H164', c) + flow('M196 202H246', c) + chip(24, 188, 'Zoho', 14, c, { w: 80 })[0] + chip(246, 188, 'Salesforce', 14, c, { w: 92 })[0] + hub(180, 202, 18);
      return svg(360, 244, c, label, b);
    }
    let b = T(40, 74, 'Software Developer', 20, c.muted) + `<text x="37" y="142" font-size="64" font-weight="800" letter-spacing="-2.6" fill="${c.text}">Mrunesh <tspan fill="${c.accent}">Babar</tspan></text>` + T(40, 188, 'Building business tools that make work flow.', 20, c.text);
    const L = ['Creator', 'Books', 'CRM'], R = ['Analytics', 'Apex', 'REST APIs'];
    [70, 130, 190].forEach((y, i) => {
      b += i === 1 ? flow(`M630 ${y}H706`, c) + flow(`M706 ${y}H782`, c) : flow(`M630 ${y}H660Q706 ${y} 706 130`, c) + flow(`M706 130Q706 ${y} 752 ${y}H782`, c);
      b += chip(544, y - 15, L[i], 15, c, { w: 86 })[0] + chip(782, y - 15, R[i], 15, c, { w: 86 })[0];
    });
    return svg(900, 260, c, label, b + hub(706, 130, 27));
  },
  about(c, sm) {
    const W = sm ? 360 : 900, px = sm ? 24 : 40, tw = sm ? 312 : 380, fs1 = sm ? 15 : 18;
    let b = title(px, sm ? 46 : 64, 'About me', c, sm), y = sm ? 78 : 104, g;
    ABOUT.forEach(p => { [g, y] = para(px, y, p, tw, fs1, c.text); b += g; y += sm ? 8 : 12; });
    const bx = sm ? 16 : 462, by = sm ? y : 34, bw = sm ? 328 : 404, cs = sm ? 11 : 13.5, lh = sm ? 21 : 27, bh = 46 + CODE.length * lh + 12;
    b += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="10" fill="${c.panel}" stroke="${c.line}" stroke-width="1.5"/>`;
    b += [0, 1, 2].map(i => `<circle cx="${bx + 20 + i * 16}" cy="${by + 21}" r="4.5" fill="${[c.accent, c.second, c.line][i]}"/>`).join('');
    b += `<g class="mono">` + T(bx + bw - 16, by + 26, 'mrunesh.dg', cs, c.muted, { a: 'end' });
    CODE.forEach((l, i) => {
      const parts = l.split(/("[^"]*")/).map(s => s[0] === '"' ? `<tspan fill="${c.second}">${esc(s)}</tspan>` : esc(s).replace(/\b(Map|put|info)\b/g, `<tspan fill="${c.accent}">$1</tspan>`)).join('');
      b += `<text xml:space="preserve" x="${bx + 16}" y="${by + 58 + i * lh}" font-size="${cs}" fill="${c.text}">${parts}${i === CODE.length - 1 ? `<tspan class="blink" fill="${c.accent}"> ▍</tspan>` : ''}</text>`;
    });
    b += '</g>';
    return svg(W, Math.round(Math.max(y + 16, by + bh + (sm ? 18 : 34))), c, 'About me. ' + ABOUT.join(' '), b);
  },
  experience(c, sm) {
    const W = sm ? 360 : 900, lx = sm ? 30 : 50, tx = sm ? 52 : 84, tw = W - tx - (sm ? 20 : 50), s = sm ? 14 : 17;
    let b = '', y = sm ? 88 : 112, g; const dots = [];
    JOBS.forEach(j => {
      dots.push(y - 6);
      b += T(tx, y, j.role, sm ? 18 : 22, c.text, { b: 700 });
      if (sm) { b += `<text x="${tx}" y="${y + 22}" font-size="14" fill="${c.muted}"><tspan fill="${c.accent}" font-weight="700">${j.org}</tspan>, ${j.date}</text>`; y += 48; }
      else { b += T(W - 40, y, j.date, 17, c.muted, { a: 'end' }) + T(tx, y + 27, j.org, 18, c.accent, { b: 700 }); y += 58; }
      j.pts.forEach(p => { b += `<circle cx="${tx + 4}" cy="${y - s * .33}" r="2.5" fill="${c.muted}"/>`;[g, y] = para(tx + 16, y, p, tw - 16, s, c.text); b += g; y += sm ? 3 : 2; });
      y += sm ? 24 : 28;
    });
    const end = y - (sm ? 44 : 50), line = flow(`M${lx} ${dots[0]}V${end}`, c);
    const d = dots.map((dy, i) => (JOBS[i].now ? `<circle class="pulse" cx="${lx}" cy="${dy}" r="9" fill="${c.accent}"/>` : '') + `<circle cx="${lx}" cy="${dy}" r="8" fill="${JOBS[i].now ? c.accent : c.bg}" stroke="${c.accent}" stroke-width="3"/>`).join('');
    return svg(W, end + (sm ? 26 : 36), c, 'Experience. ' + JOBS.map(j => `${j.role}, ${j.org}, ${j.date}`).join('. '), title(sm ? 24 : 40, sm ? 46 : 64, 'Experience', c, sm) + line + d + b);
  },
  projects(c, sm) {
    const W = sm ? 360 : 900, cw = sm ? 328 : 262, s = sm ? 15 : 16; let b = title(sm ? 24 : 40, sm ? 46 : 64, 'Zoho projects', c, sm);
    const ch = sm ? 236 : 272, x0 = sm ? 16 : 40, y0 = sm ? 66 : 92;
    const art = {
      layers: (x, y, w) => ['Estimate', 'Budget', 'Plan', 'Actuals'].map((n, i) => `<rect x="${x}" y="${y + i * 22}" width="${w * (.52 + i * .16)}" height="19" rx="4" fill="${c.accent}" opacity="${.16 + i * .1}"/>` + T(x + 8, y + 14 + i * 22, n, 13, c.text)).join(''),
      merge: (x, y, w) => { const m = x + w * .62, r = x + w - 72; return flow(`M${x + 106} ${y + 17}Q${m} ${y + 17} ${m} ${y + 43}`, c) + flow(`M${x + 106} ${y + 69}Q${m} ${y + 69} ${m} ${y + 43}`, c) + flow(`M${m} ${y + 43}H${r}`, c) + `<circle cx="${m}" cy="${y + 43}" r="7" fill="${c.accent}"/>` + chip(x, y + 4, 'Sales orders', 13, c, { w: 108 })[0] + chip(x, y + 56, 'Purchase orders', 13, c, { w: 108 })[0] + chip(r, y + 30, 'Journals', 13, c, { w: 72, stroke: c.accent })[0]; },
      sync: (x, y, w) => flow(`M${x + 84} ${y + 34}H${x + w - 96}`, c) + flow(`M${x + w - 96} ${y + 52}H${x + 84}`, c) + `<rect x="${x}" y="${y + 18}" width="84" height="50" rx="8" fill="${c.bg}" stroke="${c.accent}" stroke-width="1.5"/><rect x="${x + w - 96}" y="${y + 18}" width="96" height="50" rx="8" fill="${c.bg}" stroke="${c.accent}" stroke-width="1.5"/>` + T(x + 42, y + 48, 'Entra ID', 14, c.text, { a: 'middle' }) + T(x + w - 48, y + 48, 'Zoho People', 14, c.text, { a: 'middle' }),
    };
    PROJECTS.forEach((p, i) => {
      const x = sm ? x0 : x0 + i * (cw + 17), y = sm ? y0 + i * (ch + 12) : y0;
      b += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="12" fill="${c.panel}" stroke="${c.line}" stroke-width="1.5"/>` + art[p.art](x + 16, y + 18, cw - 32) + T(x + 16, y + 136, p.name, 19, c.text, { b: 700 });
      b += para(x + 16, y + 162, p.text, cw - 30, s, c.text)[0] + T(x + 16, y + ch - 16, p.tags, 14, c.accent, { b: 600 });
    });
    return svg(W, sm ? y0 + 3 * (ch + 12) + 4 : y0 + ch + 36, c, 'Zoho projects. ' + PROJECTS.map(p => `${p.name}: ${p.text}`).join(' '), b);
  },
  skills(c, sm, theme) {
    const W = sm ? 360 : 900, cols = sm ? 4 : 6, x0 = sm ? 16 : 40, gap = sm ? 8 : 12, tw = (W - 2 * x0 - gap * (cols - 1)) / cols, th = sm ? 78 : 96, y0 = sm ? 66 : 92, is = sm ? 32 : 40;
    let b = title(sm ? 24 : 40, sm ? 46 : 64, 'Skills', c, sm);
    ICONS.forEach(([n, f], i) => {
      const x = x0 + (i % cols) * (tw + gap), y = y0 + Math.floor(i / cols) * (th + gap);
      b += `<rect x="${x}" y="${y}" width="${tw}" height="${th}" rx="10" fill="${c.panel}" stroke="${c.line}" stroke-width="1.5"/><image x="${x + (tw - is) / 2}" y="${y + (sm ? 11 : 13)}" width="${is}" height="${is}" href="${uri(f === 'github' ? `github-${theme}.svg` : f)}"/>` + T(x + tw / 2, y + th - (sm ? 13 : 16), n, sm ? 12.5 : 16, c.text, { a: 'middle' });
    });
    let y = y0 + Math.ceil(ICONS.length / cols) * (th + gap) + (sm ? 18 : 22), g; const cs = sm ? 13.5 : 16;
    for (const [n, l] of [['Zoho apps', ZOHO], ['Integration', INTEGRATION]]) {
      if (sm) { b += T(x0 + 4, y, n, 15, c.accent, { b: 700 });[g, y] = chips(x0, y + 11, l, W - x0, cs, c); y += 30; }
      else { b += T(x0, y + 14, n, 17, c.accent, { b: 700 });[g, y] = chips(x0 + 112, y - 8, l, W - 24, cs - 1.5, c); y += 24; }
      b += g;
    }
    return svg(W, y - (sm ? 10 : 0) + (sm ? 0 : 10), c, 'Skills. ' + [...ICONS.map(i => i[0]), ...ZOHO.map(z => 'Zoho ' + z), ...INTEGRATION].join(', '), b);
  },
  credentials(c, sm) {
    const W = sm ? 360 : 900, x0 = sm ? 24 : 40; let b = title(x0, sm ? 46 : 64, 'Certifications', c, sm), y = sm ? 82 : 108;
    CERTS.forEach(([n, d]) => {
      b += `<circle cx="${x0 + 11}" cy="${y - 1}" r="11" fill="${c.accent}"/><path d="M${x0 + 6} ${y - 1}l3.6 3.8 6.6-7.4" fill="none" stroke="${c.on}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
      const ls = wrap(n, sm ? 270 : 420, sm ? 15 : 18, true);
      ls.forEach((l, i) => b += T(x0 + 34, y + 5 + i * 20, l, sm ? 15 : 18, c.text, { b: 700 })); y += (ls.length - 1) * 20;
      b += T(x0 + 34, y + (sm ? 25 : 28), d, sm ? 14 : 16, c.muted); y += sm ? 54 : 58;
    });
    const ex = sm ? x0 : 570; let ey = sm ? y + 22 : 64;
    b += sm ? `<path d="M24 ${y - 12}H336" stroke="${c.line}" stroke-width="1.5"/>` : `<path d="M530 40V${y - 14}" stroke="${c.line}" stroke-width="1.5"/>`;
    b += title(ex, ey, 'Education', c, sm); ey += sm ? 34 : 46;
    b += T(ex, ey, 'Bachelor of Engineering,', sm ? 16 : 19, c.text, { b: 700 }) + T(ex, ey + 25, 'Mechanical', sm ? 16 : 19, c.text, { b: 700 });
    ey += 52; for (const l of ["Anjuman-I-Islam's Kalsekar", 'Technical Campus, Panvel', '2017 to 2021']) { b += T(ex, ey, l, sm ? 14 : 16.5, c.muted); ey += 24; }
    ey += sm ? 36 : 46;
    b += T(ex - 2, ey, '50+', sm ? 42 : 56, c.accent, { b: 800, ls: -2 }) + T(ex + (sm ? 88 : 118), ey - (sm ? 18 : 24), 'Trailhead badges', sm ? 15 : 17, c.text, { b: 700 }) + T(ex + (sm ? 88 : 118), ey + (sm ? 2 : 0), 'plus Superbadges', sm ? 14 : 16, c.muted);
    return svg(W, Math.round(sm ? ey + 30 : Math.max(y, ey + 36)), c, 'Certifications: ' + CERTS.map(x => x.join(', ')).join('; ') + '. Education: Bachelor of Engineering, Mechanical, 2017 to 2021.', b);
  },
};
const button = (name, primary) => (c, sm) => {
  const w = sm ? 112 : 288, h = sm ? 42 : 54;
  return svg(w, h, c, name, T(w / 2, h / 2 + (sm ? 5 : 6.5), name, sm ? 15 : 19, primary ? c.on : c.text, { a: 'middle', b: 700 }), { r: sm ? 10 : 12, fill: primary ? c.accent : c.panel, stroke: primary ? c.accent : c.line });
};
const linkCard = (name, sub) => (c, sm) => {
  const w = sm ? 176 : 440, h = sm ? 116 : 108, arrow = (x, y, s) => `<path d="M${x} ${y + s}L${x + s} ${y}M${x + s * .25} ${y}H${x + s}V${y + s * .75}" fill="none" stroke="${c.accent}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const b = sm ? para(14, 32, name, 122, 15.5, c.text, { b: 700 })[0] + para(14, 82, sub, 156, 12, c.muted)[0] + arrow(148, 18, 12) : T(24, 48, name, 21, c.text, { b: 700 }) + T(24, 77, sub, 16, c.muted) + arrow(396, 32, 16);
  return svg(w, h, c, `${name}. ${sub}`, b, { r: 12 });
};
Object.assign(cards, {
  'button-portfolio': button('Portfolio', true), 'button-linkedin': button('LinkedIn'), 'button-email': button('Email'),
  'link-event': linkCard('Event Management App', 'Salesforce, Apex and LWC'), 'link-leave': linkCard('Leave Tracker App', 'Salesforce, Apex and LWC'),
  'link-portfolio': linkCard('Portfolio website', 'Built with HTML and CSS'), 'link-salesforce': linkCard('More Salesforce work', 'StationInfo and University'),
  built(c, sm) {
    const W = sm ? 360 : 900, x = sm ? 24 : 40;
    let b = title(x, sm ? 46 : 64, 'Projects you can open', c, sm);
    const [g, y] = para(x, sm ? 76 : 100, 'Each one has a live demo or run steps, and a README that explains the business problem, the solution and how it works.', W - 2 * x, sm ? 14.5 : 18, c.muted);
    return svg(W, y + (sm ? 0 : 4), c, 'Projects you can open. Each one has a live demo or run steps, and a README that explains the business problem, the solution and how it works.', b + g);
  },
});
BUILT.forEach(p => { cards['link-' + p.id] = linkCard(p.name, p.sub); });
cards['link-all'] = linkCard('All projects', 'Code, READMEs and guides');

fs.mkdirSync(here('ui'), { recursive: true });
const alts = {};
for (const [name, draw] of Object.entries(cards)) for (const theme of ['light', 'dark']) for (const sm of [false, true]) {
  const out = draw(THEMES[theme], sm, theme); alts[name] = out.match(/aria-label="([^"]*)"/)[1];
  fs.writeFileSync(here('ui', `${name}-${theme}${sm ? '-sm' : ''}.svg`), out);
}
const pic = (name, width = '100%') => `<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="./ui/${name}-dark-sm.svg"><source media="(max-width: 600px)" srcset="./ui/${name}-light-sm.svg"><source media="(prefers-color-scheme: dark)" srcset="./ui/${name}-dark.svg"><img src="./ui/${name}-light.svg" width="${width}" alt="${alts[name]}"></picture>`;
const a = (href, name, width) => `<a href="${href}">${pic(name, width)}</a>`;
const li = l => l.map(x => `- ${x}`).join('\n');
fs.writeFileSync(here('README.md'), `<!-- Generated by build.cjs -->
${pic('hero')}

<p align="center">
${a(LINKS.portfolio, 'button-portfolio', '32%')}
${a(LINKS.linkedin, 'button-linkedin', '32%')}
${a(LINKS.email, 'button-email', '32%')}
</p>

${pic('about')}

${pic('experience')}

${pic('projects')}

<p align="center">
${a(LINKS.event, 'link-event', '49%')}
${a(LINKS.leave, 'link-leave', '49%')}
${a(LINKS.portfolio, 'link-portfolio', '49%')}
${a(LINKS.repo, 'link-salesforce', '49%')}
</p>

${pic('built')}

<p align="center">
${BUILT.map(p => a(p.href, 'link-' + p.id, '49%')).join('\n')}
<a href="${LINKS.repo}">${pic('link-all', '49%')}</a>
</p>

${pic('skills')}

${pic('credentials')}

<details>
<summary>Read this profile as text</summary>

### About me

${ABOUT.join('\n\n')}

### Experience

${JOBS.map(j => `**${j.role}, ${j.org}** (${j.date})\n\n${li(j.pts)}`).join('\n\n')}

### Projects

${li(PROJECTS.map(p => `**${p.name}:** ${p.text}`))}
- **Salesforce:** [Event Management App](${LINKS.event}), [Leave Tracker App](${LINKS.leave}), [more projects](${LINKS.repo})
- **Portfolio website:** [live site](${LINKS.portfolio}), [code](https://github.com/MruneshB/Portfolio)

### Projects you can open

${li(BUILT.map(p => `**${p.name}:** ${p.text} ${p.live === undefined ? `[Code and run steps](${p.code})` : `[Live demo](${p.href}), [code](${p.code})`}`))}
- **Platform guides:** [Zoho Books](${TREE}Zoho%20Projects/Trust%20Ledger/docs/zoho-books-guide.md), [Zoho Catalyst](${TREE}Zoho%20Projects/Trust%20Ledger/docs/zoho-catalyst-guide.md), [Sales Cloud](${TREE}Salesforce%20Projects/Solar%20Desk/docs/sales-cloud-guide.md), [Service Cloud](${TREE}Salesforce%20Projects/Solar%20Desk/docs/service-cloud-guide.md), [Lightning Web Components](${TREE}Salesforce%20Projects/Solar%20Desk/docs/lwc-guide.md), [Agentforce](${TREE}Salesforce%20Projects/Solar%20Desk/docs/agentforce-guide.md)

### Skills

${li([ICONS.map(i => i[0]).join(', '), 'Zoho ' + ZOHO.join(', '), INTEGRATION.join(', ')])}

### Certifications

${li(CERTS.map(([n, d]) => `${n} (${d})`))}

### Education

Bachelor of Engineering, Mechanical, 2017 to 2021<br>
Anjuman-I-Islam's Kalsekar Technical Campus, Panvel, India

### Contact

[mruneshbabar7@gmail.com](${LINKS.email}) or [LinkedIn](${LINKS.linkedin})

</details>
`);
console.log(fs.readdirSync(here('ui')).length + ' cards built');
