/* Supabase connection. Both values are public by design: the database only lets signed-in team members in. */
const SUPABASE_URL = 'https://lfreyywzczqxvukjscyf.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_o5zZ84A4iunvzYC4Lejn7Q_4IShm3Sk';

const I = {
  check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"/></svg>',
  home: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M5.5 8.2l1.8 1.8 3.3-3.6"/></svg>',
  tpl: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1" stroke-dasharray="2 1.5"/></svg>',
  plug: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 9.5l3-3M7 4.5l1-1a2.5 2.5 0 013.5 3.5l-1 1M9 11.5l-1 1A2.5 2.5 0 014.5 9l1-1"/></svg>',
  plus: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>',
  list: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5.5 4h8M5.5 8h8M5.5 12h8"/><circle cx="2.5" cy="4" r=".6" fill="currentColor"/><circle cx="2.5" cy="8" r=".6" fill="currentColor"/><circle cx="2.5" cy="12" r=".6" fill="currentColor"/></svg>',
  board: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="2" y="2.5" width="3.4" height="11" rx="1"/><rect x="6.3" y="2.5" width="3.4" height="7" rx="1"/><rect x="10.6" y="2.5" width="3.4" height="9" rx="1"/></svg>',
  x: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
  menu: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11"/></svg>',
  sub: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3v6a2 2 0 002 2h6M10 9l2 2-2 2"/></svg>',
  save: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5"/><path d="M5 2.5v4h6v-4"/></svg>',
  info: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="6.2"/><path d="M8 7.2v4M8 4.9v.1"/></svg>',
  send: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 8h9M8.5 4.5L12 8l-3.5 3.5"/><path d="M14 3v10"/></svg>',
  globe: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c1.8 1.7 2.6 3.7 2.6 6S9.8 12.3 8 14C6.2 12.3 5.4 10.3 5.4 8S6.2 3.7 8 2z"/></svg>',
  ext: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h4v4M13 3L7.5 8.5M11 9.5V13H3V5h3.5"/></svg>',
  note: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2.5h7l3 3v8H3z"/><path d="M5.5 7h5M5.5 9.5h5M5.5 12h3"/></svg>',
  logo: '<svg viewBox="0 0 16 16" fill="none" stroke="var(--on-accent)" stroke-width="2" stroke-linecap="round"><path d="M3 5h7M3 8h10M3 11h5"/></svg>'
};
const STATUSES = [['todo', 'To do'], ['doing', 'In progress'], ['done', 'Done']];
const STATUS_NAME = Object.fromEntries(STATUSES);
const COLORS = ['#2E6A4E', '#35689E', '#A85E14', '#8A4F9E', '#B23838', '#2F8A8A'];
const LOCAL_KEY = 'tasklane-local-v2';
/* Site reviews: the checks every client website gets, and the four results a check can have. */
const CHECKS = [
  ['security', 'Security', 'SSL, malware, admin users, logins'],
  ['functionality', 'Functionality', 'All pages, links, forms, menus, mobile'],
  ['analytics', 'Analytics', 'Working and connected to Search Console'],
  ['plugins', 'Plugins', 'All updated, unused ones deleted'],
  ['seo', 'SEO review', 'Titles, sitemap, indexing, broken links'],
  ['backups', 'Backups', 'Backups running and restorable'],
  ['speed', 'Site speed', 'Pages load in 3 seconds or less'],
  ['footer', 'Footer and legal', 'Copyright year, privacy and cookie policy']
];
const CHECK_NAME = Object.fromEntries(CHECKS.map(c => [c[0], c[1]]));
const RESULTS = [['good', '✅', 'Good'], ['work', '⚠️', 'Needs work'], ['problem', '❌', 'Problem'], ['na', '➖', 'Not needed for this site'], ['', '⏳', 'Not checked yet']];
const RESULT = Object.fromEntries(RESULTS.map(r => [r[0], { icon: r[1], name: r[2] }]));
const SCHEDULES = [['weekly', 'Weekly'], ['quarterly', 'Quarterly']];
const RENEWALS = [['domain', 'Domain'], ['hosting', 'Hosting'], ['ssl', 'SSL']];

const uid = () => crypto.randomUUID();
const pad = n => String(n).padStart(2, '0');
function dayStr(offset) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + offset); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function dayDiff(s) { if (!s) return null; const [y, m, d] = s.split('-').map(Number); const t = new Date(); t.setHours(12, 0, 0, 0); return Math.round((new Date(y, m - 1, d, 12) - t) / 864e5); }
function dueLabel(s) {
  const n = dayDiff(s); if (n === null) return '';
  if (n === 0) return 'Today'; if (n === 1) return 'Tomorrow'; if (n === -1) return 'Yesterday';
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}
/* Notes: a template line like "Check sitemap. Tip: use Yoast" keeps the tip as the item's note. */
function splitNote(line) { const m = line.match(/^(.*?)\s*\b((?:Tip|Note)s?:\s*.*)$/i); return m && m[1] ? { title: m[1].replace(/[\s.]+$/, '') || m[1], note: m[2] } : { title: line, note: '' }; }
const tplSub = s => typeof s === 'string' ? { title: s, note: '' } : { title: s.title || '', note: s.note || '' };
const hasNote = t => !!(t.desc && t.desc.trim()) || t.subtasks.some(s => s.note && s.note.trim());
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Data ---------- */
const configured = /^https:\/\//.test(SUPABASE_URL) && SUPABASE_ANON_KEY.length > 40;
const db = configured && window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
let ME = null;
let S = { people: [], projects: [], tasks: [], templates: [], workspaces: [], sites: null };
// Website and developer settings stay in this browser until they are wired to the server.
let L;
try { L = JSON.parse(localStorage.getItem(LOCAL_KEY)) || null; } catch (e) { L = null; }
if (!L) L = { webhooks: [], apiKey: 'tl_live_' + Math.random().toString(36).slice(2, 14), widget: { projectId: '', title: 'Request a website change', color: '#2E6A4E' } };
const ui = { view: 'home', projectId: null, mode: 'list', openTask: null, openSite: null, armDelete: false, sideOpen: false, log: [], syncError: '', siteFilter: { status: '', seo: '', reviewer: '', schedule: '' } };
try { Object.assign(ui, JSON.parse(localStorage.getItem(LOCAL_KEY + '-ui')) || {}); } catch (e) {}

const fromProject = r => ({ id: r.id, name: r.name, color: r.color, desc: r.description || '', workspaceId: r.workspace_id || '', owner: r.owner || '' });
// workspace_id is only sent once the workspaces database update has been run
const withWs = (row, id) => S.workspaces.length ? { ...row, workspace_id: id || null } : row;
// owner is only sent once the email alerts database update has been run
const toProject = p => withWs({ id: p.id, name: p.name, color: p.color, description: p.desc || '', ...(S.alerts ? { owner: p.owner || null } : {}) }, p.workspaceId);
const fromTask = r => ({ id: r.id, projectId: r.project_id || '', workspaceId: r.workspace_id || '', createdBy: r.created_by || '', title: r.title, status: r.status, priority: r.priority, assignee: r.assignee || '', due: r.due || '', desc: r.description || '', subtasks: r.subtasks || [], created: r.created_at, siteId: r.site_id || '', siteCheck: r.site_check || '' });
// site_id is only sent once the site reviews database update has been run
const toTask = t => withWs({ id: t.id, project_id: t.projectId || null, title: t.title, status: t.status, priority: t.priority, assignee: t.assignee || null, due: t.due || null, description: t.desc || '', subtasks: t.subtasks, ...(S.sites ? { site_id: t.siteId || null, site_check: t.siteCheck || null } : {}) }, t.workspaceId);
const fromSite = r => ({ id: r.id, workspaceId: r.workspace_id || '', code: r.code, name: r.name || '', url: r.url || '', seo: !!r.seo_client, checks: r.checks || {}, plugins: r.plugin_count ?? '',
  reviewedOn: r.reviewed_on || '', reviewer: r.reviewer || '', notes: r.notes || '', domain: r.domain_renewal || '', hosting: r.hosting_renewal || '', ssl: r.ssl_renewal || '', seoIssues: r.seo_issues || 0, upsell: !!r.upsell, schedule: r.schedule || 'quarterly' });
const toSite = s => withWs({ id: s.id, code: s.code, name: s.name, url: s.url, seo_client: s.seo, checks: s.checks, plugin_count: s.plugins === '' ? null : Number(s.plugins),
  reviewed_on: s.reviewedOn || null, reviewer: s.reviewer || null, notes: s.notes, domain_renewal: s.domain || null, hosting_renewal: s.hosting || null, ssl_renewal: s.ssl || null, seo_issues: Number(s.seoIssues) || 0, upsell: s.upsell, schedule: s.schedule || 'quarterly' }, s.workspaceId);
const fromTemplate = r => ({ id: r.id, name: r.name, desc: r.description || '', tasks: r.tasks || [], workspaceId: r.workspace_id || '' });
const toTemplate = t => withWs({ id: t.id, name: t.name, description: t.desc || '', tasks: t.tasks }, t.workspaceId);
const fromPerson = r => ({ id: r.id, name: r.name || r.email || 'Teammate', color: r.color, email: r.email, alerts: r.email_alerts !== false });

async function loadAll() {
  const [pe, pr, ta, te] = await Promise.all([
    db.from('profiles').select('*').order('name'),
    db.from('projects').select('*').order('created_at'),
    db.from('tasks').select('*').order('created_at'),
    db.from('templates').select('*').order('created_at')
  ]);
  const err = pe.error || pr.error || ta.error || te.error;
  if (err) throw err;
  const ws = await db.from('workspaces').select('*').order('position').order('created_at');
  if (ws.error) console.warn('Workspaces not set up yet', ws.error.message);
  const si = await db.from('client_sites').select('*').order('code');
  if (si.error) console.warn('Site reviews not set up yet', si.error.message);
  S = { people: pe.data.map(fromPerson), projects: pr.data.map(fromProject), tasks: ta.data.map(fromTask), templates: te.data.map(fromTemplate),
    workspaces: ws.error ? [] : ws.data.map(r => ({ id: r.id, name: r.name, color: r.color })),
    alerts: pe.data.some(r => 'email_alerts' in r), sites: si.error ? null : si.data.map(fromSite) };
  if (S.workspaces.length && !S.workspaces.some(w => w.id === ui.workspace)) ui.workspace = S.workspaces[0].id;
}
function syncFailed(error) {
  console.error(error);
  if (error && error.code === '23502' && /project_id/.test(error.message || '')) {
    ui.syncError = 'Tasks without a project need a one-time database update.';
    toast('Ask your Tasklane admin to run the database update for tasks without a project.');
    return render();
  }
  ui.syncError = 'Last change was not saved. Check your connection and refresh.';
  toast("That change wasn't saved. Check your internet connection, then refresh the page.");
  render();
}
async function run(q) { const { error } = await q; if (error) syncFailed(error); else if (ui.syncError) { ui.syncError = ''; renderSide(); } }
const saveTask = t => run(db.from('tasks').upsert(toTask(t)));
const removeTask = id => run(db.from('tasks').delete().eq('id', id));
const saveTemplate = t => run(db.from('templates').upsert(toTemplate(t)));
const removeTemplate = id => run(db.from('templates').delete().eq('id', id));
const saveSite = s => run(db.from('client_sites').upsert(toSite(s)));

// Other people's changes arrive live; refresh quietly, but never while someone is typing.
let reloadTimer, renderWhenIdle = false;
function scheduleReload() {
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(async () => {
    try { await loadAll(); } catch (e) { return; }
    if (isTyping()) renderWhenIdle = true; else render();
  }, 400);
}
function isTyping() { const a = document.activeElement; return a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && !['checkbox', 'radio', 'button', 'submit'].includes(a.type))); }
document.addEventListener('focusout', () => setTimeout(() => { if (renderWhenIdle && !isTyping()) { renderWhenIdle = false; render(); } }, 0));

function saveLocal() {
  try { localStorage.setItem(LOCAL_KEY, JSON.stringify(L)); localStorage.setItem(LOCAL_KEY + '-ui', JSON.stringify({ view: ui.view, projectId: ui.projectId, mode: ui.mode, workspace: ui.workspace, siteFilter: ui.siteFilter })); } catch (e) {}
}
const person = id => S.people.find(p => p.id === id);
const project = id => S.projects.find(p => p.id === id);
const task = id => S.tasks.find(t => t.id === id);
/* Workspaces: each business sees only its own projects, tasks and templates. */
const curWs = () => S.workspaces.find(w => w.id === ui.workspace);
const taskWs = t => project(t.projectId)?.workspaceId || t.workspaceId;
const inWs = id => !S.workspaces.length || id === ui.workspace;
const wsProjects = () => S.projects.filter(p => inWs(p.workspaceId));
const wsTasks = () => S.tasks.filter(t => inWs(taskWs(t)));
const wsTemplates = () => S.templates.filter(t => !t.workspaceId || inWs(t.workspaceId));
const site = id => (S.sites || []).find(s => s.id === id);
const wsSites = () => (S.sites || []).filter(s => inWs(s.workspaceId));
const initials = n => n.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';
function avatar(id) { const p = person(id); return p ? `<span class="avatar" style="background:${esc(p.color)}" title="${esc(p.name)}">${esc(initials(p.name))}</span>` : '<span class="avatar none" title="Unassigned">?</span>'; }
function dueHtml(t) {
  if (!t.due) return '<span class="due"></span>';
  const n = dayDiff(t.due); const cls = t.status !== 'done' && n < 0 ? 'overdue' : t.status !== 'done' && n <= 1 ? 'soon' : '';
  return `<span class="due ${cls}">${dueLabel(t.due)}</span>`;
}
function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 3200); }
function notify(event, t) {
  L.webhooks.filter(w => w.event === event || w.event === 'all').forEach(w => {
    ui.log.unshift(`${new Date().toLocaleTimeString()}  POST ${w.url}\n${JSON.stringify({ event, task: { id: t.id, title: t.title, status: t.status, project: project(t.projectId)?.name } })}`);
  });
}

/* ---------- Sign in ---------- */
function gate(html) {
  document.getElementById('app').hidden = true;
  const g = document.getElementById('gate'); g.hidden = false; g.innerHTML = `<div class="gate-card"><div class="brand"><span class="brand-mark">${I.logo}</span>Tasklane</div>${html}</div>`;
}
function showSignIn(error = '') {
  gate(`<h1>Sign in</h1><p>Use the email and password your Tasklane admin gave you.</p>
    ${error ? `<div class="gate-error" role="alert">${esc(error)}</div>` : ''}
    <form class="form-grid" data-form="signin" style="gap:12px">
      <div class="form-grid"><label for="si-email">Email</label><input class="field" id="si-email" name="email" type="email" autocomplete="username" required></div>
      <div class="form-grid"><label for="si-pass">Password</label><input class="field" id="si-pass" name="password" type="password" autocomplete="current-password" required></div>
      <button class="btn primary" id="si-btn">Sign in</button>
    </form>
    <p class="hint">Forgot your password? Ask your Tasklane admin to reset it.</p>`);
  document.getElementById('si-email').focus();
}
async function start(session) {
  ME = session.user.id;
  gate('<p>Loading your team’s tasks…</p>');
  try { await loadAll(); } catch (e) { console.error(e); gate(`<h1>Can’t load tasks</h1><div class="gate-error">${esc(e.message || e)}</div><p>If this is a new setup, run the database setup in Supabase first. Otherwise refresh the page.</p><button class="btn" data-act="sign-out">Sign out</button>`); return; }
  if (!person(ME)) S.people.push({ id: ME, name: session.user.email, color: COLORS[0], email: session.user.email });
  if (ui.view === 'project' && !project(ui.projectId)) ui.view = 'home';
  document.getElementById('gate').hidden = true; document.getElementById('app').hidden = false;
  render();
  db.channel('tasklane').on('postgres_changes', { event: '*', schema: 'public' }, scheduleReload).subscribe();
}

/* ---------- Sidebar ---------- */
function renderSide() {
  const open = wsTasks().filter(t => t.assignee === ME && t.status !== 'done').length;
  const me = person(ME);
  const nav = (view, icon, label, extra = '') => `<button class="nav-item ${ui.view === view ? 'active' : ''}" data-act="go" data-view="${view}">${icon}<span>${label}</span>${extra}</button>`;
  document.getElementById('side').className = 'side' + (ui.sideOpen ? ' open' : '');
  document.getElementById('side').innerHTML = `
    <div class="brand"><span class="brand-mark" style="${curWs() ? `background:${esc(curWs().color)}` : ''}">${I.logo}</span>Tasklane</div>
    ${S.workspaces.length > 1 ? `<div class="ws-switch" role="tablist" aria-label="Business">${S.workspaces.map(w => {
      const n = S.tasks.filter(t => taskWs(t) === w.id && t.assignee === ME && t.status !== 'done').length;
      return `<button class="ws-tab ${w.id === ui.workspace ? 'on' : ''}" role="tab" aria-selected="${w.id === ui.workspace}" data-act="ws" data-id="${w.id}" style="--ws:${esc(w.color)}"><span class="dot"></span><span class="ws-name">${esc(w.name)}</span>${n ? `<span class="ws-n">${n}</span>` : ''}</button>`;
    }).join('')}</div>` : ''}
    <nav class="nav">
      ${nav('home', I.home, 'My tasks', `<span class="count">${open}</span>`)}
      ${nav('assigned', I.send, 'Assigned by me', `<span class="count">${wsTasks().filter(t => t.createdBy === ME && t.assignee !== ME && t.status !== 'done').length}</span>`)}
      ${nav('sites', I.globe, 'Site reviews', S.sites && wsSites().some(x => siteState(x) === 'problem') ? `<span class="count bad" title="Sites with problems">${wsSites().filter(x => siteState(x) === 'problem').length}</span>` : '')}
      ${nav('templates', I.tpl, 'Templates')}
      ${nav('connect', I.plug, 'Connect website')}
    </nav>
    <nav class="nav">
      <div class="nav-label">Projects <button class="icon-btn" data-act="new-project" title="New project" aria-label="New project">${I.plus}</button></div>
      ${wsProjects().map(p => `<button class="nav-item ${ui.view === 'project' && ui.projectId === p.id ? 'active' : ''}" data-act="open-project" data-id="${p.id}">
        <span class="dot" style="background:${esc(p.color)}"></span><span>${esc(p.name)}</span><span class="count">${S.tasks.filter(t => t.projectId === p.id && t.status !== 'done').length}</span></button>`).join('')}
      ${wsProjects().length ? '' : '<p class="hint" style="padding:0 8px">No projects yet.</p>'}
    </nav>
    <div class="side-foot">
      ${ui.syncError ? `<span class="sync err">${esc(ui.syncError)}</span>` : '<span class="sync">Saved for your whole team</span>'}
      <div class="me-row">${avatar(ME)}<b>${esc(me?.name || '')}</b></div>
      <div class="links"><button class="link-btn" data-act="edit-me">Edit my profile</button><button class="link-btn" data-act="sign-out">Sign out</button></div>
    </div>`;
}

/* ---------- Main ---------- */
function header(title, sub, actions = '', tabs = '') {
  return `<div class="top ${tabs ? '' : 'no-tabs'}"><div class="top-row">
    <button class="icon-btn menu-btn" data-act="menu" aria-label="Open menu">${I.menu}</button>
    <div style="min-width:0"><h1>${title}</h1>${sub ? `<p class="top-sub">${sub}</p>` : ''}</div>
    <div class="top-actions">${actions}</div></div>${tabs}</div>`;
}
function rowHtml(t, showProject) {
  const done = t.subtasks.filter(s => s.done).length; const p = project(t.projectId);
  return `<div class="row ${t.status === 'done' ? 'is-done' : ''} ${ui.openTask === t.id ? 'selected' : ''}" data-act="open-task" data-id="${t.id}">
    <button class="check ${t.status === 'done' ? 'on' : ''}" data-act="toggle" data-id="${t.id}" aria-label="Mark complete">${I.check}</button>
    <div class="row-title"><span class="t">${esc(t.title)}</span>
      ${t.subtasks.length ? `<span class="meta-sub">${I.sub}${done}/${t.subtasks.length}</span>` : ''}
      ${hasNote(t) ? `<span class="meta-sub" title="Has notes">${I.note}</span>` : ''}
      ${showProject && p ? `<span class="proj-chip"><span class="dot" style="background:${esc(p.color)}"></span>${esc(p.name)}</span>` : ''}
      ${t.siteId && site(t.siteId) ? `<span class="proj-chip site-chip">${I.globe}${esc(site(t.siteId).code)}</span>` : ''}
      ${showProject && t.createdBy && t.createdBy !== ME && person(t.createdBy) && t.assignee === ME ? `<span class="proj-chip">from ${esc(person(t.createdBy).name.split(' ')[0])}</span>` : ''}</div>
    <div class="row-meta">${t.priority !== 'low' && t.status !== 'done' ? `<span class="chip ${t.priority}">${t.priority === 'high' ? 'High' : 'Medium'}</span>` : ''}
      ${showProject ? `<span class="chip ${t.status}">${STATUS_NAME[t.status]}</span>` : ''}${avatar(t.assignee)}${dueHtml(t)}</div>
  </div>`;
}
const byDue = (a, b) => (a.due || '9999') < (b.due || '9999') ? -1 : (a.due || '9999') > (b.due || '9999') ? 1 : 0;

function renderHome() {
  const mine = wsTasks().filter(t => t.assignee === ME && t.status !== 'done').sort(byDue);
  const groups = [
    ['Overdue', mine.filter(t => t.due && dayDiff(t.due) < 0)],
    ['Today and tomorrow', mine.filter(t => t.due && dayDiff(t.due) >= 0 && dayDiff(t.due) <= 1)],
    ['Next 7 days', mine.filter(t => t.due && dayDiff(t.due) > 1 && dayDiff(t.due) <= 7)],
    ['Later', mine.filter(t => t.due && dayDiff(t.due) > 7)],
    ['No due date', mine.filter(t => !t.due)]
  ].filter(g => g[1].length);
  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  const empty = wsProjects().length
    ? '<div class="empty"><b>All clear</b>Nothing is assigned to you right now.</div>'
    : `<div class="empty"><b>Welcome to Tasklane</b><p style="margin:0 0 14px">Add a task, or start a project from a template.</p><button class="btn primary" data-act="new-task">${I.plus}Add task</button> <button class="btn" data-act="new-project">${I.plus}New project</button></div>`;
  return header('My tasks', `${curWs() ? esc(curWs().name) + ' · ' : ''}${today} · ${mine.length} open task${mine.length === 1 ? '' : 's'} assigned to you`, `<button class="btn" data-act="new-project">${I.plus}New project</button><button class="btn primary" data-act="new-task">${I.plus}Add task</button>`) +
    `<div class="content">${groups.length ? groups.map(([name, list]) => `<div class="section"><div class="section-head">${name}<span class="n">${list.length}</span></div>
      <div class="rows">${list.map(t => rowHtml(t, true)).join('')}</div></div>`).join('') : empty}</div>`;
}

function renderAssigned() {
  const mine = wsTasks().filter(t => t.createdBy === ME && t.assignee !== ME).sort(byDue);
  const groups = [['Open', mine.filter(t => t.status !== 'done')], ['Completed', mine.filter(t => t.status === 'done')]].filter(g => g[1].length);
  return header('Assigned by me', 'Tasks you created for other people, and where they stand.', `<button class="btn primary" data-act="new-task">${I.plus}Add task</button>`) +
    `<div class="content">${groups.length ? groups.map(([name, list]) => `<div class="section"><div class="section-head">${name}<span class="n">${list.length}</span></div>
      <div class="rows">${list.map(t => rowHtml(t, true)).join('')}</div></div>`).join('')
      : `<div class="empty"><b>Nothing assigned yet</b><p style="margin:0 0 14px">Tasks you create for teammates show up here, so you can see when they're done.</p><button class="btn primary" data-act="new-task">${I.plus}Add task</button></div>`}</div>`;
}

function renderProject() {
  const p = project(ui.projectId); const tasks = S.tasks.filter(t => t.projectId === p.id);
  const doneN = tasks.filter(t => t.status === 'done').length;
  const tabs = `<div class="tabs" role="tablist">
    <button class="tab ${ui.mode === 'list' ? 'active' : ''}" data-act="mode" data-mode="list">${I.list}List</button>
    <button class="tab ${ui.mode === 'board' ? 'active' : ''}" data-act="mode" data-mode="board">${I.board}Board</button></div>`;
  const actions = `<button class="btn sm danger ${ui.armDelete === p.id ? 'armed' : ''}" data-act="del-project" data-id="${p.id}">${ui.armDelete === p.id ? 'Click again to delete project' : 'Delete project'}</button><button class="btn" data-act="save-template">${I.save}Save as template</button><button class="btn primary" data-act="quick-add" data-status="todo">${I.plus}Add task</button>`;
  let body;
  if (ui.mode === 'list') {
    body = STATUSES.map(([key, name]) => {
      const list = tasks.filter(t => t.status === key).sort(byDue);
      return `<div class="section"><div class="section-head"><span class="chip ${key}">${name}</span><span class="n">${list.length}</span></div>
        <div class="rows">${list.map(t => rowHtml(t, false)).join('')}
        <form class="add-row" data-form="add" data-status="${key}">${I.plus}<input id="add-${key}" name="title" placeholder="Add a task to ${name.toLowerCase()}…" autocomplete="off"></form></div></div>`;
    }).join('');
  } else {
    body = `<div class="board-wrap"><div class="board">${STATUSES.map(([key, name]) => {
      const list = tasks.filter(t => t.status === key).sort(byDue);
      return `<div class="col" data-col="${key}"><div class="col-head"><span class="chip ${key}">${name}</span><span class="n">${list.length}</span></div>
        ${list.map(t => { const d = t.subtasks.filter(s => s.done).length; return `<div class="card ${t.status === 'done' ? 'is-done' : ''}" draggable="true" data-act="open-task" data-id="${t.id}">
          <div class="card-title">${esc(t.title)}</div>
          ${t.subtasks.length ? `<div class="progress" title="${d} of ${t.subtasks.length} subtasks done"><i style="width:${d / t.subtasks.length * 100}%"></i></div>` : ''}
          <div class="card-foot">${avatar(t.assignee)}${t.priority !== 'low' && t.status !== 'done' ? `<span class="chip ${t.priority}">${t.priority === 'high' ? 'High' : 'Medium'}</span>` : ''}${t.subtasks.length ? `<span class="meta-sub">${I.sub}${d}/${t.subtasks.length}</span>` : ''}${hasNote(t) ? `<span class="meta-sub" title="Has notes">${I.note}</span>` : ''}${dueHtml(t)}</div></div>`; }).join('')}
        <button class="col-add" data-act="quick-add" data-status="${key}">${I.plus}Add task</button></div>`;
    }).join('')}</div></div>`;
  }
  return header(`<span class="dot" style="background:${esc(p.color)}"></span>${esc(p.name)}`, `${p.owner && person(p.owner) ? `Owner: ${esc(person(p.owner).name)} · ` : ''}${esc(p.desc || '')}${p.desc ? ' · ' : ''}${doneN} of ${tasks.length} done`, actions, tabs) + `<div class="content">${body}</div>`;
}

function renderTemplates() {
  return header('Templates', 'Start a project with its tasks, subtasks and due dates already filled in.', `<button class="btn primary" data-act="new-template">${I.plus}New template</button>`) +
    `<div class="content">${wsTemplates().length ? `<div class="grid-cards">${wsTemplates().map(tp => `<div class="panel">
      <span class="tag">${tp.tasks.length} tasks${S.workspaces.length > 1 ? ` · ${tp.workspaceId ? esc(S.workspaces.find(w => w.id === tp.workspaceId)?.name || '') + ' only' : 'Both businesses'}` : ''}</span><h3>${esc(tp.name)}</h3><p>${esc(tp.desc || '')}</p>
      <ul class="tpl-tasks">${tp.tasks.slice(0, 4).map(t => `<li>${esc(t.title)}</li>`).join('')}${tp.tasks.length > 4 ? `<li class="more">and ${tp.tasks.length - 4} more</li>` : ''}</ul>
      <div class="panel-actions"><button class="btn primary sm" data-act="use-template" data-id="${tp.id}">Use template</button>
      <button class="btn sm danger ${ui.armDelete === tp.id ? 'armed' : ''}" data-act="del-template" data-id="${tp.id}">${ui.armDelete === tp.id ? 'Click again to delete' : 'Delete'}</button></div></div>`).join('')}</div>`
      : '<div class="empty"><b>No templates yet</b>Create one here, or open a project and choose Save as template.</div>'}</div>`;
}

function renderConnect() {
  const w = L.widget; const wp = wsProjects().find(p => p.id === w.projectId) || wsProjects()[0];
  const snippet = `<script src="https://app.your-tasklane.com/widget.js"\n  data-project="${wp ? wp.id : ''}"\n  data-title="${esc(w.title)}"\n  data-color="${w.color}" async><\/script>`;
  const curl = `curl https://app.your-tasklane.com/api/v1/tasks \\\n  -H "Authorization: Bearer ${L.apiKey}" \\\n  -d project=${wp ? wp.id : 'PROJECT_ID'} \\\n  -d title="Update pricing page" \\\n  -d due=${dayStr(7)}`;
  return header('Connect website', 'Let your website send requests in as tasks, and tell other tools when work changes.') + `<div class="content">
    <div class="notice">${I.info}<div>The example form below adds real tasks to your project, so you can see how requests will arrive. Placing it on an outside website, notifications and the API are the next things to switch on.</div></div>

    <section class="conn-section"><h2>Request form for your website</h2>
      <p class="hint">Paste one line of code on any page (WordPress, Webflow, Shopify, plain HTML). Visitors or clients fill in the form, and each request appears as a task in the project you pick.</p>
      ${wp ? `<div class="two">
        <div class="panel">
          <div class="form-grid"><label for="w-project">Send requests to</label>
            <select class="field" id="w-project" data-widget="projectId">${wsProjects().map(p => `<option value="${p.id}" ${p.id === wp.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div>
          <div class="form-grid"><label for="w-title">Form heading</label><input class="field" id="w-title" data-widget="title" value="${esc(w.title)}"></div>
          <div class="form-grid"><label>Button color</label><div class="swatches">${COLORS.map(c => `<button class="swatch ${c === w.color ? 'on' : ''}" style="background:${c}" data-act="w-color" data-color="${c}" aria-label="Color ${c}"></button>`).join('')}</div></div>
          <div class="form-grid"><label>Embed code</label><div class="code-wrap"><pre class="code" id="snippet">${esc(snippet)}</pre><button class="btn sm" data-act="copy" data-target="snippet">Copy</button></div></div>
        </div>
        <div class="site"><div class="site-bar"><i></i><i></i><i></i><span>yourclient.com/contact</span></div>
          <div class="site-body"><div class="fake-h"></div><div class="fake-p"></div><div class="fake-p" style="width:70%"></div>
            <form class="widget" data-form="widget">
              <h4>${esc(w.title)}</h4>
              <input class="field" id="wf-name" name="name" placeholder="Your name" required>
              <input class="field" id="wf-email" name="email" type="email" placeholder="Email">
              <textarea class="field" id="wf-msg" name="msg" placeholder="What would you like changed?" required style="min-height:70px"></textarea>
              <button type="submit" style="background:${w.color}">Send request</button>
            </form></div></div>
      </div>` : '<div class="empty"><b>Create a project first</b>Requests need a project to land in.</div>'}
    </section>

    <section class="conn-section"><h2>Notify other tools</h2>
      <p class="hint">When a task is created or completed, Tasklane sends the details to a web address you choose. Use it with Zapier, Make, Slack or your own site.</p>
      <div class="panel">
        <div class="wh-list">${L.webhooks.map(h => `<div class="wh"><span class="chip doing">${h.event === 'all' ? 'Any change' : h.event === 'task.created' ? 'Task created' : 'Task completed'}</span><code>${esc(h.url)}</code><button class="icon-btn" data-act="del-hook" data-id="${h.id}" aria-label="Remove">${I.x}</button></div>`).join('') || '<p class="hint">No notifications set up yet.</p>'}</div>
        <form class="inline-form" data-form="hook"><input class="field" id="hook-url" name="url" type="url" placeholder="https://hooks.example.com/…" required>
          <select class="field" id="hook-event" name="event" style="flex:0 1 180px"><option value="task.created">Task created</option><option value="task.completed">Task completed</option><option value="all">Any change</option></select>
          <button class="btn primary">Add</button></form>
        <div><div class="block-label">Recent deliveries <span>preview only</span></div><pre class="log">${ui.log.length ? esc(ui.log.slice(0, 12).join('\n\n')) : 'Complete a task or send a website request to see what would be sent.'}</pre></div>
      </div>
    </section>

    <section class="conn-section"><h2>API access</h2>
      <p class="hint">For developers: create and update tasks from your own code. Keep this key private.</p>
      <div class="panel">
        <div class="form-grid"><label>API key</label><div class="inline-form"><input class="field" id="api-key" value="${L.apiKey}" readonly style="font-family:var(--f-mono)"><button class="btn" data-act="copy" data-target="api-key">Copy</button><button class="btn" data-act="new-key">New key</button></div></div>
        <div class="form-grid"><label>Example: create a task</label><div class="code-wrap"><pre class="code" id="curl">${esc(curl)}</pre><button class="btn sm" data-act="copy" data-target="curl">Copy</button></div></div>
      </div>
    </section></div>`;
}

/* ---------- Site reviews ---------- */
const checkVal = (s, key) => s.checks[key] || '';
const checksDone = s => CHECKS.filter(([k]) => checkVal(s, k)).length;
// Each checklist item can have its own note, kept with the results as checks.notes = { security: '...', ... }
const checkNote = (s, key) => (s.checks.notes || {})[key] || '';
// problem: any ❌ · work: any ⚠️ · pending: something not checked yet · good: every check ✅ or not needed
function siteState(s) {
  const vals = CHECKS.map(([k]) => checkVal(s, k));
  return vals.includes('problem') ? 'problem' : vals.includes('work') ? 'work' : vals.includes('') ? 'pending' : 'good';
}
const seoBad = s => ['work', 'problem'].includes(checkVal(s, 'seo')) || s.seoIssues > 0;
// Upsell: a non-SEO client whose audit found SEO problems, or one flagged by hand
const siteUpsell = s => !s.seo && (s.upsell || seoBad(s));
const siteHref = s => /^https?:\/\//i.test(s.url) ? s.url : 'https://' + s.url;
const siteHost = s => s.url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
const siteTasks = s => S.tasks.filter(t => t.siteId === s.id);
const checkTask = (s, key) => siteTasks(s).filter(t => t.siteCheck === key).sort((a, b) => (a.status === 'done') - (b.status === 'done'))[0];
function renewalsDue(s, days = 30) { return RENEWALS.filter(([k]) => s[k] && dayDiff(s[k]) <= days).map(([k, label]) => ({ k, label, date: s[k], n: dayDiff(s[k]) })); }
function renewalHtml(r) {
  const when = r.n < 0 ? `expired ${dueLabel(r.date)}` : r.n === 0 ? 'today' : `in ${r.n} day${r.n === 1 ? '' : 's'} · ${dueLabel(r.date)}`;
  return `<span class="renew ${r.n <= 7 ? 'urgent' : ''}">${esc(r.label)} ${when}</span>`;
}
function resultIcon(v, label, note) { const r = RESULT[v || '']; const txt = (label ? `${label}: ${r.name}` : r.name) + (note ? ` · Note: ${note}` : '');
  return `<span class="res res-${v || 'none'}${note ? ' has-note' : ''}" title="${esc(txt)}" aria-label="${esc(txt)}">${r.icon}</span>`; }
function createCheckTask(s, key) {
  const v = checkVal(s, key); const c = CHECKS.find(x => x[0] === key);
  return addTask('', `${s.code}: fix ${c[1].toLowerCase()} (${RESULT[v].name.toLowerCase()})`, 'todo',
    { workspaceId: s.workspaceId, siteId: s.id, siteCheck: key, assignee: s.reviewer || ME, priority: v === 'problem' ? 'high' : 'medium' });
}

function renderSites() {
  if (!S.sites) return header('Site reviews', 'One place to see how healthy each client website is.') +
    `<div class="content"><div class="empty"><b>One database update needed</b>Ask your Tasklane admin to run <code>supabase/005-site-reviews.sql</code> in the Supabase SQL Editor, then refresh this page.</div></div>`;
  const all = wsSites(); const f = ui.siteFilter;
  const total = all.length, full = all.filter(s => checksDone(s) === CHECKS.length).length;
  const problems = all.filter(s => siteState(s) === 'problem');
  const renewals = all.flatMap(s => renewalsDue(s).map(r => ({ ...r, s }))).sort((a, b) => a.n - b.n);
  const seoFix = all.filter(s => s.seo && seoBad(s)), upsell = all.filter(siteUpsell);
  const doneChecks = all.reduce((n, s) => n + checksDone(s), 0), pct = total ? Math.round(doneChecks / (total * CHECKS.length) * 100) : 0;
  const list = all.filter(s => {
    const st = siteState(s);
    if (f.status === 'problem' && st !== 'problem') return false;
    if (f.status === 'work' && !CHECKS.some(([k]) => checkVal(s, k) === 'work')) return false;
    if (f.status === 'pending' && checksDone(s) === CHECKS.length) return false;
    if (f.status === 'full' && checksDone(s) < CHECKS.length) return false;
    if (f.status === 'good' && st !== 'good') return false;
    if (f.status === 'renewal' && !renewalsDue(s).length) return false;
    if (f.seo === 'seo' && !s.seo) return false;
    if (f.seo === 'non' && s.seo) return false;
    if (f.seo === 'upsell' && !siteUpsell(s)) return false;
    if (f.schedule && s.schedule !== f.schedule) return false;
    if (f.reviewer === 'none' && s.reviewer) return false;
    if (f.reviewer && f.reviewer !== 'none' && s.reviewer !== f.reviewer) return false;
    return true;
  });
  const tile = (n, label, cls = '', sub = '') => `<div class="stat ${cls}"><b>${n}</b><span>${label}</span>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const mini = (title, items, emptyText) => `<div class="panel mini"><h3>${title}<span class="n">${items.length}</span></h3>${items.length ? `<ul class="mini-list">${items.join('')}</ul>` : `<p class="hint">${emptyText}</p>`}</div>`;
  const siteLink = (s, extra) => `<li><button class="mini-row" data-act="open-site" data-id="${s.id}"><b>${esc(s.code)}</b><span>${extra}</span></button></li>`;
  const sel = (key, label, opts) => `<label class="filter"><span>${label}</span><select class="field" data-site-filter="${key}">${opts.map(([v, n]) => `<option value="${v}" ${f[key] === v ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>`;
  const filtered = f.status || f.seo || f.reviewer || f.schedule;
  const summary = `<div class="stats">
      ${tile(total, 'client sites')}
      ${tile(`${full}<i>/${total}</i>`, 'fully reviewed', full === total && total ? 'ok' : '')}
      ${tile(problems.length, 'with problems', problems.length ? 'bad' : '')}
      ${tile(renewals.length, 'renewals in 30 days', renewals.length ? 'warn' : '')}
    </div>
    <div class="overall"><div class="overall-head"><b>Review progress</b><span>${doneChecks} of ${total * CHECKS.length} checks done · ${pct}%</span></div>
      <div class="progress big" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Review progress"><i style="width:${pct}%"></i></div></div>
    <div class="minis">
      ${mini('❌ Sites with problems', problems.map(s => siteLink(s, CHECKS.filter(([k]) => checkVal(s, k) === 'problem').map(c => esc(c[1])).join(', '))), 'No problems found so far.')}
      ${mini('Upcoming renewals', renewals.map(r => siteLink(r.s, renewalHtml(r))), 'Nothing renews in the next 30 days.')}
      ${mini('SEO issues to fix', seoFix.map(s => siteLink(s, [s.seoIssues ? `${s.seoIssues} open issue${s.seoIssues === 1 ? '' : 's'}` : '', ['work', 'problem'].includes(checkVal(s, 'seo')) ? `SEO review: ${RESULT[checkVal(s, 'seo')].name.toLowerCase()}` : ''].filter(Boolean).join(' · '))), 'SEO clients only. None to fix right now.')}
      ${mini('Upsell opportunities', upsell.map(s => siteLink(s, `${s.seoIssues ? `${s.seoIssues} SEO issue${s.seoIssues === 1 ? '' : 's'} found` : 'SEO problems found'}`)), 'Non-SEO clients whose audit found SEO problems show here.')}
    </div>`;
  const filters = `<div class="filters">
      ${sel('status', 'Status', [['', 'All sites'], ['problem', '❌ Has problems'], ['work', '⚠️ Needs work'], ['pending', '⏳ Not fully reviewed'], ['full', 'Fully reviewed'], ['good', '✅ All good'], ['renewal', 'Renewal in 30 days']])}
      ${sel('seo', 'Client type', [['', 'All clients'], ['seo', 'SEO clients'], ['non', 'Non-SEO clients'], ['upsell', 'Upsell opportunities']])}
      ${sel('schedule', 'Review schedule', [['', 'Weekly and quarterly'], ...SCHEDULES])}
      ${sel('reviewer', 'Reviewer', [['', 'Anyone'], ...S.people.map(p => [p.id, p.id === ME ? `${p.name} (me)` : p.name]), ['none', 'Not reviewed yet']])}
      ${filtered ? `<button class="link-btn" data-act="clear-site-filter">Clear filters</button>` : ''}
      <span class="filter-n">${filtered ? `${list.length} of ${total} sites` : ''}</span></div>`;
  const table = list.length ? `<div class="sites-wrap"><table class="sites">
      <thead><tr><th class="c-client">Client</th>${CHECKS.map(([k, n, h]) => `<th class="c-check" title="${esc(h)}"><span>${esc(n)}</span></th>`).join('')}<th>Reviewed</th><th>Open tasks</th></tr></thead>
      ${SCHEDULES.map(([sk, sn]) => { const group = list.filter(s => (s.schedule || 'quarterly') === sk); return group.length ? `<tbody><tr class="grp"><th colspan="${CHECKS.length + 3}">${sk === 'weekly' ? 'Weekly sites' : 'Quarterly only'} <span>${group.length}</span></th></tr>${group.map(s => {
        const open = siteTasks(s).filter(t => t.status !== 'done').length; const rv = person(s.reviewer); const due = renewalsDue(s);
        return `<tr class="${ui.openSite === s.id ? 'selected' : ''} st-${siteState(s)}" data-act="open-site" data-id="${s.id}" tabindex="0">
          <td class="c-client"><div class="client"><b>${esc(s.code)}</b>${s.seo ? '<span class="tag-seo">SEO</span>' : ''}${siteUpsell(s) ? '<span class="tag-upsell">Upsell</span>' : ''}</div>
            <div class="client-sub">${s.name ? `${esc(s.name)}${s.url ? ' · ' : ''}` : ''}${s.url ? `<a href="${esc(siteHref(s))}" target="_blank" rel="noopener" data-stop>${esc(siteHost(s))}</a>` : s.name ? '' : '<span class="hint">No URL yet</span>'}</div>
            ${due.length ? `<div class="client-sub">${due.map(renewalHtml).join(' ')}</div>` : ''}</td>
          ${CHECKS.map(([k, n]) => `<td class="c-check">${resultIcon(checkVal(s, k), n, checkNote(s, k))}${k === 'plugins' && s.plugins !== '' ? `<small class="pc" title="Plugins installed">${s.plugins}</small>` : ''}</td>`).join('')}
          <td class="c-rev">${s.reviewedOn ? `${rv ? avatar(rv.id) : ''}<span>${dueLabel(s.reviewedOn)}</span>` : '<span class="hint">Not yet</span>'}</td>
          <td class="c-n">${open || '<span class="hint">0</span>'}</td></tr>`;
      }).join('')}</tbody>` : ''; }).join('')}</table></div>`
    : total ? '<div class="empty"><b>No sites match</b>Try a different filter.</div>'
    : `<div class="empty"><b>No client sites yet</b><p style="margin:0 0 14px">Add each client website you're reviewing this year.</p><button class="btn primary" data-act="new-site">${I.plus}Add client site</button></div>`;
  return header('Site reviews', `${curWs() ? esc(curWs().name) + ' · ' : ''}End-of-year health check for every client website. For our team only.`, `<button class="btn primary" data-act="new-site">${I.plus}Add client site</button>`) +
    `<div class="content">${total ? summary + filters : ''}${table}</div>`;
}

function siteDrawer() {
  const s = site(ui.openSite); if (!s) { ui.openSite = null; return ''; }
  const tasks = siteTasks(s).sort((a, b) => (a.status === 'done') - (b.status === 'done'));
  const dateField = (k, label) => { const r = renewalsDue(s).find(x => x.k === k); return `<label for="s-${k}">${label}</label><div class="date-row"><input class="field" type="date" id="s-${k}" data-site-field="${k}" value="${esc(s[k])}">${r ? renewalHtml(r) : ''}</div>`; };
  return `<div class="scrim" data-act="close-site"></div><aside class="drawer wide" role="dialog" aria-label="Client site review" data-key="site-${s.id}">
    <div class="drawer-head"><span class="site-code">${esc(s.code)}</span>${s.seo ? '<span class="tag-seo">SEO client</span>' : ''}${siteUpsell(s) ? '<span class="tag-upsell">Upsell opportunity</span>' : ''}
      <span class="hint">${checksDone(s)}/${CHECKS.length} checked</span>
      <button class="icon-btn" style="margin-left:auto" data-act="close-site" aria-label="Close">${I.x}</button></div>
    <div class="drawer-body">
      <div class="fields">
        <label for="s-code">Client code</label><input class="field" id="s-code" data-site-field="code" value="${esc(s.code)}" style="text-transform:uppercase">
        <label for="s-name">Client name</label><input class="field" id="s-name" data-site-field="name" value="${esc(s.name)}" placeholder="Optional">
        <label for="s-url">Site URL</label><div class="date-row"><input class="field" id="s-url" data-site-field="url" value="${esc(s.url)}" placeholder="example.com">${s.url ? `<a class="icon-btn" href="${esc(siteHref(s))}" target="_blank" rel="noopener" title="Open site" aria-label="Open site">${I.ext}</a>` : ''}</div>
        <label for="s-schedule">Review</label><select class="field" id="s-schedule" data-site-field="schedule">${SCHEDULES.map(([k, n]) => `<option value="${k}" ${k === s.schedule ? 'selected' : ''}>${n}</option>`).join('')}</select>
        <span></span><label class="inline-check"><input type="checkbox" data-site-field="seo" ${s.seo ? 'checked' : ''}> SEO client</label>
      </div>
      <div><div class="block-label">Review checklist <span>${checksDone(s)} of ${CHECKS.length}</span></div>
        <div class="checks">${CHECKS.map(([k, n, h]) => {
          const v = checkVal(s, k); const t = checkTask(s, k);
          return `<div class="chk st-${v || 'none'}"><div class="chk-head"><div><b>${esc(n)}</b><small>${esc(h)}</small></div>
            <div class="seg" role="group" aria-label="${esc(n)} result">${RESULTS.map(([rv, icon, name]) => `<button class="${v === rv ? 'on' : ''}" data-act="site-check" data-key="${k}" data-val="${rv}" aria-pressed="${v === rv}" title="${name}">${icon}<span>${name}</span></button>`).join('')}</div></div>
            ${k === 'plugins' ? `<div class="chk-extra"><label for="s-plugins">Plugins installed</label><input class="field" type="number" min="0" id="s-plugins" data-site-field="plugins" value="${s.plugins}" style="width:90px"></div>` : ''}
            ${k === 'seo' ? `<div class="chk-extra"><label for="s-seoIssues">Open SEO issues</label><input class="field" type="number" min="0" id="s-seoIssues" data-site-field="seoIssues" value="${s.seoIssues}" style="width:90px"></div>` : ''}
            <textarea class="field chk-note" rows="1" data-check-note="${k}" aria-label="${esc(n)} notes" placeholder="Notes for ${esc(n)}">${esc(checkNote(s, k))}</textarea>
            ${t ? `<button class="task-link ${t.status === 'done' ? 'is-done' : ''}" data-act="open-task" data-id="${t.id}">${I.check}<span>${esc(t.title)}</span><span class="chip ${t.status}">${STATUS_NAME[t.status]}</span>${avatar(t.assignee)}</button>` : ''}
            ${(v === 'work' || v === 'problem') && (!t || t.status === 'done') ? `<button class="btn sm task-btn" data-act="site-task" data-key="${k}">${I.plus}Create task</button>` : ''}</div>`;
        }).join('')}</div></div>
      <div><div class="block-label">Review</div><div class="fields">
        <label for="s-reviewedOn">Last reviewed</label><input class="field" type="date" id="s-reviewedOn" data-site-field="reviewedOn" value="${esc(s.reviewedOn)}">
        <label for="s-reviewer">Reviewed by</label><select class="field" id="s-reviewer" data-site-field="reviewer"><option value="">Nobody yet</option>${S.people.map(x => `<option value="${x.id}" ${x.id === s.reviewer ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>
        <span></span><div><button class="btn sm" data-act="site-reviewed">${I.check}Reviewed today by me</button></div>
      </div></div>
      <div><div class="block-label"><label for="s-notes">Notes and issues found</label></div><textarea class="field" id="s-notes" data-site-field="notes" placeholder="What did the review find?">${esc(s.notes)}</textarea></div>
      <div><div class="block-label">Renewal dates <span>highlighted when due within 30 days</span></div><div class="fields">
        ${dateField('domain', 'Domain')}${dateField('hosting', 'Hosting')}${dateField('ssl', 'SSL')}
      </div></div>
      ${s.seo ? '' : `<div><div class="block-label">Upsell</div>
        <label class="choice"><input type="checkbox" data-site-field="upsell" ${s.upsell ? 'checked' : ''}><span><b>Upsell opportunity</b><small>${seoBad(s) ? 'Flagged automatically: this non-SEO client has SEO problems.' : 'Turns on by itself when the SEO review is ⚠️ or ❌, or there are open SEO issues. Tick to flag it by hand.'}</small></span></label></div>`}
      <div><div class="block-label">Tasks for this site <span>${tasks.filter(t => t.status !== 'done').length} open</span></div>
        <div class="rows">${tasks.map(t => rowHtml(t, false)).join('')}<button class="add-row add-btn" data-act="site-add-task">${I.plus}<span>Add a task for ${esc(s.code)}</span></button></div></div>
      <div><button class="btn danger ${ui.armDelete === s.id ? 'armed' : ''}" data-act="del-site" data-id="${s.id}">${ui.armDelete === s.id ? 'Click again to delete site' : 'Delete client site'}</button></div>
    </div></aside>`;
}
function siteModal() {
  return `<div class="modal-wrap" data-act="close-modal-bg"><form class="modal" data-form="site">
    <h2>Add client site${curWs() ? ` <span class="hint">in ${esc(curWs().name)}</span>` : ''}</h2>
    <div class="fields">
      <label for="ns-code">Client code</label><input class="field" id="ns-code" name="code" required placeholder="e.g. MOS" style="text-transform:uppercase" autocomplete="off">
      <label for="ns-name">Client name</label><input class="field" id="ns-name" name="name" placeholder="Optional" autocomplete="off">
      <label for="ns-url">Site URL</label><input class="field" id="ns-url" name="url" placeholder="example.com" autocomplete="off">
      <label for="ns-schedule">Review</label><select class="field" id="ns-schedule" name="schedule">${SCHEDULES.map(([k, n]) => `<option value="${k}" ${k === 'quarterly' ? 'selected' : ''}>${n}</option>`).join('')}</select>
    </div>
    <label class="choice"><input type="checkbox" name="seo"><span><b>SEO client</b><small>They pay us for SEO. SEO problems on other clients show as upsell opportunities.</small></span></label>
    <div class="modal-actions"><button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Add site</button></div></form></div>`;
}

/* ---------- Drawer & modals ---------- */
function renderLayer() {
  const layer = document.getElementById('layer');
  let html = '';
  if (ui.sideOpen) html += '<div class="scrim" data-act="close-side"></div>';
  const t = ui.openTask && task(ui.openTask);
  if (ui.openTask && !t) ui.openTask = null; // deleted by someone else
  if (t) {
    const p = project(t.projectId);
    html += `<div class="scrim" data-act="close-task"></div><aside class="drawer" role="dialog" aria-label="Task details" data-key="task-${t.id}">
      <div class="drawer-head"><button class="btn sm ${t.status === 'done' ? 'primary' : ''}" data-act="toggle" data-id="${t.id}">${I.check}${t.status === 'done' ? 'Completed' : 'Mark complete'}</button>
        <span class="proj-chip" style="margin-left:6px">${p ? `<span class="dot" style="background:${esc(p.color)}"></span>${esc(p.name)}` : 'No project'}</span>
        ${t.siteId && site(t.siteId) ? `<button class="btn sm" data-act="open-site" data-id="${t.siteId}" title="Open this client site">${I.globe}${esc(site(t.siteId).code)}${t.siteCheck ? ` · ${esc(CHECK_NAME[t.siteCheck] || '')}` : ''}</button>` : ''}
        <button class="icon-btn" style="margin-left:auto" data-act="close-task" aria-label="Close">${I.x}</button></div>
      <div class="drawer-body">
        <textarea class="title-input" id="d-title" rows="1" data-field="title">${esc(t.title)}</textarea>
        <div class="fields">
          <label for="d-assignee">Assignee</label><select class="field" id="d-assignee" data-field="assignee"><option value="">Unassigned</option>${S.people.map(x => `<option value="${x.id}" ${x.id === t.assignee ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>
          <label for="d-due">Due date</label><input class="field" type="date" id="d-due" data-field="due" value="${t.due}">
          <label for="d-status">Status</label><select class="field" id="d-status" data-field="status">${STATUSES.map(([k, n]) => `<option value="${k}" ${k === t.status ? 'selected' : ''}>${n}</option>`).join('')}</select>
          <label for="d-priority">Priority</label><select class="field" id="d-priority" data-field="priority">${['low', 'medium', 'high'].map(k => `<option value="${k}" ${k === t.priority ? 'selected' : ''}>${k[0].toUpperCase() + k.slice(1)}</option>`).join('')}</select>
          ${t.createdBy && person(t.createdBy) ? `<label>Created by</label><span>${esc(person(t.createdBy).name)}</span>` : ''}
          <label for="d-project">Project</label><select class="field" id="d-project" data-field="projectId"><option value="">No project</option>${S.projects.filter(x => x.id === t.projectId || inWs(x.workspaceId)).map(x => `<option value="${x.id}" ${x.id === t.projectId ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>
        </div>
        <div><div class="block-label"><label for="d-desc">Notes</label></div><textarea class="field notes-box" id="d-desc" data-field="desc" placeholder="Add notes, tips, links or what you found…">${esc(t.desc)}</textarea></div>
        <div><div class="block-label">Subtasks <span>${t.subtasks.filter(s => s.done).length}/${t.subtasks.length}</span></div>
          <div class="subs">${t.subtasks.map(s => { const open = ui.openNote === s.id; const note = s.note || ''; return `<div class="sub-wrap"><div class="sub ${s.done ? 'done' : ''}"><button class="check ${s.done ? 'on' : ''}" data-act="toggle-sub" data-id="${s.id}" aria-label="Toggle subtask">${I.check}</button><span>${esc(s.title)}</span><button class="icon-btn note-btn ${note.trim() ? 'has' : ''}" data-act="sub-note" data-id="${s.id}" aria-label="${note.trim() ? 'Edit note' : 'Add a note'}" title="${note.trim() ? 'Edit note' : 'Add a note'}">${I.note}</button><button class="icon-btn" data-act="del-sub" data-id="${s.id}" aria-label="Remove subtask">${I.x}</button></div>
            ${open ? `<textarea class="field sub-note-input" id="sn-${s.id}" data-sub-note="${s.id}" placeholder="Add a note for this subtask…">${esc(note)}</textarea>` : note.trim() ? `<div class="sub-note" data-act="sub-note" data-id="${s.id}" title="Click to edit">${esc(note)}</div>` : ''}</div>`; }).join('')}
          <form class="add-row" data-form="sub">${I.plus}<input id="d-newsub" name="title" placeholder="Add a subtask…" autocomplete="off"></form></div></div>
        <div><button class="btn danger ${ui.armDelete === t.id ? 'armed' : ''}" data-act="del-task" data-id="${t.id}">${ui.armDelete === t.id ? 'Click again to delete' : 'Delete task'}</button></div>
      </div></aside>`;
  }
  if (!t && ui.openSite) html += siteDrawer();
  if (ui.modal === 'site') html += siteModal();
  if (ui.modal === 'project') {
    html += `<div class="modal-wrap" data-act="close-modal-bg"><form class="modal" data-form="project">
      <h2>New project${curWs() ? ` <span class="hint">in ${esc(curWs().name)}</span>` : ''}</h2>
      <div class="form-grid"><label for="np-name">Project name</label><input class="field" id="np-name" name="name" required placeholder="e.g. Smith & Co website" value="${esc(ui.modalName || '')}"></div>
      ${S.alerts ? `<div class="form-grid"><label for="np-owner">Owner</label><select class="field" id="np-owner" name="owner">${S.people.map(x => `<option value="${x.id}" ${x.id === (ui.modalOwner || ME) ? 'selected' : ''}>${esc(x.name)}${x.id === ME ? ' (me)' : ''}</option>`).join('')}</select>
        <p class="hint">The owner gets the template's tasks and an email when someone else creates the project for them.</p></div>` : ''}
      <div class="form-grid"><label>Color</label><div class="swatches">${COLORS.map((c, i) => `<button type="button" class="swatch ${c === (ui.modalColor || COLORS[0]) ? 'on' : ''}" style="background:${c}" data-act="np-color" data-color="${c}" aria-label="Color ${i + 1}"></button>`).join('')}</div></div>
      <div class="form-grid"><label>Start from</label><div class="choice-list">
        <label class="choice"><input type="radio" name="tpl" value="" ${!ui.modalTpl ? 'checked' : ''}><span><b>Blank project</b><small>Add your own tasks</small></span></label>
        ${wsTemplates().map(tp => `<label class="choice"><input type="radio" name="tpl" value="${tp.id}" ${ui.modalTpl === tp.id ? 'checked' : ''}><span><b>${esc(tp.name)}</b><small>${tp.tasks.length} tasks · ${esc(tp.desc || '')}</small></span></label>`).join('')}
      </div></div>
      <div class="modal-actions"><button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Create project</button></div></form></div>`;
  }
  if (ui.modal === 'task') {
    const pid = ui.view === 'project' ? ui.projectId : '';
    html += `<div class="modal-wrap" data-act="close-modal-bg"><form class="modal" data-form="task">
      <h2>Add task${curWs() ? ` <span class="hint">in ${esc(curWs().name)}</span>` : ''}</h2>
      <div class="form-grid"><label for="nk-title">Task</label><input class="field" id="nk-title" name="title" required placeholder="e.g. Update the homepage banner" autocomplete="off"></div>
      <div class="fields">
        <label for="nk-assignee">Assign to</label><select class="field" id="nk-assignee" name="assignee"><option value="">Unassigned</option>${S.people.map(x => `<option value="${x.id}" ${x.id === ME ? 'selected' : ''}>${esc(x.name)}${x.id === ME ? ' (me)' : ''}</option>`).join('')}</select>
        <label for="nk-due">Due date</label><input class="field" type="date" id="nk-due" name="due">
        <label for="nk-priority">Priority</label><select class="field" id="nk-priority" name="priority"><option value="low">Low</option><option value="medium" selected>Medium</option><option value="high">High</option></select>
        <label for="nk-project">Project</label><select class="field" id="nk-project" name="project"><option value="">No project</option>${wsProjects().map(x => `<option value="${x.id}" ${x.id === pid ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>
      </div>
      <div class="form-grid"><label for="nk-desc">Details <span class="hint">(optional)</span></label><textarea class="field" id="nk-desc" name="desc" placeholder="Links, notes or instructions…" style="min-height:70px"></textarea></div>
      <div class="modal-actions"><button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Add task</button></div></form></div>`;
  }
  if (ui.modal === 'template') {
    html += `<div class="modal-wrap" data-act="close-modal-bg"><form class="modal" data-form="template">
      <h2>New template</h2>
      <div class="form-grid"><label for="nt-name">Template name</label><input class="field" id="nt-name" name="name" required placeholder="e.g. Monthly website care"></div>
      <div class="form-grid"><label for="nt-desc">Short description</label><input class="field" id="nt-desc" name="desc" placeholder="What is it for?"></div>
      <div class="form-grid"><label for="nt-tasks">Tasks</label><textarea class="field" id="nt-tasks" name="tasks" required style="min-height:150px;font-family:var(--f-mono);font-size:13px" placeholder="Update plugins\n- Back up first\n> Use UpdraftPlus\n- Check site after\nReview analytics\nSend report to client"></textarea>
        <p class="hint">One task per line. Start a line with a dash to make it a subtask of the task above it. Start a line with &gt; to add a note to the line above it. A "Tip:" in a line becomes its note too.</p></div>
      ${S.workspaces.length > 1 ? `<div class="form-grid"><label for="nt-ws">Use for</label><select class="field" id="nt-ws" name="ws"><option value="${ui.workspace}">${esc(curWs()?.name || '')} only</option><option value="">Both businesses</option></select></div>` : ''}
      <div class="modal-actions"><button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Save template</button></div></form></div>`;
  }
  if (ui.modal === 'me') {
    const me = person(ME);
    html += `<div class="modal-wrap" data-act="close-modal-bg"><form class="modal" data-form="me">
      <h2>Your profile</h2><p class="hint">Your name and color are how teammates see you on tasks.</p>
      <div class="form-grid"><label for="me-name">Name</label><input class="field" id="me-name" name="name" required value="${esc(me?.name || '')}"></div>
      <div class="form-grid"><label>Color</label><div class="swatches">${COLORS.map((c, i) => `<button type="button" class="swatch ${c === (ui.modalColor || me?.color) ? 'on' : ''}" style="background:${c}" data-act="me-color" data-color="${c}" aria-label="Color ${i + 1}"></button>`).join('')}</div></div>
      ${S.alerts ? `<label class="choice"><input type="checkbox" id="me-alerts" name="alerts" ${(ui.modalAlerts ?? me?.alerts) ? 'checked' : ''}><span><b>Email me when I'm assigned work</b><small>When a teammate gives you a task or a project${me?.email ? `, an email goes to ${esc(me.email)}` : ''}.</small></span></label>` : ''}
      <div class="modal-actions"><button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Save</button></div></form></div>`;
  }
  // Re-drawing the same drawer keeps its scroll position and skips the slide-in
  const prev = layer.querySelector('.drawer'); const prevKey = prev?.dataset.key, prevScroll = prev?.querySelector('.drawer-body')?.scrollTop || 0;
  layer.innerHTML = html;
  const next = layer.querySelector('.drawer');
  if (next && prevKey && next.dataset.key === prevKey) { next.classList.add('still'); next.querySelector('.drawer-body').scrollTop = prevScroll; }
}

function render(keepLayer = false) {
  renderSide();
  const main = document.getElementById('main');
  const scroll = main.scrollTop;
  if (ui.view === 'project' && !wsProjects().some(p => p.id === ui.projectId)) ui.view = 'home';
  main.innerHTML = ui.view === 'project' ? renderProject() : ui.view === 'assigned' ? renderAssigned() : ui.view === 'templates' ? renderTemplates() : ui.view === 'connect' ? renderConnect() : ui.view === 'sites' ? renderSites() : renderHome();
  main.scrollTop = scroll;
  if (!keepLayer) renderLayer();
  saveLocal();
}

/* ---------- Actions ---------- */
function addTask(projectId, title, status, extra = {}) {
  const t = { id: uid(), projectId, workspaceId: project(projectId)?.workspaceId || ui.workspace || '', title, status, assignee: ME, due: '', priority: 'medium', desc: '', subtasks: [], created: new Date().toISOString(), createdBy: ME, ...extra };
  S.tasks.push(t); notify('task.created', t); saveTask(t); return t;
}
function setStatus(t, status) {
  const was = t.status; t.status = status;
  if (status === 'done' && was !== 'done') { notify('task.completed', t); toast(`Completed: ${t.title}`); }
}
async function createProject(name, color, tp, owner = '') {
  const p = { id: uid(), name, color, desc: tp ? `Started from the "${tp.name}" template.` : '', workspaceId: ui.workspace || '', owner };
  const tasks = tp ? tp.tasks.map(x => ({ id: uid(), projectId: p.id, workspaceId: p.workspaceId, createdBy: ME, title: x.title, status: 'todo', assignee: owner, due: x.offset == null ? '' : dayStr(x.offset),
    priority: x.priority || 'medium', desc: x.note || '', subtasks: (x.subtasks || []).map(tplSub).map(s => ({ id: uid(), title: s.title, note: s.note, done: false })), created: new Date().toISOString() })) : [];
  S.projects.push(p); S.tasks.push(...tasks);
  const { error } = await db.from('projects').insert(toProject(p));
  if (error) return syncFailed(error);
  if (tasks.length) await run(db.from('tasks').insert(tasks.map(toTask)));
}
function openModal(kind, extra = {}) { Object.assign(ui, { modal: kind, modalTpl: '', modalName: '', modalColor: COLORS[S.projects.length % COLORS.length], sideOpen: false }, extra); }

document.addEventListener('click', e => {
  if (e.target.closest('a[data-stop]')) return; // a site link inside a clickable row opens only the site
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, id = el.dataset.id;
  if (!['del-task', 'del-template', 'del-project', 'del-site'].includes(act)) ui.armDelete = false;
  switch (act) {
    case 'go': ui.view = el.dataset.view; ui.sideOpen = false; ui.openTask = null; ui.openSite = null; break;
    case 'open-project': ui.view = 'project'; ui.projectId = id; ui.sideOpen = false; ui.openTask = null; break;
    case 'menu': ui.sideOpen = true; break;
    case 'ws': ui.workspace = id; ui.openTask = null; ui.openSite = null; if (ui.view === 'project') ui.view = 'home'; break;
    case 'close-side': ui.sideOpen = false; break;
    case 'mode': ui.mode = el.dataset.mode; break;
    case 'open-task': ui.openTask = id; ui.openNote = null; break;
    case 'open-site': ui.openSite = id; ui.openTask = null; break;
    case 'close-site': ui.openSite = null; break;
    case 'new-site': openModal('site'); render(); document.getElementById('ns-code').focus(); return;
    case 'site-check': { const s = site(ui.openSite); s.checks = { ...s.checks, [el.dataset.key]: el.dataset.val }; if (!s.checks[el.dataset.key]) delete s.checks[el.dataset.key]; saveSite(s); break; }
    case 'site-task': { const s = site(ui.openSite); const t = createCheckTask(s, el.dataset.key); toast(`Task created${t.assignee === ME ? ' for you' : person(t.assignee) ? ` for ${person(t.assignee).name}` : ''}: ${t.title}`); break; }
    case 'site-add-task': { const s = site(ui.openSite); const t = addTask('', `${s.code}: `, 'todo', { workspaceId: s.workspaceId, siteId: s.id, assignee: s.reviewer || ME }); ui.openTask = t.id; render(); const ti = document.getElementById('d-title'); ti.focus(); ti.setSelectionRange(ti.value.length, ti.value.length); return; }
    case 'site-reviewed': { const s = site(ui.openSite); s.reviewedOn = dayStr(0); s.reviewer = ME; saveSite(s); toast(`${s.code} marked as reviewed today by you`); break; }
    case 'del-site': if (ui.armDelete === id) { const s = site(id); S.sites = S.sites.filter(x => x.id !== id); S.tasks.forEach(t => { if (t.siteId === id) t.siteId = ''; }); ui.openSite = null; ui.armDelete = false; run(db.from('client_sites').delete().eq('id', id)); toast(`Deleted site: ${s.code}`); } else ui.armDelete = id; break;
    case 'clear-site-filter': ui.siteFilter = { status: '', seo: '', reviewer: '', schedule: '' }; break;
    case 'close-task': ui.openTask = null; break;
    case 'toggle': { const t = task(id); setStatus(t, t.status === 'done' ? 'todo' : 'done'); saveTask(t); break; }
    case 'toggle-sub': { const t = task(ui.openTask); const s = t.subtasks.find(s => s.id === id); s.done = !s.done; saveTask(t); break; }
    case 'sub-note': { ui.openNote = ui.openNote === id ? null : id; render(); document.getElementById('sn-' + id)?.focus(); return; }
    case 'del-sub': { const t = task(ui.openTask); t.subtasks = t.subtasks.filter(s => s.id !== id); saveTask(t); break; }
    case 'del-task': if (ui.armDelete === id) { const t = task(id); S.tasks = S.tasks.filter(x => x.id !== id); ui.openTask = null; ui.armDelete = false; removeTask(id); toast(`Deleted: ${t.title}`); } else ui.armDelete = id; break;
    case 'del-project': if (ui.armDelete === id) { const p = project(id); S.projects = S.projects.filter(x => x.id !== id); S.tasks = S.tasks.filter(t => t.projectId !== id); ui.view = 'home'; ui.armDelete = false; run(db.from('projects').delete().eq('id', id)); toast(`Deleted project: ${p.name}`); } else ui.armDelete = id; break;
    case 'quick-add': { const t = addTask(ui.projectId, 'New task', el.dataset.status); ui.openTask = t.id; render(); const ti = document.getElementById('d-title'); ti.focus(); ti.select(); return; }
    case 'new-project': openModal('project'); render(); document.getElementById('np-name').focus(); return;
    case 'np-color': { const f = el.closest('form'); ui.modalName = f.elements.name.value; if (f.elements.owner) ui.modalOwner = f.elements.owner.value; ui.modalTpl = f.elements.tpl.value; ui.modalColor = el.dataset.color; break; }
    case 'use-template': openModal('project', { modalTpl: id }); render(); document.getElementById('np-name').focus(); return;
    case 'new-task': openModal('task'); render(); document.getElementById('nk-title').focus(); return;
    case 'new-template': openModal('template'); render(); document.getElementById('nt-name').focus(); return;
    case 'edit-me': openModal('me', { modalColor: person(ME)?.color, modalAlerts: undefined }); render(); document.getElementById('me-name').focus(); return;
    case 'me-color': { const f = el.closest('form'); const n = f.elements.name.value; if (f.elements.alerts) ui.modalAlerts = f.elements.alerts.checked; ui.modalColor = el.dataset.color; render(); document.getElementById('me-name').value = n; return; }
    case 'close-modal': ui.modal = null; break;
    case 'close-modal-bg': if (e.target !== el) return; ui.modal = null; break;
    case 'del-template': if (ui.armDelete === id) { S.templates = S.templates.filter(x => x.id !== id); ui.armDelete = false; removeTemplate(id); toast('Template deleted'); } else ui.armDelete = id; break;
    case 'save-template': {
      const p = project(ui.projectId); const list = S.tasks.filter(t => t.projectId === p.id);
      const tp = { id: uid(), name: p.name, desc: `Saved from the ${p.name} project.`, workspaceId: p.workspaceId, tasks: list.map(t => ({ title: t.title, priority: t.priority, offset: t.due ? Math.max(0, dayDiff(t.due)) : null, note: t.desc || '', subtasks: t.subtasks.map(s => s.note ? { title: s.title, note: s.note } : s.title) })) };
      S.templates.push(tp); saveTemplate(tp);
      toast(`Saved "${p.name}" as a template with ${list.length} tasks`); break;
    }
    case 'w-color': L.widget.color = el.dataset.color; break;
    case 'del-hook': L.webhooks = L.webhooks.filter(h => h.id !== id); break;
    case 'new-key': L.apiKey = 'tl_live_' + Math.random().toString(36).slice(2, 14); toast('New API key created. The old one stops working.'); break;
    case 'copy': {
      const target = document.getElementById(el.dataset.target); const text = target.value ?? target.textContent;
      const fallback = () => { const r = document.createRange(); r.selectNodeContents(target); if (target.select) target.select(); else { const s = getSelection(); s.removeAllRanges(); s.addRange(r); } toast('Selected. Press Ctrl+C or ⌘C to copy.'); };
      try { navigator.clipboard.writeText(text).then(() => toast('Copied'), fallback); } catch (err) { fallback(); }
      return;
    }
    case 'sign-out': db.auth.signOut(); return;
    default: return;
  }
  render();
});

document.addEventListener('submit', async e => {
  const f = e.target; const kind = f.dataset.form; if (!kind) return;
  e.preventDefault();
  const v = name => (f.elements[name]?.value || '').trim();
  if (kind === 'signin') {
    const btn = document.getElementById('si-btn'); btn.disabled = true; btn.textContent = 'Signing in…';
    const { error } = await db.auth.signInWithPassword({ email: v('email'), password: f.elements.password.value });
    if (error) showSignIn(/invalid/i.test(error.message) ? 'That email and password don’t match. Check them and try again.' : error.message);
    return;
  }
  if (kind === 'add') { if (!v('title')) return; addTask(ui.projectId, v('title'), f.dataset.status); render(); document.getElementById('add-' + f.dataset.status)?.focus(); return; }
  if (kind === 'sub') { if (!v('title')) return; const t = task(ui.openTask); t.subtasks.push({ id: uid(), title: v('title'), done: false }); saveTask(t); render(); document.getElementById('d-newsub').focus(); return; }
  if (kind === 'project') {
    const name = v('name'); if (!name) return; const tpl = S.templates.find(x => x.id === f.elements.tpl.value);
    const owner = f.elements.owner ? f.elements.owner.value : '';
    const p = createProject(name, ui.modalColor || COLORS[0], tpl, owner);
    ui.modal = null; ui.view = 'project'; ui.projectId = S.projects[S.projects.length - 1].id; ui.mode = 'list';
    toast(`Created ${name}${tpl ? ` with ${tpl.tasks.length} tasks` : ''}${owner && owner !== ME ? ` for ${person(owner)?.name}` : ''}`);
    render(); await p; return;
  }
  if (kind === 'task') {
    const assignee = f.elements.assignee.value;
    addTask(f.elements.project.value, v('title'), 'todo', { assignee, due: f.elements.due.value, priority: f.elements.priority.value, desc: v('desc'), createdBy: ME });
    ui.modal = null;
    const who = assignee === ME ? 'you' : person(assignee)?.name || 'nobody yet';
    toast(`Task added for ${who}${f.elements.due.value ? `, due ${dueLabel(f.elements.due.value)}` : ''}`);
  }
  if (kind === 'template') {
    const tasks = [];
    f.elements.tasks.value.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => {
      const last = tasks[tasks.length - 1], text = l.replace(/^[-*•>]\s*/, '');
      // A line starting with ">" adds a note to the task or subtask above it
      if (/^>/.test(l) && last) { const sub = last.subtasks[last.subtasks.length - 1]; const add = (a, b) => a ? `${a}\n${b}` : b; if (sub) sub.note = add(sub.note, text); else last.note = add(last.note, text); return; }
      const { title, note } = splitNote(text);
      if (/^[-*•]\s*/.test(l) && last) last.subtasks.push({ title, note });
      else tasks.push({ title, note, priority: 'medium', offset: null, subtasks: [] });
    });
    const tp = { id: uid(), name: v('name'), desc: v('desc'), tasks, workspaceId: f.elements.ws ? f.elements.ws.value : '' };
    S.templates.push(tp); saveTemplate(tp);
    ui.modal = null; toast(`Template saved with ${tasks.length} tasks`);
  }
  if (kind === 'me') {
    const me = person(ME); me.name = v('name'); me.color = ui.modalColor || me.color;
    if (f.elements.alerts) me.alerts = f.elements.alerts.checked;
    run(db.from('profiles').update({ name: me.name, color: me.color, ...(S.alerts ? { email_alerts: me.alerts } : {}) }).eq('id', ME));
    ui.modal = null; toast('Name saved');
  }
  if (kind === 'site') {
    const s = { id: uid(), workspaceId: ui.workspace || '', code: v('code').toUpperCase(), name: v('name'), url: v('url'), seo: f.elements.seo.checked, checks: {}, plugins: '', reviewedOn: '', reviewer: '', notes: '', domain: '', hosting: '', ssl: '', seoIssues: 0, upsell: false, schedule: f.elements.schedule.value };
    S.sites.push(s); S.sites.sort((a, b) => a.code.localeCompare(b.code)); saveSite(s);
    ui.modal = null; ui.openSite = s.id; toast(`Added ${s.code}. Fill in the checklist as you review it.`);
  }
  if (kind === 'hook') { L.webhooks.push({ id: uid(), url: v('url'), event: f.elements.event.value }); toast('Notification added'); }
  if (kind === 'widget') {
    const pid = wsProjects().some(p => p.id === L.widget.projectId) ? L.widget.projectId : wsProjects()[0].id;
    addTask(pid, v('msg').split('\n')[0].slice(0, 80), 'todo',
      { assignee: '', priority: 'medium', desc: `Website request from ${v('name')}${v('email') ? ` (${v('email')})` : ''}:\n\n${v('msg')}` });
    f.reset(); toast(`Request added to ${project(pid).name}`);
  }
  render();
});

document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.field) {
    const t = task(ui.openTask); if (!t) return; const k = el.dataset.field;
    if (k === 'status') setStatus(t, el.value); else if (k === 'title') t.title = el.value.trim() || 'Untitled task'; else t[k] = el.value;
    if (k === 'projectId') t.workspaceId = project(t.projectId)?.workspaceId || t.workspaceId;
    // Typed fields keep the drawer as it is, so a click that caused the blur still lands.
    saveTask(t); render(k === 'title' || k === 'desc'); return;
  }
  if (el.dataset.siteField) {
    const s = site(ui.openSite); if (!s) return; const k = el.dataset.siteField;
    if (el.type === 'checkbox') s[k] = el.checked;
    else if (k === 'code') s.code = el.value.trim().toUpperCase() || s.code;
    else if (k === 'plugins') s.plugins = el.value === '' ? '' : Math.max(0, parseInt(el.value, 10) || 0);
    else if (k === 'seoIssues') s.seoIssues = Math.max(0, parseInt(el.value, 10) || 0);
    else s[k] = el.type === 'date' || k === 'reviewer' || k === 'schedule' ? el.value : el.value.trim();
    saveSite(s); render(['name', 'url', 'notes'].includes(k)); return;
  }
  if (el.dataset.subNote) {
    const t = task(ui.openTask); const s = t?.subtasks.find(x => x.id === el.dataset.subNote); if (!s) return;
    s.note = el.value.trim(); saveTask(t); render(true); return;
  }
  if (el.dataset.checkNote) {
    const s = site(ui.openSite); if (!s) return; const k = el.dataset.checkNote; const notes = { ...(s.checks.notes || {}) };
    if (el.value.trim()) notes[k] = el.value.trim(); else delete notes[k];
    s.checks = { ...s.checks, notes }; if (!Object.keys(notes).length) delete s.checks.notes;
    // Typed notes keep the drawer as it is, so a click that caused the blur still lands.
    saveSite(s); render(true); return;
  }
  if (el.dataset.siteFilter) { ui.siteFilter[el.dataset.siteFilter] = el.value; render(); return; }
  if (el.dataset.widget) { L.widget[el.dataset.widget] = el.value; render(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (ui.modal) ui.modal = null; else if (ui.openTask) ui.openTask = null; else if (ui.openSite) ui.openSite = null; else if (ui.sideOpen) ui.sideOpen = false; else return; render(); }
  if (e.key === 'Enter' && e.target.id === 'd-title') { e.preventDefault(); e.target.blur(); }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('tr[data-act]')) { e.preventDefault(); e.target.click(); }
});

/* Board drag and drop */
document.addEventListener('dragstart', e => { const c = e.target.closest?.('.card'); if (!c) return; e.dataTransfer.setData('text/plain', c.dataset.id); c.classList.add('dragging'); });
document.addEventListener('dragend', e => { e.target.closest?.('.card')?.classList.remove('dragging'); document.querySelectorAll('.col.drop').forEach(c => c.classList.remove('drop')); });
document.addEventListener('dragover', e => { const col = e.target.closest?.('.col'); if (!col) return; e.preventDefault(); document.querySelectorAll('.col.drop').forEach(c => c !== col && c.classList.remove('drop')); col.classList.add('drop'); });
document.addEventListener('drop', e => { const col = e.target.closest?.('.col'); if (!col) return; e.preventDefault(); const t = task(e.dataTransfer.getData('text/plain')); if (t && t.status !== col.dataset.col) { setStatus(t, col.dataset.col); saveTask(t); render(); } });

/* ---------- Boot ---------- */
if (!db) {
  gate(`<h1>Almost ready</h1><p>${window.supabase || !configured ? 'Tasklane isn’t connected to its database yet. Add the Supabase Project URL and public key at the top of the app code.' : 'Couldn’t load the sign-in library. Check your internet connection and refresh.'}</p>`);
} else {
  db.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT' || !session) { ME = null; db.removeAllChannels(); showSignIn(); }
    else if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION') { if (ME !== session.user.id) setTimeout(() => start(session), 0); }
  });
}
