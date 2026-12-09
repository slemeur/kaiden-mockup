/* Shared shell + demo scenario for the three template mockups. Plain JS, no build. */
(function () {
  const P = {
    pin: '<line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.8a2 2 0 0 0-1.1-1.8l-1.8-.9A2 2 0 0 1 15 10.8V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2z"/>',
    pencil: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    belloff: '<path d="M13.7 21a2 2 0 0 1-3.4 0"/><path d="M18.6 13A17.9 17.9 0 0 1 18 8"/><path d="M6.3 6.3A5.9 5.9 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 8a6 6 0 0 0-9.3-5"/><line x1="1" y1="1" x2="23" y2="23"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="9" y1="4" x2="9" y2="20"/>',
    search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    grid: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    term: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    layers: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    key: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.78 7.78 5.5 5.5 0 0 1 7.78-7.78zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    branch: '<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    chev: '<polyline points="6 9 12 15 18 9"/>',
    ban: '<circle cx="12" cy="12" r="10"/><line x1="4.9" y1="4.9" x2="19.1" y2="19.1"/>',
    bot: '<rect x="3" y="10" width="18" height="12" rx="3"/><line x1="12" y1="10" x2="12" y2="6"/><circle cx="12" cy="4" r="2"/><circle cx="8.5" cy="16" r="1"/><circle cx="15.5" cy="16" r="1"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    plug: '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v5"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
  };
  const icon = (n, cls) => `<svg class="i ${cls || ''}" viewBox="0 0 24 24">${P[n] || ''}</svg>`;

  const SCOPES = {
    org: { label: 'Company', long: 'Acme company rules', icon: 'building' },
    user: { label: 'You', long: 'Your defaults', icon: 'user' },
    repo: { label: 'Repository', long: 'acme/payments-api', icon: 'branch' },
    builtin: { label: 'Starter', long: 'Kaiden starter', icon: 'box' },
    sandbox: { label: 'This sandbox', long: 'Changed for this sandbox', icon: 'sliders' }
  };
  const scopeChip = (s, text) => `<span class="scope sc-${s}">${icon(SCOPES[s].icon)}${text || SCOPES[s].label}</span>`;

  /* ---------- scenario ---------- */
  const org = {
    name: 'Acme',
    rules: [
      { id: 'net', kind: 'Lock', text: 'Network is closed unless listed', reason: 'Nothing leaves the sandbox unnoticed.' },
      { id: 'keys', kind: 'Limit', text: 'No access to ~/.ssh, ~/.aws, ~/.kube', reason: 'Keys stay on your machine. Use Secret Vault credentials instead.', blockPaths: ['~/.ssh', '~/.aws', '~/.kube'] },
      { id: 'mirror', kind: 'Require', text: 'Packages come from artifactory.acme.dev', reason: 'Scanned mirror of npm and PyPI.', blockHosts: ['registry.npmjs.org', 'pypi.org'] },
      { id: 'models', kind: 'Limit', text: 'Models through Acme Vertex AI only', reason: 'Covered by our data agreement.' },
      { id: 'size', kind: 'Limit', text: 'Up to 4 CPU · 8 GiB per sandbox', reason: 'Shared laptop and cluster budgets.' }
    ],
    net: [{ host: 'artifactory.acme.dev', note: 'Package mirror' }, { host: 'aiplatform.googleapis.com', note: 'Models · Vertex AI' }],
    creds: [{ name: 'vertex-ai', where: 'aiplatform.googleapis.com', note: 'Model access' }],
    equip: [{ k: 'Model', v: 'Claude Sonnet · Vertex AI' }]
  };
  const me = {
    files: [{ path: '~/.gitconfig', mode: 'ro', note: 'Your git identity' }],
    equip: [{ k: 'Agent', v: 'Claude Code' }, { k: 'Skill', v: 'commit-style' }]
  };
  const PROJ = { path: 'payments-api/', mode: 'rw', note: 'Project folder' };
  const templates = [
    { id: 'repo-dev', scope: 'repo', name: 'payments-api · dev', isDefault: true, ext: 'org-backend', file: '.kaiden/templates/dev.json',
      desc: 'Day-to-day feature work against staging.',
      files: [PROJ], net: [{ host: 'github.com', note: 'Pull requests' }, { host: 'api.${env}.acme.dev', note: 'Project API · read only', param: 'env' }],
      params: [{ name: 'env', label: 'API environment', type: 'choice', options: ['staging', 'sandbox'], def: 'staging', change: 'live' }],
      creds: [{ name: 'github', where: 'github.com', note: 'Read · open pull requests' }],
      equip: [{ k: 'Image', v: 'Project image · Node 22' }, { k: 'Size', v: '2 CPU · 4 GiB' }, { k: 'Skill', v: 'review' }, { k: 'MCP', v: 'github' }] },
    { id: 'repo-docs', scope: 'repo', name: 'payments-api · docs', file: '.kaiden/templates/docs.json',
      desc: 'Write docs. Code is read-only, no network.',
      files: [{ path: 'payments-api/', mode: 'ro', note: 'Project folder' }, { path: 'payments-api/docs/', mode: 'rw', note: 'Docs only' }], net: [], creds: [],
      equip: [{ k: 'Image', v: 'Project image · Node 22' }, { k: 'Size', v: '1 CPU · 2 GiB' }, { k: 'Skill', v: 'docs-style' }] },
    { id: 'repo-release', scope: 'repo', name: 'payments-api · release', ext: 'org-backend', file: '.kaiden/templates/release.json',
      desc: 'Cut a release: push tags, publish the package.',
      files: [PROJ], net: [{ host: 'github.com', note: 'Push tags' }, { host: 'registry.npmjs.org', note: 'Publish' }],
      creds: [{ name: 'github', where: 'github.com', note: 'Read · write' }],
      equip: [{ k: 'Image', v: 'Project image · Node 22' }, { k: 'Size', v: '2 CPU · 4 GiB' }, { k: 'Skill', v: 'release-notes' }, { k: 'MCP', v: 'github' }] },
    { id: 'user-node', scope: 'user', name: 'My Node setup',
      desc: 'How you usually work on Node services.',
      files: [PROJ, { path: '~/.ssh', mode: 'ro', note: 'SSH keys' }], net: [{ host: 'github.com', note: 'Git' }],
      creds: [{ name: 'github', where: 'github.com', note: 'Read · write' }],
      equip: [{ k: 'Image', v: 'Node 22' }, { k: 'Size', v: '2 CPU · 4 GiB' }, { k: 'MCP', v: 'github' }] },
    { id: 'user-spike', scope: 'user', name: 'Offline spike',
      desc: 'Throwaway copy of the code, no network, no credentials.',
      files: [{ path: 'copy of payments-api/', mode: 'rw', note: 'Changes stay in the sandbox' }], net: [], creds: [],
      equip: [{ k: 'Image', v: 'Node 22' }, { k: 'Size', v: '2 CPU · 4 GiB' }] },
    { id: 'org-backend', scope: 'org', name: 'Acme · Backend service',
      desc: 'Blessed setup for service repositories.',
      files: [PROJ], net: [{ host: 'github.com', note: 'acme org only' }],
      creds: [{ name: 'github', where: 'github.com', note: 'Read · open pull requests' }],
      equip: [{ k: 'Image', v: 'Acme base · Node 22' }, { k: 'Size', v: '2 CPU · 4 GiB' }] },
    { id: 'org-data', scope: 'org', name: 'Acme · Data & notebooks',
      desc: 'GPU sandbox with read-only datasets.',
      files: [PROJ, { path: '~/datasets', mode: 'ro', note: 'Shared datasets' }], net: [{ host: 'datasets.acme.dev', note: 'Dataset catalog' }], creds: [],
      equip: [{ k: 'Image', v: 'Acme base · Python 3.12' }, { k: 'Size', v: '4 CPU · 8 GiB · 1 GPU' }] },
    { id: 'builtin-scratch', scope: 'builtin', name: 'Scratch workspace', noProject: true,
      desc: 'No project: an empty workspace for research, notes or experiments.',
      files: [{ path: '~/workspace', mode: 'rw', note: 'Empty folder inside the sandbox · kept until deleted' }], net: [{ host: 'docs.python.org', note: 'Documentation' }, { host: 'kubernetes.io', note: 'Documentation' }], creds: [],
      equip: [{ k: 'Image', v: 'Ubuntu 24.04 · Python 3.12' }, { k: 'Size', v: '2 CPU · 4 GiB' }] },
    { id: 'builtin-locked', scope: 'builtin', name: 'Locked down',
      desc: 'Read the code, touch nothing else.',
      files: [{ path: 'payments-api/', mode: 'ro', note: 'Project folder' }], net: [], creds: [],
      equip: [{ k: 'Image', v: 'Ubuntu 24.04' }, { k: 'Size', v: '1 CPU · 2 GiB' }] },
    { id: 'builtin-node', scope: 'builtin', name: 'Node.js',
      desc: 'Node toolchain with the npm registry.',
      files: [PROJ], net: [{ host: 'registry.npmjs.org', note: 'npm registry' }], creds: [],
      equip: [{ k: 'Image', v: 'Node 22' }, { k: 'Size', v: '2 CPU · 4 GiB' }] },
    { id: 'builtin-python', scope: 'builtin', name: 'Python',
      desc: 'Python toolchain with PyPI.',
      files: [PROJ], net: [{ host: 'pypi.org', note: 'Python packages' }, { host: 'files.pythonhosted.org', note: 'Python packages' }], creds: [],
      equip: [{ k: 'Image', v: 'Python 3.12' }, { k: 'Size', v: '2 CPU · 4 GiB' }] },
    { id: 'builtin-go', scope: 'builtin', name: 'Go',
      desc: 'Go toolchain with the module proxy.',
      files: [PROJ], net: [{ host: 'proxy.golang.org', note: 'Go modules' }, { host: 'sum.golang.org', note: 'Checksum database' }], creds: [],
      equip: [{ k: 'Image', v: 'Go 1.23' }, { k: 'Size', v: '2 CPU · 4 GiB' }] },
    { id: 'builtin-java', scope: 'builtin', name: 'Java',
      desc: 'JDK 21 with Maven Central.',
      files: [PROJ], net: [{ host: 'repo.maven.apache.org', note: 'Maven Central' }], creds: [],
      equip: [{ k: 'Image', v: 'Temurin 21' }, { k: 'Size', v: '4 CPU · 8 GiB' }] }
  ];
  const byId = id => templates.find(t => t.id === id);

  /* effective = company rules ⊓ (template ⊕ my defaults ⊕ sandbox tweaks) */
  function resolve(id, opt) {
    opt = Object.assign({ org: true, me: true, removed: [], added: [], params: {} }, opt || {});
    const t = byId(id), pv = {}; (t.params || []).forEach(p => pv[p.name] = opt.params[p.name] || p.def);
    const sub = v => String(v).replace(/\$\{(\w+)\}/g, (m, n) => pv[n] || m);
    const out = { t, files: [], net: [], creds: [], equip: [], clipped: [] };
    const push = (sec, item, src) => {
      const key = sec + ':' + (item.path || item.host || item.name || (item.k + item.v));
      const row = Object.assign({}, item, { src, key });
      if (opt.org && sec === 'files') { const r = org.rules.find(r => (r.blockPaths || []).some(p => item.path.startsWith(p))); if (r) row.clip = r; }
      if (opt.org && sec === 'net') { const r = org.rules.find(r => (r.blockHosts || []).includes(item.host)); if (r) row.clip = r; }
      if (opt.removed.includes(key)) row.removed = true;
      const dup = out[sec].find(x => x.key === key);
      if (dup) return;
      out[sec].push(row); if (row.clip) out.clipped.push(row);
    };
    t.files.forEach(f => push('files', f, t.scope));
    if (opt.me) me.files.forEach(f => push('files', f, 'user'));
    if (opt.org) org.net.forEach(n => push('net', n, 'org'));
    t.net.forEach(n => push('net', Object.assign({}, n, { host: sub(n.host), raw: n.host }), t.scope));
    opt.added.forEach(n => push('net', n, 'sandbox'));
    if (opt.org) org.creds.forEach(c => push('creds', c, 'org'));
    t.creds.forEach(c => push('creds', c, t.scope));
    if (opt.me) me.equip.filter(e => e.k === 'Agent').forEach(e => push('equip', e, 'user'));
    if (opt.org) org.equip.forEach(e => push('equip', e, 'org'));
    t.equip.forEach(e => push('equip', e, t.scope));
    if (opt.me) me.equip.filter(e => e.k !== 'Agent').forEach(e => push('equip', e, 'user'));
    const live = a => a.filter(x => !x.clip && !x.removed);
    out.count = { read: live(out.files).length, write: live(out.files).filter(f => f.mode === 'rw').length, hosts: live(out.net).length, creds: live(out.creds).length };
    return out;
  }
  const sentence = r => {
    const c = r.count;
    return `Can change <b>${c.write}</b> folder${c.write === 1 ? '' : 's'}, read <b>${c.read - c.write}</b> more, reach <b>${c.hosts}</b> host${c.hosts === 1 ? '' : 's'}, use <b>${c.creds}</b> credential${c.creds === 1 ? '' : 's'}.`;
  };

  /* ---------- shell ---------- */
  function mount(active, crumb, set) {
    const up = location.pathname.includes('/archive/') ? '../' : '';
    const nav = [['shield', 'Sandboxes', 1], ['layers', 'Templates']];
    const st = set === 'st';
    const opts = st ? [['F', 'st-new-sandbox.html?first=1', 'First run'], ['P', 'st-sandboxes.html?project=acme%2Fpayments-api', 'Project page'], ['S', 'st-sandboxes.html', 'Sandboxes list'], ['N', 'st-new-sandbox.html', 'New sandbox'], ['T', 'st-templates.html', 'Sandbox templates list'], ['W', 'st-templates.html#new', 'New template'], ['E', 'st-editor.html?from=repo', 'Template editor'], ['M', 'st-map-scale.html', 'Map at scale']] : [['A', 'option-a-gallery.html', 'Gallery + Passport'], ['B', 'option-b-map.html', 'Boundary Map'], ['C', 'option-c-layers.html', 'Launch sentence + Layers']];
    if (st) { const sb = active === 'N' || active === 'S'; nav[1] = ['layers', 'Templates', !sb]; nav[0] = ['shield', 'Sandboxes', sb]; }
    document.body.insertAdjacentHTML('afterbegin',
      `<div class="mockbar"><b>${st ? 'Sandbox templates · round 2' : 'Project templates · round 1'}</b>${opts.map(o => `<a class="${o[0] === (window.KD_FIRST ? 'F' : active) ? 'on' : ''}" href="${up}${o[1]}">${st ? '' : 'Option ' + o[0] + ' · '}${o[2]}</a>`).join('')}<span class="sp"></span>${st ? `<button class="ent-tg ${ent() ? 'on' : ''}" id="enttg" title="S10: company templates and catalogs are out of the main flow by default. Turn them on to show the enterprise vision.">Company templates<i>${ent() ? 'On' : 'Off'}</i></button>` : ''}<a href="${up}index.html">Overview</a><a href="${up}../project-templates-spec.md">Spec</a><a href="${up}../decisions.md">Decisions</a></div>`);
    if (st) { document.querySelector('.app').insertAdjacentHTML('afterbegin', sidebar(active, up)); bindSidebar(up); } else document.querySelector('.app').insertAdjacentHTML('afterbegin',
      `<nav class="sidebar">${nav.map(n => `<a class="nav-item ${n[2] ? 'active' : ''}" href="${st ? up + (n[1] === 'Sandboxes' ? 'st-sandboxes.html' : 'st-templates.html') : '#'}">${icon(n[0])}<span>${n[1]}</span></a>`).join('')}<div class="nav-spacer"></div><a class="nav-item" href="#">${icon('gear')}<span>Settings</span></a></nav>`);
    document.querySelector('.main').insertAdjacentHTML('afterbegin',
      `<div class="topbar"><span class="crumb">${st && !['N', 'S', 'P', 'F'].includes(active) ? 'Sandbox templates' : st && new URLSearchParams(location.search).get('project') ? 'Projects' : 'Sandboxes'}</span><span class="sep">›</span><span>${crumb}</span><span class="sp"></span><span id="topbar-extra"></span></div>`);
    document.body.insertAdjacentHTML('beforeend',
      `<div class="statusbar">${(() => { const SB = window.KD_SB || [], run = SB.filter(x => x.st === 'run').length, need = SB.filter(x => x.st === 'need').length;
        return `<span class="sbs">${run} running</span>${need ? `<span class="sbs need">${need} waiting for you</span>` : ''}`; })()}<span class="sbs gw"><span class="dot"></span>OpenShell · local gateway</span><span class="sp"></span>${ent() ? `<span class="pill" style="color:var(--sc-org);border-color:color-mix(in srgb,var(--sc-org) 35%,transparent)">${icon('building')}Acme company rules · v12</span>` : ''}</div><div class="toast" id="toast"></div>`);
  }
  /* back goes to the list you came from: All sandboxes, Waiting, or a project's page (D-50) */
  if (/st-sandboxes\.html$/.test(location.pathname)) { try { localStorage.setItem('kd-back', 'st-sandboxes.html' + location.search.replace(/[?&](start|added|new)=[^&]*/g, '').replace(/^&/, '?')); } catch (e) { /* ignore */ } }
  const backTo = () => { let u = null; try { u = localStorage.getItem('kd-back'); } catch (e) { /* ignore */ } u = u || 'st-sandboxes.html'; const q = new URLSearchParams(u.split('?')[1] || ''), pr = q.get('project');
    return { href: u, label: pr ? 'Back to ' + (pr === 'none' ? 'No project' : pr.split('/').pop()) : q.get('f') === 'need' ? 'Back to Waiting' : 'Back to all sandboxes' }; };
  /* S10: company templates are an option of the mockup, off by default */
  const ent = () => !!store('kd-enterprise');
  const offered = t => !!t && (ent() || t.scope !== 'org');
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#enttg')) { store('kd-enterprise', !ent()); location.reload(); } });

  /* ---------- round 2 sidebar: a few top-level objects, then the projects people work on (after Orca) ---------- */
  const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
  const ago = w => { const m = String(w || '').match(/(\d+)\s*(min|h|day)/); if (/yesterday/.test(w)) return '1d'; if (/^now$/.test(w)) return 'now'; return m ? m[1] + (m[2] === 'min' ? 'm' : m[2] === 'h' ? 'h' : 'd') : ''; };
  const hue = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
  /* a project is a folder, a git repository or a blank project: the icon says which (D-57) */
  const PJ_DEMO = { 'acme/ledger': 'git', 'acme/docs-site': 'git' };
  const projectKind = id => { if (!id || id === 'none') return 'none'; const p = (window.KD_FIRST ? madeProject() : store('kd-projects') || []).find(x => x.id === id); return p ? (p.kind === 'empty' ? 'blank' : p.kind) : PJ_DEMO[id] || 'folder'; };
  const PJ_KIND = { folder: ['folder', 'Folder on this computer'], git: ['branch', 'Git repository, cloned in the sandbox'], blank: ['box', 'Blank project'], none: ['box', 'No project'] };
  const projectIcon = id => icon(PJ_KIND[projectKind(id)][0]);
  const ini = s => s.split(/[-_]/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const AG = n => ['Claude Code', 'Codex', 'Goose', 'OpenCode', 'Gemini CLI'].includes(n) ? `<img class="nv-ag" src="${'assets/agents/' + n.toLowerCase().replace(/ /g, '-')}.png" alt="${n}" title="${n}">` : `<span class="nv-ag">${icon('bot')}</span>`;
  let quick = null;
  function quickMenu(rp, name, up) {
    const cfg = (window.KD_CFG || {})[rp] || [], enc = rp ? encodeURIComponent(rp) : 'none';
    return `<div class="nv-qm"><h6>Start in ${name}</h6>${cfg.map(c => `<a href="${up}st-sandboxes.html?project=${enc}&start=${c.id}">${icon('play')}<b>${window.KD_CFG_LABEL(c)}</b><small>${c.agent}</small></a>`).join('') || '<p>Nothing on the Start button yet.</p>'}
      <hr><a class="sub" href="${up}st-new-sandbox.html?repo=${enc}">${icon('plus')}New sandbox…</a></div>`;
  }
  function sidebar(active, up) {
    const SB = window.KD_SB || [], QS = new URLSearchParams(location.search), page = location.pathname.split('/').pop();
    const cur = page === 'st-sandbox.html' ? (QS.get('n') || 'payments-api') : null, proj = page === 'st-sandboxes.html' ? QS.get('project') : null, need = page === 'st-sandboxes.html' && QS.get('f') === 'need';
    const closed = store('kd-pj-closed') || [];
    const nNeed = SB.filter(s => s.st === 'need').length;
    const prim = [['inbox', 'Waiting', 'st-sandboxes.html?f=need', need, nNeed ? `<span class="nv-cnt need">${nNeed}</span>` : ''],
      ['shield', 'All sandboxes', 'st-sandboxes.html', page === 'st-sandboxes.html' && !proj && !need, ''],
      ['layers', 'Sandbox templates', 'st-templates.html', /st-(templates|editor|map)/.test(page), '']];
    const pins = store('kd-pins') || [], pinned = k => pins.includes(k);
    const repos = [...new Set(SB.map(s => s.repo).concat(addedProjects().map(p => p.id)))].sort((a, b) => (a === '') - (b === '') || pinned('p:' + b) - pinned('p:' + a));
    const rank = s => s.st === 'need' ? 0 : s.st === 'run' ? 1 : 2;
    const sorted = l => l.map((s, i) => [s, i]).sort((a, b) => (store('kd-pins') || []).includes('s:' + b[0].n) - (store('kd-pins') || []).includes('s:' + a[0].n) || rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(x => x[0]);
    const pj = rp => {
      const name = rp ? rp.split('/')[1] : 'No project', list = SB.filter(s => s.repo === rp), open = !closed.includes(rp || '-'), href = up + 'st-sandboxes.html?project=' + (rp ? encodeURIComponent(rp) : 'none');
      const needs = list.filter(s => s.st === 'need').length;
      return `<div class="nv-pj ${open ? 'open' : ''}" data-pj="${rp || '-'}">
        <div data-pjh="${rp || '-'}" class="nv-pj-h ${proj === (rp || 'none') ? 'on' : ''}"><button class="nv-tw" data-tw="${rp || '-'}" title="${open ? 'Collapse' : 'Expand'}">${icon('chev')}</button>
          <a href="${href}" title="${rp || 'No project'}">${rp ? `<span class="nv-av" title="${PJ_KIND[projectKind(rp)][1]}">${icon('folder')}</span>` : `<span class="nv-av none">${icon('box')}</span>`}<b>${name}</b>${window.KD_MADE && window.KD_MADE.repo === rp ? '<span class="nv-new" title="Kaiden added this project when you started your first sandbox">New</span>' : ''}${pinned('p:' + (rp || '-')) ? `<span class="nv-pin">${icon('pin')}</span>` : ''}${(!open || store('kd-sb-mini')) && needs ? `<span class="nv-nd" title="${needs} need you"></span>` : ''}</a>
          <button class="nv-add" data-quick="${rp || '-'}" title="Start a sandbox in ${name}">${icon('plus')}</button>${quick === (rp || '-') ? quickMenu(rp, name, up) : ''}</div>
        ${open ? sorted(list).map(s => `<a data-sbx="${s.n}" class="nv-sbx st-${s.st} ${s.err ? 'err' : ''} ${cur === s.n ? 'on' : ''}" href="${up}st-sandbox.html?n=${s.n}" title="${s.n} · ${((window.KD_ST || {})[s.st] || [""])[0]} · ${s.agent} · ${s.act}">
          <span class="nv-dt"></span><span class="nv-nm">${rp && s.n.startsWith(name + '-') ? s.n.slice(name.length + 1) : rp && s.n === name ? ((byId(s.t) || { name: s.n }).name.split(' · ').pop().toLowerCase().replace(/[^a-z0-9]+/g, '-')) : s.n}</span>${pinned('s:' + s.n) ? `<span class="nv-pin">${icon('pin')}</span>` : ''}<span class="nv-hov">${AG(s.agent)}<span class="nv-age">${ago(s.when)}</span></span></a>`).join('') : ''}</div>`;
    };
    const mini = store('kd-sb-mini') || false;
    return `<nav class="sb2 ${mini ? 'mini' : ''}">
      <div class="sb-top"><img class="nv-logo" src="${up}assets/kaiden-logo.png" alt="Kaiden"><b>Kaiden</b><span class="sp"></span><button class="nv-ib" data-mini="1" title="${mini ? 'Expand' : 'Collapse'} sidebar">${icon('panel')}</button></div>
      <button class="sb-search" data-jump="1" title="Search (⌘K)">${icon('search')}<span>Search</span><kbd>⌘K</kbd></button>
      <div class="sb-prim">${prim.map(p => `<a class="sb-i ${p[3] ? 'on' : ''}" href="${up}${p[2]}" title="${p[1] === 'Waiting' ? 'Agents that asked you something. Only known for sessions connected through ACP.' : p[1]}">${icon(p[0])}<span>${p[1]}</span>${p[4]}</a>`).join('')}</div>
      <div class="sb-sec"><span>Projects</span><span class="sp"></span>
        <button class="nv-ib" data-addp="1" title="Add a project">${icon('plus')}</button></div>
      <div class="sb-tree scroll">${repos.map(pj).join('')}</div>
      <div class="sb-bot"><a class="nv-ib" href="#" title="Settings">${icon('gear')}</a><a class="nv-ib" href="#" title="Help">${icon('help')}</a><span class="sp"></span>${ent() ? `<span class="nv-rules" title="Acme company rules v12 apply to every sandbox">${icon('building')}Acme</span>` : ''}</div>
    </nav>`;
  }
  function bindSidebar(up) {
    const nav = document.querySelector('.sb2'), redraw = () => { const a = document.querySelector('.sb-tree').scrollTop; nav.outerHTML = sidebar(null, up).replace('<nav class="sb2">', '<nav class="sb2">'); bindSidebar(up); document.querySelector('.sb-tree').scrollTop = a; };
    nav.querySelectorAll('[data-tw]').forEach(b => b.onclick = () => { const c = store('kd-pj-closed') || [], k = b.dataset.tw; store('kd-pj-closed', c.includes(k) ? c.filter(x => x !== k) : c.concat(k)); redraw(); });
    nav.querySelectorAll('[data-quick]').forEach(b => b.onclick = e => { e.stopPropagation(); quick = quick === b.dataset.quick ? null : b.dataset.quick; redraw(); });
    if (!bindSidebar.doc) { bindSidebar.doc = 1; document.addEventListener('click', e => { if (quick && !e.target.closest('.nv-qm')) { quick = null; KD.sidebarRedraw(); } }); }
    KD.sidebarRedraw = redraw;
    nav.querySelectorAll('[data-addp]').forEach(b => b.onclick = e => { e.stopPropagation(); addProject(up); });
    nav.querySelectorAll('[data-sbx]').forEach(a => a.oncontextmenu = e => { e.preventDefault(); sandboxMenu(e, a.dataset.sbx, up); });
    nav.querySelectorAll('[data-pjh]').forEach(a => a.oncontextmenu = e => { e.preventDefault(); projectMenu(e, a.dataset.pjh, up); });
    nav.querySelectorAll('[data-mini]').forEach(b => b.onclick = () => { store('kd-sb-mini', !store('kd-sb-mini')); redraw(); });
    nav.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => jump(up));
  }
  /* ---------- Add a project: the same three choices as a new sandbox ---------- */
  const madeProject = () => { const m = window.KD_MADE; return m && m.repo ? [{ id: m.repo, kind: m.kind === 'git' ? 'git' : 'folder', path: m.path || '', url: m.url || '', made: 1 }] : []; };
  const addedProjects = () => window.KD_FIRST ? madeProject() : store('kd-projects') || [];
  /* D-86: inside the first-run story, links keep ?first so the pages stay on the new user's Kaiden (New sandbox and the mockup bar excepted) */
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (!window.KD_FIRST || !a || a.closest('.mockbar')) return; const h = a.getAttribute('href');
    if (/^(\.\.\/)?st-(?!new-sandbox)[\w-]+\.html/.test(h) && !/[?&]first=/.test(h)) a.setAttribute('href', h.replace(/(\.html)(\?)?/, (x, ext, q) => ext + '?first=1' + (q ? '&' : ''))); }, true);
  const KNOWN = { 'acme/payments-api': ['.kaiden/templates: 3 sandbox templates', '.devcontainer: Node 22', 'git remote github.com/acme/payments-api'], 'acme/billing-ui': ['package.json: React, Vite', 'git remote github.com/acme/billing-ui'] };
  const projectInfo = id => addedProjects().find(p => p.id === id) || null;
  function addProject(up) {
    let el = document.getElementById('ap');
    if (!el) { document.body.insertAdjacentHTML('beforeend', '<div class="ap" id="ap"><div class="ap-c" id="apc"></div></div>'); el = document.getElementById('ap'); el.onclick = e => { if (e.target === el) el.classList.remove('on'); }; }
    const st = { kind: 'folder', path: '~/Dev/acme/', url: 'https://github.com/acme/', name: 'my-project' };
    const idOf = () => { const v = st.kind === 'folder' ? st.path : st.kind === 'git' ? st.url : 'local/' + st.name; const m = v.replace(/\.git$/, '').replace(/\/$/, '').match(/([^/]+\/[^/]+)$/); return m ? m[1] : ''; };
    const draw = () => {
      const id = idOf(), name = id.split('/')[1] || '', exists = !!id && ((window.KD_SB || []).some(s => s.repo === id) || addedProjects().some(p => p.id === id));
      const found = st.kind === 'empty' ? ['Creates ~/Dev/' + st.name + ' with git init', 'No sandbox template yet: you pick one for the first sandbox'] : KNOWN[id] || (name ? (st.kind === 'git' ? ['Nothing is copied to this computer: each sandbox clones the repository', 'Templates in .kaiden/templates are read from the remote'] : ['Looks for .kaiden/templates, .devcontainer, package.json and the git remote']) : []);
      document.getElementById('apc').innerHTML = `<div class="ap-h"><b>Add a project</b><span>A project is the code your sandboxes work on.</span><button class="ap-x" data-apx="1">${icon('x')}</button></div>
        <div class="ap-srcs">${[['folder', 'folder', 'A folder on this computer', 'Code you already have'], ['git', 'branch', 'A git repository', 'Cloned in each sandbox'], ['empty', 'plus', 'A new empty project', 'Start from a blank folder']].map(o => `<button class="ap-src ${st.kind === o[0] ? 'on' : ''}" data-apk="${o[0]}"><span class="pi">${icon(o[1])}</span><span><b>${o[2]}</b><small>${o[3]}</small></span></button>`).join('')}</div>
        <div class="ap-f">${st.kind === 'folder' ? `<div class="ap-in">${icon('folder')}<input id="apv" value="${st.path}" spellcheck="false"><button class="btn sm" data-apb="1">Browse…</button></div>`
          : st.kind === 'git' ? `<div class="ap-in">${icon('branch')}<input id="apv" value="${st.url}" placeholder="https://github.com/org/repo" spellcheck="false"></div>`
          : `<div class="ap-in">${icon('box')}<span class="pre">~/Dev/</span><input id="apv" value="${st.name}" spellcheck="false"></div>`}
          ${exists ? `<div class="ap-found warn">${icon('info')}<span><b>${name}</b> is already one of your projects.</span><a href="${up}st-sandboxes.html?project=${encodeURIComponent(id)}">Open it</a></div>`
            : found.length ? `<div class="ap-found">${found.map(f => `<span>${icon('check')}${f}</span>`).join('')}</div>` : ''}</div>
        <div class="ap-ft"><span class="muted">${name && !exists ? `Appears in the sidebar as <b>${name}</b>` : ''}</span><button class="btn" data-apx="1">Cancel</button><button class="btn primary" data-apgo="1" ${name && !exists ? '' : 'disabled'}>Add project</button></div>`;
      const v = document.getElementById('apv'); v.oninput = () => { st[st.kind === 'folder' ? 'path' : st.kind === 'git' ? 'url' : 'name'] = v.value; const pos = v.selectionStart; draw(); const n = document.getElementById('apv'); n.focus(); n.setSelectionRange(pos, pos); };
      el.querySelectorAll('[data-apk]').forEach(b => b.onclick = () => { st.kind = b.dataset.apk; draw(); const n = document.getElementById('apv'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); });
      el.querySelectorAll('[data-apb]').forEach(b => b.onclick = () => { st.path = '~/Dev/acme/payments-api'; draw(); });
      el.querySelectorAll('[data-apx]').forEach(b => b.onclick = () => el.classList.remove('on'));
      el.querySelectorAll('[data-apgo]').forEach(b => b.onclick = () => { store('kd-projects', addedProjects().concat({ id, kind: st.kind, path: st.kind === 'folder' ? st.path : st.kind === 'empty' ? '~/Dev/' + st.name : '', url: st.kind === 'git' ? st.url : '' })); location.href = up + 'st-sandboxes.html?project=' + encodeURIComponent(id) + '&added=1'; });
    };
    el.classList.add('on'); draw(); setTimeout(() => { const v = document.getElementById('apv'); v.focus(); v.setSelectionRange(v.value.length, v.value.length); }, 30);
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('ap')) document.getElementById('ap').classList.remove('on'); if (e.key === 'Enter' && document.getElementById('ap') && document.getElementById('ap').classList.contains('on')) { const g = document.querySelector('[data-apgo]'); if (g && !g.disabled) g.click(); } });

  /* ---------- collapsible right panel: one toggle in the top bar, remembered per screen ---------- */
  function rightPanel(key, sel, label) {
    const box = document.querySelector(sel || '.page'), k = 'kd-rp-' + key; if (!box) return;
    const set = off => { box.classList.toggle('rp-off', off); store(k, off); const b = document.getElementById('rptg'); if (b) { b.classList.toggle('on', !off); b.title = `${off ? 'Show' : 'Hide'} ${label || 'the side panel'} (⌘.)`; } setTimeout(() => window.dispatchEvent(new Event('resize')), 30); };
    document.getElementById('topbar-extra').insertAdjacentHTML('beforeend', `<button class="rp-tg" id="rptg">${icon('panel')}</button>`);
    document.getElementById('rptg').onclick = () => set(!box.classList.contains('rp-off'));
    document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key === '.') { e.preventDefault(); set(!box.classList.contains('rp-off')); } });
    set(!!store(k));
    return { show: () => set(false), hide: () => set(true), hidden: () => box.classList.contains('rp-off') };
  }

  /* ---------- right-click menus (after Orca): same grouping for sandboxes and projects ---------- */
  function ctxMenu(e, items) {
    document.querySelectorAll('.cm').forEach(m => m.remove()); document.querySelectorAll('.ctx').forEach(x => x.classList.remove('ctx'));
    const tgt = e.currentTarget || e.target; if (tgt && tgt.classList) tgt.classList.add('ctx');
    const done = () => { if (tgt && tgt.classList) tgt.classList.remove('ctx'); };
    const html = list => `<div class="cm">${list.map(it => it === '-' ? '<hr>' : it.h ? `<h6>${it.h}</h6>` : `<div role="menuitem" class="cm-i ${it.danger ? 'danger' : ''} ${it.sub ? 'has' : ''} ${it.off ? 'off' : ''}">${icon(it.i || 'dot')}<span>${it.l}</span>${it.k ? `<kbd>${it.k}</kbd>` : ''}${it.sub ? `<span class="cm-ar">${icon('chev')}</span>${html(it.sub).replace('class="cm"', 'class="cm sub"')}` : ''}</div>`).join('')}</div>`;
    document.body.insertAdjacentHTML('beforeend', html(items));
    const m = document.body.lastElementChild, W = window.innerWidth, H = window.innerHeight;
    m.style.left = Math.min(e.clientX, W - 250) + 'px'; m.style.top = Math.min(e.clientY, H - m.offsetHeight - 10) + 'px';
    const all = []; const walk = l => l.forEach(it => { if (it && typeof it === 'object' && Array.isArray(it.sub)) walk(it.sub); all.push(it); }); walk(items);
    m.querySelectorAll('.cm-i').forEach(b => b.onclick = ev => { ev.stopPropagation(); const lbl = b.querySelector('span').textContent, it = all.find(x => x && x.l === lbl); if (!it || it.sub || it.off) return; m.remove(); done(); if (it.href) location.href = it.href; else if (it.a) it.a(); });
    setTimeout(() => document.addEventListener('click', function off() { m.remove(); done(); document.removeEventListener('click', off); }), 0);
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { document.querySelectorAll('.cm').forEach(m => m.remove()); document.querySelectorAll('.ctx').forEach(x => x.classList.remove('ctx')); } });
  const togglePin = k => { const p = store('kd-pins') || []; store('kd-pins', p.includes(k) ? p.filter(x => x !== k) : p.concat(k)); KD.sidebarRedraw && KD.sidebarRedraw(); };
  const OPENERS = [['term', 'Kaiden terminal'], ['monitor', 'VS Code'], ['monitor', 'Orca'], ['monitor', 'HerdR']];
  function sandboxMenu(e, n, up) {
    const s = (window.KD_SB || []).find(x => x.n === n); if (!s) return;
    const live = s.st === 'need' || s.st === 'run', enc = s.repo ? encodeURIComponent(s.repo) : 'none', pin = (store('kd-pins') || []).includes('s:' + n), t = (s, m) => () => toast(m);
    ctxMenu(e, [
      { i: 'term', l: 'Open', k: '↵', href: up + 'st-sandbox.html?n=' + n },
      { i: 'arrow', l: 'Open in', sub: OPENERS.slice(1).concat([['term', 'A separate window']]).map(o => ({ i: o[0], l: o[1], a: t(s, `Opening <b>${n}</b> in ${o[1]}`) })) },
      '-',
      live ? { i: 'stop', l: 'Stop', a: t(s, `Stopping <b>${n}</b>. Its files and settings are kept`) } : { i: 'play', l: 'Start', a: t(s, `Starting <b>${n}</b>`) },
      { i: 'refresh', l: 'Restart', off: !live, a: t(s, `Restarting <b>${n}</b>`) },
      { i: 'belloff', l: 'Mute notifications', a: t(s, `<b>${n}</b> will not notify you; it still shows in Waiting`) },
      '-',
      { i: 'pencil', l: 'Rename…', a: t(s, 'Rename: inline edit of the name') },
      { i: 'pin', l: pin ? 'Unpin' : 'Pin to top', a: () => togglePin('s:' + n) },
      '-',
      { i: 'copy', l: 'Clone', href: `${up}st-new-sandbox.html?t=${s.t}&repo=${enc}&from=${n}` },
      { i: 'play', l: 'Add to the Start button…', href: `${up}st-new-sandbox.html?t=${s.t}&repo=${enc}&from=${n}&save=1` },
      { i: 'layers', l: 'Save as template…', href: up + 'st-editor.html?from=sandbox' },
      { i: 'copy', l: 'Copy', sub: [{ i: 'shield', l: 'Name', a: t(s, `Copied <b>${n}</b>`) }, { i: 'branch', l: 'Branch', off: !s.br, a: t(s, `Copied <b>${s.br}</b>`) }, { i: 'term', l: 'Shell command', a: t(s, `Copied <b>kdn open ${n}</b>`) }] },
      '-',
      { i: 'trash', l: 'Delete sandbox…', danger: 1, a: t(s, `Delete <b>${n}</b>: a confirmation would list what is lost (uncommitted changes on ${s.br || 'the workspace'})`) }
    ]);
  }
  function projectMenu(e, k, up) {
    const rp = k === '-' ? '' : k, name = rp ? rp.split('/')[1] : 'No project', enc = rp ? encodeURIComponent(rp) : 'none', cfg = (window.KD_CFG || {})[rp] || [];
    const live = (window.KD_SB || []).filter(s => s.repo === rp && (s.st === 'run' || s.st === 'need')).length, pin = (store('kd-pins') || []).includes('p:' + k);
    ctxMenu(e, [
      { h: name },
      { i: 'play', l: 'Start a sandbox', sub: cfg.map(c => ({ i: 'play', l: window.KD_CFG_LABEL(c), href: `${up}st-sandboxes.html?project=${enc}&start=${c.id}` })).concat([{ i: 'plus', l: 'New sandbox…', href: `${up}st-new-sandbox.html?repo=${enc}` }]) },
      { i: 'eye', l: 'Open project page', href: `${up}st-sandboxes.html?project=${enc}` },
      { i: 'layers', l: 'Sandbox templates', href: `${up}st-sandboxes.html?project=${enc}#templates` },
      '-',
      { i: 'folder', l: 'Open folder in', off: !rp, sub: [['folder', 'Finder'], ['monitor', 'VS Code'], ['term', 'Terminal']].map(o => ({ i: o[0], l: o[1], a: () => toast(`Opening ~/Dev/${rp} in ${o[1]}`) })) },
      { i: 'copy', l: 'Copy', off: !rp, sub: [{ i: 'folder', l: 'Path', a: () => toast(`Copied <b>~/Dev/${rp}</b>`) }, { i: 'branch', l: 'Remote URL', a: () => toast(`Copied <b>github.com/${rp}</b>`) }] },
      '-',
      { i: 'pin', l: pin ? 'Unpin' : 'Pin to top', a: () => togglePin('p:' + k) },
      { i: 'belloff', l: 'Mute notifications', a: () => toast(`Sandboxes in <b>${name}</b> will not ask for you`) },
      { i: 'pencil', l: 'Rename…', off: !rp, a: () => toast('Rename: changes the display name only, not the folder') },
      { i: 'stop', l: `Stop all sandboxes${live ? ' (' + live + ')' : ''}`, off: !live, a: () => toast(`Stopping ${live} sandboxes in <b>${name}</b>. Files and settings are kept`) },
      '-',
      { i: 'x', l: 'Remove from Kaiden…', danger: 1, off: !rp, a: () => toast(`Remove <b>${name}</b>: its sandboxes are stopped and deleted, the folder on disk is not touched`) }
    ]);
  }

  /* ---------- starting a sandbox: one dialog for the wizard and for saved configs ---------- */
  // o: { name, sub, agentImg, agentName, steps: [[label, detail, ms, logLines[]]], fail: { at, title, msg, log[], fix: [label, href|null] }, open, onDone }
  function startSandbox(o) {
    let el = document.getElementById('sdlg');
    if (!el) { document.body.insertAdjacentHTML('beforeend', '<div class="sdlg" id="sdlg"><div class="sd-c" id="sdc"></div></div>'); el = document.getElementById('sdlg'); }
    const t0 = Date.now(), log = [], ts = () => { const d = Math.floor((Date.now() - t0) / 100) / 10; return ('0' + d.toFixed(1)).slice(-4) + 's'; };
    let i = 0, failed = false, done = false, showLog = false, failNow = o.fail;
    const draw = () => {
      const pct = done ? 100 : Math.round(i / o.steps.length * 100);
      document.getElementById('sdc').innerHTML = `<div class="sd-h"><img src="${o.agentImg}" alt=""><div><h3>${failed ? `Couldn't start ${o.name}` : done ? `${o.name} is ready` : `Starting ${o.name}…`}</h3><p>${o.sub}</p></div></div>
        <div class="sd-steps">${o.steps.map((st, k) => { const cls = failed && k === i ? 'fail' : k < i || done ? 'ok' : k === i && !failed ? 'run' : '';
          return `<div class="sd-s ${cls}"><span class="b">${cls === 'fail' ? icon('x') : icon('check')}</span><span class="l">${st[0]}</span><small>${st[1]}</small></div>${cls === 'fail' ? `<div class="sd-err"><b>${failNow.title}</b><p>${failNow.msg}</p></div>` : ''}`; }).join('')}</div>
        <div class="sd-bar ${failed ? 'fail' : done ? 'ok' : ''}"><i style="width:${failed ? Math.max(pct, 8) : pct}%"></i></div>
        <button class="sd-lt" id="sdlt">${icon('term')}${showLog ? 'Hide log' : 'Show log'}<span>${log.length} lines</span></button>
        ${showLog ? `<pre class="sd-log" id="sdlog">${log.map(l => `<span class="${l[2] || ''}"><i>${l[0]}</i> ${l[1]}</span>`).join('\n')}</pre>` : ''}
        <div class="sd-f">${failed
          ? `<button class="btn" data-sd="copy">${icon('copy')}Copy log</button>${o.editHref ? `<a class="btn" href="${o.editHref}">Change and start…</a>` : ''}<span class="sp"></span>${failNow.fix ? `<button class="btn" data-sd="fix">${failNow.fix}</button>` : ''}<button class="btn primary" data-sd="retry">${icon('refresh')}Retry</button>`
          : done ? `<button class="btn" data-sd="close">Close</button><span class="sp"></span><a class="btn primary" href="${o.open}">${icon('term')}Open</a>`
          : `<button class="btn" data-sd="bg" title="Keep starting in the background; a notification says when it's ready">Run in background</button><span class="sp"></span><button class="btn primary" disabled>${icon('term')}Open</button>`}</div>`;
      document.getElementById('sdlt').onclick = () => { showLog = !showLog; draw(); };
      const lg = document.getElementById('sdlog'); if (lg) lg.scrollTop = lg.scrollHeight;
      el.querySelectorAll('[data-sd]').forEach(b => b.onclick = () => {
        const a = b.dataset.sd;
        if (a === 'close' || a === 'bg') { el.classList.remove('on'); if (a === 'bg') toast(`<b>${o.name}</b> keeps starting in the background`); }
        if (a === 'copy') toast('Log copied');
        if (a === 'fix') { toast(failNow.fixMsg || 'Fixed'); if (failNow.close) { el.classList.remove('on'); const g = document.getElementById('giturl'); if (g) { g.focus(); g.select(); } } }
        if (a === 'retry') { failed = false; failNow = null; log.push([ts(), '— retry —', 'dim']); draw(); setTimeout(step, 400); }
      });
    };
    const step = () => {
      if (failNow && i === failNow.at) { (failNow.log || []).forEach(l => log.push([ts(), l, 'er'])); failed = true; showLog = true; draw(); return; }
      if (i === o.steps.length) { done = true; log.push([ts(), `${o.name} is running`, 'ok']); draw(); o.onDone && o.onDone(); return; }
      (o.steps[i][3] || []).forEach(l => log.push([ts(), l]));
      draw(); setTimeout(() => { i++; step(); }, o.steps[i][2]);
    };
    el.classList.add('on'); el.onclick = e => { if (e.target === el && (done || failed)) el.classList.remove('on'); };
    draw(); setTimeout(step, 250);
  }
  document.addEventListener('keydown', e => { const d = document.getElementById('sdlg'); if (e.key === 'Escape' && d) d.classList.remove('on'); });

  /* jump palette: sandboxes, projects and templates in one search */
  function jump(up) {
    let el = document.getElementById('jp');
    if (!el) { document.body.insertAdjacentHTML('beforeend', '<div class="jp" id="jp"><div class="jp-c"><div class="jp-s">' + icon('search') + '<input id="jpq" placeholder="Jump to a sandbox, project or template…"><kbd>esc</kbd></div><div class="jp-b scroll" id="jpb"></div></div></div>'); el = document.getElementById('jp'); el.onclick = e => { if (e.target === el) el.classList.remove('on'); }; }
    const SB = window.KD_SB || [], items = [].concat(
      SB.map(s => ['Sandboxes', s.n, s.repo || 'No project', up + 'st-sandbox.html?n=' + s.n, 'shield']),
      [...new Set(SB.map(s => s.repo).filter(Boolean))].map(r => ['Projects', r.split('/')[1], r, up + 'st-sandboxes.html?project=' + encodeURIComponent(r), 'folder']),
      templates.filter(t => t.id !== 'none' && offered(t)).map(t => ['Sandbox templates', t.name, SCOPES[t.scope].label, up + 'st-editor.html?t=' + t.id, SCOPES[t.scope].icon]));
    const draw = q => { q = q.toLowerCase(); let g = '';
      document.getElementById('jpb').innerHTML = items.filter(i => (i[1] + ' ' + i[2]).toLowerCase().includes(q)).slice(0, 14).map(i => (i[0] !== g ? `<div class="jp-g">${g = i[0]}</div>` : '') + `<a class="jp-r" href="${i[3]}">${icon(i[4])}<b>${i[1]}</b><small>${i[2]}</small></a>`).join('') || '<div class="jp-e">Nothing matches.</div>'; };
    el.classList.add('on'); const q = document.getElementById('jpq'); q.value = ''; draw(''); q.oninput = () => draw(q.value); setTimeout(() => q.focus(), 20);
  }
  document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && document.querySelector('.sb2')) { e.preventDefault(); jump(location.pathname.includes('/archive/') ? '../' : ''); } if (e.key === 'Escape' && document.getElementById('jp')) document.getElementById('jp').classList.remove('on'); });

  function toast(msg) { const t = document.getElementById('toast'); t.innerHTML = msg; t.classList.add('on'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 2600); }


  /* kind icons: one glyph per kind of thing inside a sandbox, coloured by the scope it comes from */
  const KIND = { Skill: 'zap', MCP: 'plug', Knowledge: 'book', Image: 'box', Size: 'cpu', Port: 'arrow', Agent: 'bot', Model: 'layers' };
  const kicon = k => `<span class="ki" title="${k}">${icon(KIND[k] || 'tool')}</span>`;
  const chip = e => `<span class="kchip sc-${e.src}" title="${e.k} · from ${SCOPES[e.src].label}">${kicon(e.k)}${e.v}</span>`;
  /* accordion: every boundary shown the same way — four closed sections with a one-line summary */
  function accordion(r, o) {
    o = o || {}; const ok = a => a.filter(x => !x.clip), n = (a, w) => a.length + ' ' + w + (a.length === 1 ? '' : 's');
    const li = (x, main, extra) => `<div class="acc-i sc-${x.src} ${x.clip ? 'clip' : ''}" title="From: ${SCOPES[x.src].long}"><span class="sdot"></span><span class="mono">${main}</span>${extra || ''}</div>${x.clip ? `<div class="acc-w">${x.clip.text}</div>` : ''}`;
    const f = ok(r.files), w = f.filter(x => x.mode === 'rw'), tools = r.equip.filter(e => ['Skill', 'MCP', 'Knowledge'].includes(e.k)), img = r.equip.filter(e => ['Image', 'Size', 'Port'].includes(e.k)), addons = r.addons || [], cut = a => a.filter(x => x.clip).length;
    const sec = (id, ic, title, sum, body, tag, warn) => `<details class="acc" ${o.open === id ? 'open' : ''}><summary>${icon(ic)}<b>${title}</b><span class="acc-s">${sum}${warn ? ` <em>${icon('lock')}${warn}</em>` : ''}</span>${icon('chev', 'cv')}</summary><div class="acc-b">${tag ? `<div class="acc-t">${tag}</div>` : ''}${body}${o.more ? o.more(id) : ''}</div></details>`;
    return sec('files', 'folder', 'Files', w.length ? `${w.length} writable${f.length - w.length ? ', ' + (f.length - w.length) + ' read-only' : ''}` : 'read-only', r.files.map(x => li(x, (o.path ? o.path(x.path) : x.path), `<span class="tag ${x.mode}">${x.mode === 'rw' ? 'write' : 'read'}</span>`)).join(''), 'Fixed until the sandbox restarts', cut(r.files))
      + sec('net', 'globe', 'Network', ok(r.net).length ? n(ok(r.net), 'host') : 'closed', r.net.map(x => li(x, x.host, `<small>${x.note || ''}</small>`)).join('') || '<div class="acc-i muted">Nothing can leave the sandbox.</div>', 'Can change while running · everything else is blocked', cut(r.net))
      + sec('creds', 'key', 'Credentials', r.creds.length ? r.creds.map(c => c.name).join(', ') : 'none', r.creds.map(x => li(x, x.name, `<small>only at ${x.where}</small>`)).join('') || '<div class="acc-i muted">No credentials attached.</div>', 'The agent never sees the secret')
      + sec('tools', 'tool', 'Tools', [['Skill', 'skill'], ['MCP', 'MCP']].map(([k, l]) => { const c = tools.filter(e => e.k === k).length; return c ? c + ' ' + l + (c > 1 && l === 'skill' ? 's' : '') : ''; }).filter(Boolean).join(', ') || 'none', `<div class="acc-c">${tools.map(chip).join('') || '<span class="none">No skills or MCP servers</span>'}</div>`)
      + sec('image', 'box', 'Image', (img.find(e => e.k === 'Image') || { v: 'default' }).v.replace(/ · .*/, '') + (addons.length ? ` + ${addons.length} add-on${addons.length > 1 ? 's' : ''}` : ''),
        img.map(e => li(e, e.v, `<small>${e.k === 'Image' ? 'base image' : e.k === 'Size' ? 'resources' : 'ports'}</small>`)).join('')
        + (addons.length ? `<div class="acc-t" style="padding-top:10px">Add-ons installed in the image</div>` + addons.map(a => li(a, a.v, `<small>${a.note || ''}</small>`)).join('') : ''),
        'Rebuilt when the template changes · applies on restart');
  }
  /* D-101: creating a template is like creating a file: a name and who can use it, then the editor opens on it to add the content.
     Any element with data-newtpl opens it, anywhere (data-project, data-sb pass the context along) */
  function newTemplate(o) {
    o = o || {}; const SB = window.KD_SB || [], repos = [...new Set(SB.map(s => s.repo).filter(Boolean).concat(addedProjects().map(p => p.id)))];
    const st = { name: o.name || '', scope: o.project ? 'repo' : 'user', project: o.project || repos[0] || '' };
    let v = document.getElementById('ntveil'); if (!v) { v = document.createElement('div'); v.id = 'ntveil'; v.className = 'ntveil'; document.body.appendChild(v); }
    const slug = n => n.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const path = () => st.scope === 'repo' ? `.kaiden/templates/${slug(st.name) || 'name'}.yaml` : st.scope === 'org' ? `acme/templates/${slug(st.name) || 'name'}.yaml` : `~/.kaiden/templates/${slug(st.name) || 'name'}.yaml`;
    const where = () => st.scope === 'repo' ? `in ${st.project.split('/').pop()}, shared when you commit it` : st.scope === 'org' ? 'in the company catalog, after Platform review' : 'on this computer, usable with any project';
    const opt = (k, ic, t, sub) => `<button class="ntopt ${st.scope === k ? 'on' : ''}" data-ntscope="${k}"><span class="ntr"></span>${icon(ic)}<span><b>${t}</b><small>${sub}</small></span></button>`;
    const draw = () => {
      v.innerHTML = `<div class="ntdlg" role="dialog" aria-label="New sandbox template"><h2>New sandbox template</h2><p>Give it a name and choose who can use it. You fill it in the editor next: from another template, from a project’s code, from a sandbox, or line by line.</p>
        <label class="ntl">Name</label><div class="ntin">${icon('layers')}<input id="ntname" value="${st.name}" placeholder="e.g. dev, review, data-pipeline" spellcheck="false" autocomplete="off"></div>
        <label class="ntl">Who can use it</label>
        ${opt('user', 'user', 'Only you', 'Saved on this computer. Usable with any project.')}
        ${opt('repo', 'branch', `Everyone working on <select id="ntproj" ${st.scope === 'repo' ? '' : 'tabindex="-1"'}>${repos.map(r => `<option value="${r}" ${r === st.project ? 'selected' : ''}>${r.split('/').pop()}</option>`).join('')}</select>`, 'Saved in the project’s repository. Commit it to share it.')}
        ${ent() ? opt('org', 'building', 'Everyone at Acme', 'Published to the company catalog after Platform review.') : ''}
        ${o.sb ? `<div class="ntctx">${icon('shield')}<span>It starts with the setup of the sandbox <b>${o.sb}</b>, and what you approved there.</span></div>` : ''}
        <div class="ntf"><span class="mono">${path()}</span><span class="sp"></span><button class="btn" data-ntx="1">Cancel</button><button class="btn primary" id="ntgo" ${slug(st.name) ? '' : 'disabled'}>Create and edit</button></div></div>`;
      const n = v.querySelector('#ntname'); n.oninput = () => { st.name = n.value; v.querySelector('.ntf .mono').textContent = path(); v.querySelector('#ntgo').disabled = !slug(st.name); };
      n.onkeydown = e => { if (e.key === 'Enter' && slug(st.name)) go(); };
      v.querySelectorAll('[data-ntscope]').forEach(b => b.onclick = e => { if (e.target.tagName === 'SELECT' || e.target.tagName === 'OPTION') { st.scope = 'repo'; return; } st.scope = b.dataset.ntscope; draw(); v.querySelector('#ntname').focus(); });
      const ps = v.querySelector('#ntproj'); if (ps) ps.onchange = () => { st.project = ps.value; st.scope = 'repo'; draw(); };
      v.querySelector('[data-ntx]').onclick = close; v.querySelector('#ntgo').onclick = go;
    };
    const close = () => v.classList.remove('on');
    const go = () => { const q = new URLSearchParams({ new: '1', name: slug(st.name), scope: st.scope }); if (st.scope === 'repo') q.set('project', st.project); else if (o.project) q.set('project', o.project); if (o.sb) q.set('sb', o.sb);
      location.href = (location.pathname.includes('/archive/') ? '../' : '') + 'st-editor.html?' + q; };
    v.onclick = e => { if (e.target === v) close(); }; document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); }, { once: true });
    draw(); v.classList.add('on'); setTimeout(() => { const n = v.querySelector('#ntname'); n.focus(); n.select(); }, 30);
  }
  document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-newtpl]'); if (!t) return; e.preventDefault(); e.stopPropagation(); newTemplate({ project: t.dataset.project || '', sb: t.dataset.sb || '' }); }, true);
  window.KD = { projectKind, projectIcon, projectKindLabel: id => PJ_KIND[projectKind(id)][1], backTo, ctx: (e, items) => ctxMenu(e, items), startSandbox, ent, offered, sandboxMenu: (e, n) => sandboxMenu(e, n, location.pathname.includes('/archive/') ? '../' : ''), rightPanel, projectInfo, addedProjects, icon, SCOPES, scopeChip, org, me, templates, byId, resolve, sentence, mount, toast, kicon, chip, accordion, newTemplate };
})();
