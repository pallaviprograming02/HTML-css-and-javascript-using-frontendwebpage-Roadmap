
const ROADMAP = [
  {
    id: 'l1',
    level: 1,
    title: 'Basics (Foundation)',
    goal: 'Understand how the web works',
    topics: [
      'How Internet Works (Browser, Server, HTTP/HTTPS)',
      'What is Frontend Development?',
      'VS Code setup',
      'Git & GitHub (basic)',
      'Folder structure'
    ],
    projects: [
      { name: 'Hello World Webpage', features: ['Basic HTML file', 'Headings + paragraph', 'Deploy as GitHub Pages'] },
      { name: 'Personal Introduction Page', features: ['Profile section', 'Skills list', 'Links to socials'] }
    ]
  },
  {
    id: 'l2',
    level: 2,
    title: 'HTML (Structure)',
    goal: 'Create webpage structure',
    topics: [
      'HTML5 tags',
      'Headings, paragraphs, lists',
      'Links, images, tables',
      'Forms & inputs',
      'Semantic HTML',
      'Accessibility basics'
    ],
    projects: [
      { name: 'Resume Website', features: ['Semantic sections', 'Downloadable PDF link', 'Accessible headings'] },
      { name: 'Blog Layout', features: ['Header + nav', 'Article cards', 'Footer with links'] },
      { name: 'Contact Form Page', features: ['Labels + inputs', 'Basic validation hints', 'Success message UI'] }
    ]
  },
  {
    id: 'l3',
    level: 3,
    title: 'CSS (Design & Layout)',
    goal: 'Make websites beautiful',
    topics: [
      'CSS syntax & selectors',
      'Colors, fonts, units',
      'Box model',
      'Flexbox',
      'Grid',
      'Positioning',
      'Responsive design',
      'Media queries',
      'Animations & transitions'
    ],
    projects: [
      { name: 'Landing Page', features: ['Hero section', 'Responsive layout', 'CTA button styles'] },
      { name: 'Portfolio Website', features: ['Projects grid', 'Responsive nav', 'Contact section'] },
      { name: 'Product Card UI', features: ['Card component', 'Hover states', 'Price + badge'] },
      { name: 'Login & Signup UI', features: ['Form layout', 'Focus styles', 'Mobile friendly'] }
    ]
  },
  {
    id: 'l4',
    level: 4,
    title: 'JavaScript (Logic & Interaction)',
    goal: 'Make websites interactive',
    topics: [
      'Variables, data types',
      'Operators',
      'Conditions & loops',
      'Functions',
      'Arrays & objects',
      'DOM manipulation',
      'Events',
      'Form validation',
      'LocalStorage',
      'ES6 concepts'
    ],
    projects: [
      { name: 'To‑Do App', features: ['Add/edit/delete', 'Persist to LocalStorage', 'Filters: all/active/done'] },
      { name: 'Calculator', features: ['Button grid UI', 'Keyboard support', 'Handle decimals + clear'] },
      { name: 'Quiz App', features: ['Question bank', 'Score tracking', 'Restart flow'] },
      { name: 'Typing Speed Test', features: ['Timer', 'WPM + accuracy', 'Random prompts'] },
      { name: 'Random Quote Generator', features: ['Random pick', 'Copy/share', 'Favorite quotes list'] }
    ]
  },
  {
    id: 'l5',
    level: 5,
    title: 'Advanced JavaScript',
    goal: 'Work with real data',
    topics: [
      'Async / Await',
      'Promises',
      'Fetch API',
      'JSON',
      'Error handling',
      'Modular JS'
    ],
    projects: [
      { name: 'Weather App (API)', features: ['Search city', 'Loading + error UI', 'Recent searches saved'] },
      { name: 'Movie Search App', features: ['Search + results grid', 'Details modal', 'Favorites'] },
      { name: 'News App', features: ['Category filters', 'Infinite scroll', 'Offline-friendly caching idea'] }
    ]
  },
  {
    id: 'l6',
    level: 6,
    title: 'React JS',
    goal: 'Build modern web apps',
    topics: [
      'JSX',
      'Components',
      'Props & State',
      'Hooks (useState, useEffect)',
      'Conditional rendering',
      'Lists & keys',
      'Forms',
      'React Router',
      'Context API',
      'API integration'
    ],
    projects: [
      { name: 'React Portfolio', features: ['Routes', 'Projects fetched from JSON', 'Contact form'] },
      { name: 'E‑commerce UI', features: ['Product list', 'Cart state', 'Checkout form'] },
      { name: 'Blog App', features: ['Posts list', 'Single post route', 'Markdown rendering (optional)'] },
      { name: 'Dashboard', features: ['Sidebar layout', 'Charts (library)', 'Auth mock'] }
    ]
  },
  {
    id: 'l7',
    level: 7,
    title: 'Tools & Styling',
    goal: 'Professional workflow',
    topics: [
      'GitHub (advanced)',
      'NPM / Yarn',
      'Vite / CRA',
      'Tailwind CSS',
      'Bootstrap',
      'UI libraries (MUI, Ant Design)'
    ],
    projects: [
      { name: 'Admin Panel UI', features: ['Responsive sidebar', 'Table + filters', 'Dark mode'] },
      { name: 'SaaS Landing Page', features: ['Pricing section', 'FAQ accordion', 'Email capture form'] }
    ]
  },
  {
    id: 'l8',
    level: 8,
    title: 'Performance & Best Practices',
    goal: 'Industry-ready developer',
    topics: [
      'Code optimization',
      'SEO basics',
      'Web performance',
      'Accessibility (WCAG)',
      'Clean code',
      'Design patterns'
    ],
    projects: [
      { name: 'Performance Audit & Fix', features: ['Lighthouse report', 'Image optimization', 'Reduce JS/CSS'] },
      { name: 'Accessible Components Pack', features: ['Accessible modal', 'Keyboard nav', 'ARIA labels'] }
    ]
  },
  {
    id: 'l9',
    level: 9,
    title: 'Deployment & Career',
    goal: 'Get a job / freelance',
    topics: [
      'Hosting (Netlify, Vercel)',
      'Custom domain',
      'Environment variables',
      'Resume & portfolio',
      'Interview prep',
      'System design basics'
    ],
    projects: [
      { name: 'Client‑Ready Portfolio', features: ['Case studies', 'Live demos', 'Contact + email integration'] },
      { name: 'Real‑World Dashboard', features: ['API integration', 'Auth (demo)', 'Deploy + domain'] },
      { name: 'Full Frontend Website', features: ['Responsive', 'Accessible', 'Optimized + SEO basics'] }
    ]
  }
];

const STORAGE_KEY = 'frontend_roadmap_v1';

function uid(levelId, topicIndex) {
  return `${levelId}.t${topicIndex}`;
}

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { done: {} };
  } catch {
    return { done: {} };
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const state = loadState();

function allTopicIds() {
  const ids = [];
  for (const l of ROADMAP) {
    l.topics.forEach((_, i) => ids.push(uid(l.id, i)));
  }
  return ids;
}

function computeStats() {
  const ids = allTopicIds();
  const doneCount = ids.filter(id => !!state.done[id]).length;
  const pct = ids.length ? Math.round((doneCount / ids.length) * 100) : 0;
  return { total: ids.length, doneCount, pct };
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function badgeForLevel(n) {
  const styles = [
    'bg-indigo-500/15 text-indigo-200 ring-indigo-400/25',
    'bg-sky-500/15 text-sky-200 ring-sky-400/25',
    'bg-emerald-500/15 text-emerald-200 ring-emerald-400/25',
    'bg-amber-500/15 text-amber-200 ring-amber-400/25',
    'bg-fuchsia-500/15 text-fuchsia-200 ring-fuchsia-400/25',
  ];
  return styles[(n - 1) % styles.length];
}

function renderFilters() {
  const levelFilter = document.getElementById('levelFilter');
  const projectFilter = document.getElementById('projectFilter');
  for (const l of ROADMAP) {
    const opt1 = document.createElement('option');
    opt1.value = l.id;
    opt1.textContent = `Level ${l.level}: ${l.title}`;
    levelFilter.appendChild(opt1);

    const opt2 = document.createElement('option');
    opt2.value = l.id;
    opt2.textContent = `Level ${l.level}`;
    projectFilter.appendChild(opt2);
  }
}

function renderTimeline() {
  const wrap = document.getElementById('timeline');
  wrap.innerHTML = '';

  const filter = document.getElementById('levelFilter').value;
  const hideDone = document.getElementById('toggleDone').checked;

  ROADMAP.forEach((l, idx) => {
    if (filter !== 'all' && filter !== l.id) return;

    const sideClass = (idx % 2 === 0) ? 'md:pr-10 md:justify-end' : 'md:pl-10';
    const alignClass = (idx % 2 === 0) ? 'md:text-right' : '';

    const container = document.createElement('div');
    container.className = `relative md:grid md:grid-cols-2 items-start`;

    // Dot
    const dot = document.createElement('div');
    dot.className = 'absolute left-[12px] md:left-1/2 top-6 md:-translate-x-1/2 h-4 w-4 rounded-full bg-indigo-500 ring-4 ring-indigo-500/20';
    container.appendChild(dot);

    const col = document.createElement('div');
    col.className = `ml-10 md:ml-0 ${sideClass} py-4`;

    const card = document.createElement('div');
    card.className = `rounded-2xl bg-white/5 ring-1 ring-white/10 p-4 md:p-5 shadow-soft max-w-2xl ${alignClass}`;

    const stats = levelStats(l);

    card.innerHTML = `
          <div class="flex items-start justify-between gap-3 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2 ${idx % 2 === 0 ? 'md:justify-end' : ''}">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs ring-1 ${badgeForLevel(l.level)}">Level ${l.level}</span>
                <span class="text-lg font-semibold">${escapeHtml(l.title)}</span>
              </div>
              <div class="mt-1 text-sm text-slate-400">Goal: ${escapeHtml(l.goal)}</div>
            </div>
            <div class="text-xs text-slate-400 text-right whitespace-nowrap">
              <div><span class="tabular-nums text-slate-200">${stats.done}</span>/${stats.total} done</div>
              <div class="tabular-nums">${stats.pct}%</div>
            </div>
          </div>

          <details class="mt-4 rounded-2xl bg-slate-900/35 ring-1 ring-white/10 p-3" ${l.level <= 2 ? 'open' : ''}>
            <summary class="cursor-pointer flex items-center justify-between gap-3">
              <span class="text-sm font-semibold">Topics checklist</span>
              <svg class="chev h-5 w-5 text-slate-300 transition-transform" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.24 4.5a.75.75 0 0 1-1.08 0l-4.24-4.5a.75.75 0 0 1 .02-1.06Z" clip-rule="evenodd" /></svg>
            </summary>
            <div class="mt-3 space-y-2" data-level="${l.id}">
              ${l.topics.map((t, i) => {
      const id = uid(l.id, i);
      const checked = !!state.done[id];
      if (hideDone && checked) return '';
      return `
                  <label class="flex items-start gap-3 rounded-xl bg-slate-950/40 ring-1 ring-white/10 px-3 py-2">
                    <input type="checkbox" class="mt-1 accent-indigo-500" data-topic-id="${id}" ${checked ? 'checked' : ''} />
                    <span class="text-sm text-slate-200 leading-6 ${checked ? 'line-through text-slate-400' : ''}">${escapeHtml(t)}</span>
                  </label>
                `;
    }).join('') || `<div class="text-sm text-slate-400">No topics to show (filtered).</div>`}
            </div>
          </details>

          <details class="mt-3 rounded-2xl bg-slate-900/35 ring-1 ring-white/10 p-3">
            <summary class="cursor-pointer flex items-center justify-between gap-3">
              <span class="text-sm font-semibold">Mini project ideas</span>
              <svg class="chev h-5 w-5 text-slate-300 transition-transform" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.24 4.5a.75.75 0 0 1-1.08 0l-4.24-4.5a.75.75 0 0 1 .02-1.06Z" clip-rule="evenodd" /></svg>
            </summary>
            <div class="mt-3 grid gap-2">
              ${l.projects.map(p => {
      return `
                  <div class="rounded-xl bg-slate-950/40 ring-1 ring-white/10 p-3">
                    <div class="font-semibold text-sm text-slate-100">${escapeHtml(p.name)}</div>
                    <ul class="mt-2 text-xs text-slate-300 list-disc pl-5 space-y-1">
                      ${p.features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}
                    </ul>
                  </div>
                `;
    }).join('')}
            </div>
          </details>
        `;

    col.appendChild(card);

    if (idx % 2 === 0) {
      container.appendChild(col);
      const spacer = document.createElement('div');
      spacer.className = 'hidden md:block';
      container.appendChild(spacer);
    } else {
      const spacer = document.createElement('div');
      spacer.className = 'hidden md:block';
      container.appendChild(spacer);
      container.appendChild(col);
    }

    wrap.appendChild(container);
  });

  // Attach checkbox listeners
  wrap.querySelectorAll('input[type="checkbox"][data-topic-id]').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const id = e.target.getAttribute('data-topic-id');
      state.done[id] = e.target.checked;
      saveState(state);
      updateProgressUI();
      renderTimeline(); // reflect strikethrough/hide
      renderProjects();
    });
  });
}

function levelStats(level) {
  const ids = level.topics.map((_, i) => uid(level.id, i));
  const done = ids.filter(id => !!state.done[id]).length;
  const pct = ids.length ? Math.round((done / ids.length) * 100) : 0;
  return { total: ids.length, done, pct };
}

function updateProgressUI() {
  const s = computeStats();
  setText('statTopics', String(s.total));
  setText('statDone', `${s.pct}%`);
  setText('overallPct', `${s.pct}%`);
  const bar = document.getElementById('overallBar');
  bar.style.width = `${s.pct}%`;

  // timetable estimates update if a plan exists
  updateEstimates();
}

function flattenTopics(includeMode) {
  const items = [];
  for (const l of ROADMAP) {
    l.topics.forEach((t, i) => {
      const id = uid(l.id, i);
      const done = !!state.done[id];
      if (includeMode === 'remaining' && done) return;
      items.push({ id, level: l.level, levelId: l.id, levelTitle: l.title, topic: t, done });
    });
  }
  return items;
}

function topicHoursByLevel(level) {
  // Rough beginner-friendly estimates (tweakable)
  const map = { 1: 2, 2: 2, 3: 3, 4: 4, 5: 4, 6: 5, 7: 3, 8: 3, 9: 2 };
  return map[level] || 3;
}

function updateEstimates() {
  const includeMode = document.getElementById('includeMode').value;
  const hoursPerDay = Number(document.getElementById('hoursPerDay').value || 0);
  const daysPerWeek = Number(document.getElementById('daysPerWeek').value || 0);

  const items = flattenTopics(includeMode);
  const totalHours = items.reduce((sum, it) => sum + topicHoursByLevel(it.level), 0);
  setText('estHours', totalHours ? `${totalHours.toFixed(0)} h` : '—');

  const weekly = hoursPerDay * daysPerWeek;
  const weeks = (weekly > 0) ? (totalHours / weekly) : 0;
  setText('estWeeks', weekly > 0 && totalHours > 0 ? `${weeks.toFixed(1)} weeks` : '—');
}

function buildDayTemplate(style, hours) {
  const h = hours;
  const blocks = [];

  let theoryPct = 0.35, practicePct = 0.45, reviewPct = 0.20;
  if (style === 'practice') { theoryPct = 0.2; practicePct = 0.6; reviewPct = 0.2; }
  if (style === 'theory') { theoryPct = 0.5; practicePct = 0.3; reviewPct = 0.2; }

  const theory = Math.max(0.25, h * theoryPct);
  const practice = Math.max(0.25, h * practicePct);
  const review = Math.max(0.25, h * reviewPct);

  const total = theory + practice + review;
  const scale = h / total;

  function r(x) {
    const v = Math.round(x * scale * 10) / 10;
    return v;
  }

  blocks.push({ label: 'Learn (concepts)', hours: r(theory) });
  blocks.push({ label: 'Practice (code)', hours: r(practice) });
  blocks.push({ label: 'Review (notes + flashcards)', hours: r(review) });

  // Ensure sum is close; adjust last block
  const sum = blocks.reduce((s, b) => s + b.hours, 0);
  const diff = Math.round((h - sum) * 10) / 10;
  if (Math.abs(diff) >= 0.1) blocks[blocks.length - 1].hours = Math.max(0.1, Math.round((blocks[blocks.length - 1].hours + diff) * 10) / 10);

  return blocks;
}

function generatePlan() {
  const hoursPerDay = Number(document.getElementById('hoursPerDay').value);
  const daysPerWeek = Number(document.getElementById('daysPerWeek').value);
  const style = document.getElementById('sessionStyle').value;
  const includeMode = document.getElementById('includeMode').value;

  if (!hoursPerDay || hoursPerDay <= 0) {
    toastPlan('Set a valid hours/day value.');
    return;
  }
  if (!daysPerWeek || daysPerWeek <= 0 || daysPerWeek > 7) {
    toastPlan('Set days/week between 1 and 7.');
    return;
  }

  const topics = flattenTopics(includeMode);
  if (topics.length === 0) {
    toastPlan('No topics available for the selected mode.');
    return;
  }

  // Pick a slice for an example week based on hours capacity
  const capacity = hoursPerDay * daysPerWeek;
  // Approx: assume each day covers ~2 topics when short, else 3
  const approxTopicsPerDay = hoursPerDay <= 1.5 ? 1 : (hoursPerDay <= 2.5 ? 2 : 3);
  const weekCount = approxTopicsPerDay * daysPerWeek;
  const weekTopics = topics.slice(0, Math.min(weekCount, topics.length));

  const plan = [];
  for (let d = 0; d < daysPerWeek; d++) {
    const dayTopics = weekTopics.slice(d * approxTopicsPerDay, (d + 1) * approxTopicsPerDay);
    plan.push({
      day: d + 1,
      hours: hoursPerDay,
      blocks: buildDayTemplate(style, hoursPerDay),
      topics: dayTopics
    });
  }

  const out = document.getElementById('planOut');
  out.innerHTML = '';
  plan.forEach(p => {
    const card = document.createElement('div');
    card.className = 'rounded-2xl bg-slate-900/40 ring-1 ring-white/10 p-4';
    card.innerHTML = `
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="font-semibold">Day ${p.day}</div>
              <div class="text-xs text-slate-400">${p.hours} hours • ${styleLabel(style)}</div>
            </div>
            <div class="text-xs text-slate-400">Focus: ${p.topics[0] ? `Level ${p.topics[0].level}` : '—'}</div>
          </div>
          <div class="mt-3 grid sm:grid-cols-3 gap-2">
            ${p.blocks.map(b => `
              <div class="rounded-xl bg-slate-950/50 ring-1 ring-white/10 p-3">
                <div class="text-xs text-slate-400">${escapeHtml(b.label)}</div>
                <div class="mt-1 text-sm font-semibold tabular-nums">${b.hours}h</div>
              </div>
            `).join('')}
          </div>
          <div class="mt-3">
            <div class="text-xs text-slate-400">Topics</div>
            <ul class="mt-1 text-sm text-slate-200 list-disc pl-5 space-y-1">
              ${p.topics.length ? p.topics.map(t => `<li><span class="text-slate-400">[L${t.level}]</span> ${escapeHtml(t.topic)}</li>`).join('') : '<li class="text-slate-400">No topics assigned (increase days/week or regenerate).</li>'}
            </ul>
          </div>
        `;
    out.appendChild(card);
  });

  // Save last generated plan as text snapshot for copy/download
  window.__lastPlanText = planToText(plan, { hoursPerDay, daysPerWeek, style, includeMode });
  updateEstimates();
}

function styleLabel(style) {
  if (style === 'practice') return 'Practice-heavy';
  if (style === 'theory') return 'Theory-heavy';
  return 'Balanced';
}

function planToText(plan, meta) {
  const lines = [];
  lines.push('Frontend Developer Roadmap — Daily Study Timetable');
  lines.push(`Settings: ${meta.hoursPerDay}h/day, ${meta.daysPerWeek} days/week, ${styleLabel(meta.style)}, include=${meta.includeMode}`);
  lines.push('');
  for (const p of plan) {
    lines.push(`Day ${p.day} (${p.hours}h)`);
    for (const b of p.blocks) {
      lines.push(`  - ${b.label}: ${b.hours}h`);
    }
    lines.push('  Topics:');
    if (p.topics.length) {
      for (const t of p.topics) {
        lines.push(`    • [L${t.level}] ${t.topic}`);
      }
    } else {
      lines.push('    • (none)');
    }
    lines.push('');
  }
  return lines.join('\n');
}

function toastPlan(msg) {
  const out = document.getElementById('planOut');
  out.innerHTML = `
        <div class="rounded-2xl bg-rose-500/10 ring-1 ring-rose-400/20 p-4">
          <div class="font-semibold">Can’t generate plan</div>
          <div class="mt-1 text-sm text-slate-300">${escapeHtml(msg)}</div>
        </div>
      `;
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function renderProjects() {
  const grid = document.getElementById('projectGrid');
  const filter = document.getElementById('projectFilter').value;
  const q = (document.getElementById('projectSearch').value || '').trim().toLowerCase();

  const projects = [];
  for (const l of ROADMAP) {
    for (const p of l.projects) {
      projects.push({ levelId: l.id, level: l.level, levelTitle: l.title, ...p });
    }
  }

  const filtered = projects.filter(p => {
    if (filter !== 'all' && p.levelId !== filter) return false;
    if (q) {
      const hay = `${p.name} ${p.levelTitle} ${(p.features || []).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  grid.innerHTML = '';
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="sm:col-span-2 lg:col-span-3 rounded-2xl bg-white/5 ring-1 ring-white/10 p-5 text-slate-300">No projects found. Try clearing filters.</div>`;
    return;
  }

  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'rounded-2xl bg-white/5 ring-1 ring-white/10 p-4 md:p-5 shadow-soft';
    card.innerHTML = `
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="inline-flex items-center px-2.5 py-1 rounded-full text-xs ring-1 ${badgeForLevel(p.level)}">Level ${p.level}</div>
              <div class="mt-2 text-lg font-semibold">${escapeHtml(p.name)}</div>
              <div class="text-sm text-slate-400 mt-1">Best after: ${escapeHtml(p.levelTitle)}</div>
            </div>
            <button class="btnCopyIdea px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 ring-1 ring-white/10 text-sm focus-ring" data-copy="${escapeHtml(p.name)}">Copy</button>
          </div>
          <div class="mt-3">
            <div class="text-xs text-slate-400">Feature checklist</div>
            <ul class="mt-2 text-sm text-slate-200 list-disc pl-5 space-y-1">
              ${(p.features || []).map(f => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
          </div>
          <details class="mt-3 rounded-2xl bg-slate-900/35 ring-1 ring-white/10 p-3">
            <summary class="cursor-pointer flex items-center justify-between gap-3">
              <span class="text-sm font-semibold">Starter code ideas</span>
              <svg class="chev h-5 w-5 text-slate-300 transition-transform" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.24 4.5a.75.75 0 0 1-1.08 0l-4.24-4.5a.75.75 0 0 1 .02-1.06Z" clip-rule="evenodd" /></svg>
            </summary>
            <div class="mt-3 text-xs text-slate-300 space-y-2">
              ${starterIdeasFor(p.name).map(x => `<div class="rounded-xl bg-slate-950/50 ring-1 ring-white/10 p-3"><div class="font-semibold text-slate-200">${escapeHtml(x.title)}</div><div class="mt-1 text-slate-300">${escapeHtml(x.desc)}</div></div>`).join('')}
            </div>
          </details>
        `;
    grid.appendChild(card);
  });

  grid.querySelectorAll('.btnCopyIdea').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const name = e.currentTarget.getAttribute('data-copy');
      await navigator.clipboard.writeText(name);
      e.currentTarget.textContent = 'Copied';
      setTimeout(() => e.currentTarget.textContent = 'Copy', 900);
    });
  });
}

function starterIdeasFor(name) {
  const n = name.toLowerCase();
  if (n.includes('to‑do') || n.includes('to-do')) {
    return [
      { title: 'Data model', desc: 'Array of {id, text, done, createdAt}. Store in LocalStorage as JSON.' },
      { title: 'UI components', desc: 'Input row, list item, filter tabs (All/Active/Done), clear completed.' },
      { title: 'Edge cases', desc: 'Empty input, duplicate tasks, edit mode, persist filters.' }
    ];
  }
  if (n.includes('calculator')) {
    return [
      { title: 'State', desc: 'Keep currentValue, previousValue, operator. Render display from state.' },
      { title: 'Input handling', desc: 'Button clicks + keyboard events (Enter, Backspace, Escape).' },
      { title: 'Validation', desc: 'Prevent multiple decimals, handle divide-by-zero gracefully.' }
    ];
  }
  if (n.includes('weather')) {
    return [
      { title: 'API flow', desc: 'Fetch by city → show loading spinner → render result → handle errors.' },
      { title: 'UX', desc: 'Recent searches, unit toggle (C/F), offline message if fetch fails.' },
      { title: 'Security', desc: 'Store API keys in env vars (when using Vite/React) not in source.' }
    ];
  }
  if (n.includes('portfolio')) {
    return [
      { title: 'Content', desc: 'A JSON file for projects; map/render cards so updating is easy.' },
      { title: 'Sections', desc: 'Hero, skills, projects, testimonials, contact. Add smooth scrolling.' },
      { title: 'SEO', desc: 'Meaningful title/description, semantic headings, alt text, OpenGraph.' }
    ];
  }
  if (n.includes('dashboard')) {
    return [
      { title: 'Layout', desc: 'Sidebar + topbar + responsive content grid. Use CSS grid for panels.' },
      { title: 'Data', desc: 'Mock API JSON first, then swap to real fetch. Add loading states.' },
      { title: 'Components', desc: 'Reusable cards, table, filters, pagination. Consider chart library.' }
    ];
  }
  return [
    { title: 'MVP first', desc: 'Define a minimal feature set you can finish in 1–2 days, then iterate.' },
    { title: 'UI states', desc: 'Design loading, empty, error states. These make projects feel professional.' },
    { title: 'Deploy', desc: 'Ship a live link early (Netlify/Vercel/GitHub Pages) and keep improving.' }
  ];
}

function exportJSON() {
  const payload = { done: state.done, exportedAt: new Date().toISOString() };
  downloadText('frontend-roadmap-progress.json', JSON.stringify(payload, null, 2));
}

function importJSON() {
  const box = document.getElementById('importBox');
  const msg = document.getElementById('importMsg');
  msg.textContent = '';
  try {
    const parsed = JSON.parse(box.value);
    if (!parsed || typeof parsed !== 'object' || typeof parsed.done !== 'object') {
      msg.textContent = 'Invalid format. Expected {"done":{...}}';
      return;
    }
    state.done = parsed.done || {};
    saveState(state);
    msg.textContent = 'Imported successfully.';
    updateProgressUI();
    renderTimeline();
    renderProjects();
  } catch (e) {
    msg.textContent = 'Could not parse JSON. Check formatting.';
  }
}

function resetAll() {
  localStorage.removeItem(STORAGE_KEY);
  state.done = {};
  updateProgressUI();
  renderTimeline();
  renderProjects();
  toastPlan('Progress reset. Generate a new plan when ready.');
}

function setAll(checked) {
  for (const id of allTopicIds()) state.done[id] = checked;
  saveState(state);
  updateProgressUI();
  renderTimeline();
  renderProjects();
}

function wireUI() {
  document.getElementById('levelFilter').addEventListener('change', renderTimeline);
  document.getElementById('toggleDone').addEventListener('change', renderTimeline);

  ['hoursPerDay', 'daysPerWeek', 'sessionStyle', 'includeMode'].forEach(id => {
    document.getElementById(id).addEventListener('input', updateEstimates);
    document.getElementById(id).addEventListener('change', updateEstimates);
  });

  document.getElementById('btnGenerate').addEventListener('click', generatePlan);
  document.getElementById('btnCopy').addEventListener('click', async () => {
    const text = window.__lastPlanText || '';
    if (!text) { toastPlan('Generate a timetable first.'); return; }
    await navigator.clipboard.writeText(text);
    toastPlan('Copied timetable to clipboard. Generate again to see the plan.');
    generatePlan();
  });
  document.getElementById('btnDownload').addEventListener('click', () => {
    const text = window.__lastPlanText || '';
    if (!text) { toastPlan('Generate a timetable first.'); return; }
    downloadText('daily-study-timetable.txt', text);
  });

  document.getElementById('projectFilter').addEventListener('change', renderProjects);
  document.getElementById('projectSearch').addEventListener('input', renderProjects);

  document.getElementById('btnExport').addEventListener('click', exportJSON);
  document.getElementById('btnImport').addEventListener('click', importJSON);
  document.getElementById('btnClearImport').addEventListener('click', () => {
    document.getElementById('importBox').value = '';
    document.getElementById('importMsg').textContent = '';
  });

  document.getElementById('btnReset').addEventListener('click', resetAll);
  document.getElementById('btnCheckAll').addEventListener('click', () => setAll(true));
  document.getElementById('btnUncheckAll').addEventListener('click', () => setAll(false));

  // Export button visibility when Clipboard API not available
  if (!('download' in document.createElement('a'))) {
    document.getElementById('btnExport').classList.add('hidden');
  }
}

function init() {
  renderFilters();
  updateProgressUI();
  renderTimeline();
  renderProjects();
  updateEstimates();
  toastPlan('Click “Generate timetable” to create your daily plan.');
  wireUI();
}

init();
