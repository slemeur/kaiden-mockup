/* Demo sandboxes shared by the sandbox list directions and the detail page */
/* What Kaiden can know: Running or Stopped. 'Waiting' exists only for sessions connected through ACP, where the agent says so itself. */
window.KD_ST = { run: ['Running', '#4ade80'], need: ['Waiting', '#fbbf24'], stop: ['Stopped', '#7090b8'] };
window.KD_SB = [
  { n: 'payments-api', repo: 'acme/payments-api', br: 'main', t: 'repo-dev', v: 3, agent: 'Claude Code', model: ['Claude Sonnet', 'Acme Vertex AI'], st: 'run', act: 'Running npm test', when: '1 min ago', changes: 3, denied: [{ host: 'sentry.io:443', by: 'node', during: 'npm test', when: '2 min' }, { host: 'pastebin.com:443', by: 'curl', during: '', when: '6 min' }], up: '14 min', added: [{ host: 'api.stripe.com', note: 'approved while running' }] },
  { n: 'payments-rel-2-4', repo: 'acme/payments-api', br: 'release/2.4', t: 'repo-release', v: 2, agent: 'Codex', router: 'acme-router', st: 'run', act: 'Publishing through the Acme mirror', when: '4 min ago', up: '40 min', denied: [{ host: 'registry.npmjs.org:443', by: 'npm', during: 'npm publish', when: '9 min' }] },
  { n: 'billing-ui', repo: 'acme/billing-ui', br: 'feat/invoice-pdf', t: 'user-node', v: 5, agent: 'Claude Code', model: ['Claude Sonnet', 'Acme Vertex AI'], st: 'run', act: 'Editing src/invoice.tsx', when: '12 min', up: '12 min' },
  { n: 'payments-docs', repo: 'acme/payments-api', br: 'docs/errors', t: 'repo-docs', v: 1, agent: 'Goose', router: 'acme-router', st: 'run', acp: 1, act: 'Writing docs/errors.md', when: '31 min', up: '31 min' },
  { n: 'ledger-etl', repo: 'acme/ledger', br: 'feat/backfill', t: 'org-data', v: 11, latest: 12, agent: 'Claude Code', model: ['Claude Opus', 'Acme Vertex AI'], st: 'run', act: 'Running pytest -k backfill', when: '1 h 04', up: '1 h 04', added: [{ host: 'storage.googleapis.com', note: 'added here' }] },
  { n: 'spike-grpc', repo: 'acme/payments-api', br: 'copy of main', t: 'user-spike', v: 2, agent: 'OpenCode', model: ['Claude Haiku', 'Acme Vertex AI'], st: 'run', act: 'Idle', when: '40 min', up: '2 h 10' },
  { n: 'k8s-upgrade-notes', repo: '', generic: 1, br: '', t: 'builtin-scratch', v: 1, agent: 'Goose', router: 'acme-router', st: 'need', acp: 1, act: 'Asks: target 1.31 or 1.32 first?', when: '3 min', up: '45 min' },
  { n: 'auth-svc', repo: 'acme/auth', br: 'main', t: 'org-backend', v: 7, latest: 8, agent: 'Claude Code', model: ['Claude Sonnet', 'Acme Vertex AI'], st: 'stop', act: 'Stopped', when: '3 days ago' },
  { n: 'docs-site', repo: 'acme/docs-site', br: 'main', t: 'builtin-locked', v: 1, agent: 'Gemini CLI', model: ['Gemini Pro', 'Acme Vertex AI'], st: 'stop', act: 'Stopped', when: 'yesterday' },
  { n: 'payments-flaky', repo: 'acme/payments-api', br: 'fix/flaky-retry', t: 'repo-dev', v: 3, agent: 'Claude Code', model: ['Claude Sonnet', 'Acme Vertex AI'], st: 'run', act: 'Idle · PR #482 opened', when: '2 h ago', up: '3 h' }
];

/* Resolved boundary of one sandbox, with the project folder named after its own repository */
window.KD_B = function (s, params) {
  const short = (s.repo || '').split('/')[1] || '';
  const r = KD.resolve(s.t, { added: s.added || [], params: params || {} });
  r.files = r.files.map(f => Object.assign({}, f, { label: short ? f.path.replace('payments-api', short) : f.path, project: f.path.includes('payments-api') || f.path === '~/workspace' }));
  r.tools = r.equip.filter(e => e.k === 'Skill' || e.k === 'MCP');
  const AD = { 'repo-dev': ['Node.js 22', 'GitHub CLI', 'Playwright browsers'], 'repo-release': ['Node.js 22', 'GitHub CLI'], 'repo-docs': ['Node.js 22', 'Vale prose linter'], 'user-node': ['Node.js 22', 'GitHub CLI'], 'user-spike': ['Node.js 22'], 'org-data': ['Python 3.12', 'CUDA 12', 'dbt'], 'org-backend': ['Node.js 22', 'Acme CLI'], 'builtin-locked': [] };
  r.addons = (AD[s.t] || []).map(v => ({ v, src: s.t.startsWith('org') ? 'org' : s.t.startsWith('user') ? 'user' : s.t.startsWith('builtin') ? 'builtin' : 'repo', note: 'add-on' }));
  const ok = a => a.filter(x => !x.clip);
  r.flags = {
    outside: ok(r.files).filter(f => f.mode === 'rw' && !f.project),
    added: r.net.filter(n => n.src === 'sandbox'),
    clipped: r.clipped,
    creds: r.creds
  };
  return r;
};

/* Strip that links the three directions for the sandbox list */
window.KD_ALTS = function (active) {
  const A = [['A', 'st-sandboxes-a-cards.html', 'Boundary cards'], ['B', 'st-sandboxes-b-map.html', 'Reach map'], ['C', 'st-sandboxes-c-reach.html', 'Who can reach what']];
  const el = document.querySelector('.topbar');
  el.insertAdjacentHTML('afterend', `<div class="alts"><span>Archived · sandbox list directions</span>${A.map(a => `<a class="${a[0] === active ? 'on' : ''}" href="${a[1]}"><b>${a[0]}</b> ${a[2]}</a>`).join('')}<a class="prev ${active === 'prev' ? 'on' : ''}" href="../st-sandboxes.html">Current list</a></div>`);
};

/* What each sandbox is working on (demo data for the details overview) */
window.KD_WORK = {
  'payments-api': {
    task: 'Add idempotency keys to the refunds endpoint so retried requests never refund twice.',
    by: 'You · 14 min ago',
    steps: [['14 min', 'read', 'Read the refunds module', '6 files in src/refunds'], ['12 min', 'plan', 'Proposed a plan', 'store keys for 24 h, return the first response on replay'], ['10 min', 'edit', 'Edited handler.ts', 'added the Idempotency-Key header check'], ['7 min', 'run', 'Ran npm test', '2 failing in idempotency.test.ts'], ['4 min', 'edit', 'Edited store.ts', 'fixed the expiry check'], ['2 min', 'deny', 'sentry.io:443 denied', 'node during npm test · not in the allowed list'], ['1 min', 'run', 'Skipped the source maps upload, ran npm test', '41 passed']],
    changes: [['src/refunds/handler.ts', 48, 12], ['src/refunds/store.ts', 31, 4], ['src/refunds/__tests__/idempotency.test.ts', 96, 0], ['docs/api/refunds.md', 8, 1]],
    commits: 2, pr: null, ahead: 'main',
    term: ['$ npm test -- refunds', ' PASS  src/refunds/__tests__/handler.test.ts', ' PASS  src/refunds/__tests__/idempotency.test.ts', ' Tests: 41 passed, 41 total', '$ npx sentry-cli sourcemaps upload ./dist', ' error: request to sentry.io denied by sandbox policy', '$ npm test', ' Tests: 41 passed, 41 total']
  },
  'payments-rel-2-4': {
    task: 'Cut release 2.4: bump the version, write release notes, publish the package.',
    by: 'You · 40 min ago',
    steps: [['30 min', 'edit', 'Bumped version to 2.4.0', 'package.json, CHANGELOG.md'], ['22 min', 'edit', 'Wrote release notes', 'from 14 merged pull requests'], ['15 min', 'run', 'Ran the release build', 'dist/ ready'], ['9 min', 'deny', 'registry.npmjs.org:443 denied', 'npm during npm publish · company rules'], ['4 min', 'run', 'Publishing through the Acme mirror', 'artifactory.acme.dev']],
    changes: [['package.json', 1, 1], ['CHANGELOG.md', 42, 0]], commits: 1, pr: null, ahead: 'main',
    term: ['$ npm publish', 'npm ERR! request to https://registry.npmjs.org/@acme%2fpayments failed', 'npm ERR! blocked by sandbox policy: host not allowed by company rules']
  },
  'payments-flaky': {
    task: 'Find and fix the flaky retry test in the payments client.',
    by: 'You · 3 h ago',
    steps: [['2 h 40', 'run', 'Ran the test 50 times', '7 failures'], ['2 h 20', 'read', 'Found the cause', 'real timers in a fake-timer test'], ['2 h 10', 'edit', 'Edited retry.test.ts', 'switched to fake timers'], ['2 h 05', 'run', 'Ran the test 200 times', '0 failures'], ['2 h', 'done', 'Opened pull request #482', 'ready for review']],
    changes: [['src/client/__tests__/retry.test.ts', 12, 9]], commits: 1, pr: ['#482', 'Fix flaky retry test', 'Open · 1 approval'], ahead: 'main',
    term: ['$ gh pr create --fill', 'https://github.com/acme/payments-api/pull/482']
  }
};
KD_WORK['k8s-upgrade-notes'] = {
  task: 'Research what changes in the Kubernetes 1.32 upgrade and write a checklist for our clusters.',
  by: 'You · 45 min ago',
  steps: [['44 min', 'read', 'Read the 1.32 release notes', 'kubernetes.io'], ['30 min', 'plan', 'Listed deprecated APIs', '4 affect our manifests'], ['18 min', 'edit', 'Wrote findings.md', '~/workspace'], ['6 min', 'edit', 'Wrote checklist.md', '12 items so far'], ['3 min', 'ask', 'Asks: target 1.31 or 1.32 first?', 'the clusters are on 1.30; skipping a version needs two upgrades']],
  changes: [['findings.md', 64, 0], ['checklist.md', 23, 0]], commits: 0, pr: null, workspace: true,
  term: ['$ ls ~/workspace', 'checklist.md  findings.md']
};
window.KD_WORK_FOR = function (s) {
  if (KD_WORK[s.n]) return KD_WORK[s.n];
  if (s.fresh) return { task: '', by: 'just now', steps: [], changes: [], commits: 0, pr: null, ahead: 'main', term: [], fresh: 1 };
  return { task: s.act === 'Idle' || s.act === 'Stopped' ? 'No task running.' : s.act + '.', by: s.when, steps: [[s.when, s.st === 'stop' ? 'done' : 'run', s.act, '']], changes: [], commits: 0, pr: null, ahead: 'main', term: [] };
};

/* Saved configs per project: a sandbox template plus every choice made once (parameters, agent, model,
   credentials, branch rule). Clicking one starts a sandbox with no further questions. */
/* D-67: a start shortcut is named after its sandbox template, never with a name of its own */
window.KD_CFG_LABEL = c => KD.byId(c.t).name.split(' · ').pop();
window.KD_CFG = {
  'acme/payments-api': [
    { id: 'dev', name: 'dev', t: 'repo-dev', agent: 'Claude Code', model: 'Claude Sonnet', params: { env: 'staging' }, branch: 'new branch from main', last: '2 h ago', runs: 23 },
    { id: 'docs', name: 'docs', t: 'repo-docs', agent: 'Goose', router: 'acme-router', params: {}, branch: 'new branch from main', last: 'yesterday', runs: 9 },
    { id: 'release', name: 'release', t: 'repo-release', agent: 'Codex', router: 'acme-router', params: {}, branch: 'new branch from main', last: '9 min ago', runs: 4 }
  ],
  'acme/billing-ui': [
    { id: 'dev', name: 'dev', t: 'user-node', agent: 'Claude Code', model: 'Claude Sonnet', params: {}, branch: 'new branch from main', last: '12 min ago', runs: 31 },
    { id: 'spike', name: 'spike', t: 'user-spike', agent: 'OpenCode', model: 'Claude Haiku', params: {}, branch: 'copy of main, no push', last: 'last week', runs: 3 }
  ],
  'acme/ledger': [{ id: 'etl', name: 'etl', t: 'org-data', agent: 'Claude Code', model: 'Claude Opus', params: {}, branch: 'new branch from main', last: '1 h ago', runs: 12 }],
  'acme/auth': [{ id: 'dev', name: 'dev', t: 'org-backend', agent: 'Claude Code', model: 'Claude Sonnet', params: {}, branch: 'new branch from main', last: '3 days ago', runs: 7 }],
  '': [{ id: 'notes', name: 'notes', t: 'builtin-scratch', agent: 'Goose', router: 'acme-router', params: {}, branch: 'empty workspace', last: '45 min ago', runs: 5 }]
};

/* A sandbox just started from a saved config (name <project>-<config>-<n>) — rebuilt so its page can open */
window.KD_FRESH = function (n) {
  if (!n || KD_SB.find(x => x.n === n)) return;
  for (const repo in KD_CFG) { const short = repo ? repo.split('/')[1] : 'scratch';
    const c = KD_CFG[repo].find(c => new RegExp('^' + short + '-' + c.name + '-\\d+$').test(n)); if (!c) continue;
    const sb = { n, repo, generic: repo ? 0 : 1, br: c.branch === 'new branch from main' ? 'kaiden/' + n.slice(short.length + 1) : 'main', t: c.t, v: 1, agent: c.agent, st: 'run', act: 'Ready · waiting for your first prompt', when: 'now', up: 'just now', fresh: 1, cfg: c.name };
    if (c.router) sb.router = c.router; else sb.model = [c.model, 'Acme Vertex AI'];
    KD_SB.unshift(sb); return; }
};
/* D-69: first run. ?first=1 shows Kaiden with nothing in it: no project, no sandbox */
if (new URLSearchParams(location.search).has('first')) { window.KD_FIRST = true; window.KD_SB = [];
  /* D-86: once the first sandbox is started, the other pages show it with the project made for it (the New sandbox page itself stays empty) */
  let m = null; try { m = JSON.parse(localStorage.getItem('kd-first-made') || 'null'); } catch (e) { /* storage unavailable */ }
  if (m && !/st-new-sandbox\.html$/.test(location.pathname)) { window.KD_MADE = m;
    const PROV = { 'Claude Code': 'Anthropic', Codex: 'OpenAI', 'Gemini CLI': 'Google' };
    KD_SB.push({ n: m.n, repo: m.repo, generic: m.repo ? 0 : 1, br: m.br || 'main', t: m.t, v: 1, agent: m.agent, model: [m.model || 'Automatic model', PROV[m.agent] || 'your account'], st: 'run', act: 'Ready · waiting for your first prompt', when: 'now', up: 'just now', fresh: 1, firstRun: 1, cfg: m.tname || 'an empty workspace' });
    if (m.repo) KD_CFG[m.repo] = [{ id: 'first', name: m.tname || 'workspace', t: m.t, agent: m.agent, model: m.model, params: {}, branch: 'new branch from main', last: 'just now', runs: 1 }]; } }
