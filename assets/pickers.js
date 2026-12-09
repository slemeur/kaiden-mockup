/* D-102: the pickers of Kaiden, shared by New sandbox and the template editor (Visual and Form).
   One catalog, one look: search, groups, checkboxes, Done, and a footer that says where each kind of thing is created. */
(function () {
  const I = KD.icon;
  const CREDS = [['github', 'Token', 'github.com', ['github-stevan', 'github-acme-bot']], ['npm-token', 'Token', 'registry.npmjs.org', ['npm-stevan']], ['npm-publish', 'Token', 'artifactory.acme.dev', ['npm-publish-ci']],
  ['stripe-test', 'API key', 'api.stripe.com', ['stripe-test-key']], ['sentry', 'Token', 'sentry.io', ['sentry-stevan']], ['aws-dev', 'Access key', '*.amazonaws.com', ['aws-dev-stevan']],
  ['gcp-storage', 'Service account', 'storage.googleapis.com', ['gcp-sa-dev']], ['openai', 'API key', 'api.openai.com', ['openai-personal']], ['postgres-staging', 'Password', 'db.staging.acme.dev', ['pg-staging-ro', 'pg-staging-rw']],
  ['docker-hub', 'Token', 'registry-1.docker.io', ['dockerhub-stevan']], ['slack-bot', 'Token', 'slack.com', ['slack-kaiden-bot']], ['linear', 'API key', 'api.linear.app', ['linear-stevan']], ['ssh-deploy', 'SSH key', 'git.acme.dev', ['deploy-key-2026']], ['jira', 'API token', 'acme.atlassian.net', ['jira-stevan']], ['aws-staging', 'Access key', '*.amazonaws.com', ['aws-staging-ci']]];
  const TOOLS_CAT = [['Skill', 'commit-style', 'Writes commits in your team style'], ['Skill', 'test-runner', 'Runs the tests and fixes what fails'], ['Skill', 'code-review', 'Reviews the diff before a pull request'], ['Skill', 'changelog', 'Drafts release notes from the commits'], ['Skill', 'db-migrations', 'Writes and checks SQL migrations'],
  ['MCP', 'github', 'Issues, pull requests and reviews', 'github'], ['MCP', 'linear', 'Reads and updates Linear issues', 'linear'], ['MCP', 'sentry', 'Reads errors and stack traces', 'sentry'], ['MCP', 'postgres', 'Queries a database, read-only', 'postgres-staging'], ['MCP', 'playwright', 'Drives a browser for end-to-end checks'], ['MCP', 'slack', 'Reads channels and posts messages', 'slack-bot'], ['MCP', 'jira', 'Reads and updates Jira issues', 'jira'], ['Skill', 'review', 'Reviews a change the way your team does'],
  ['Knowledge', 'acme-handbook', 'The engineering handbook'], ['Knowledge', 'api-style-guide', 'How Acme designs its APIs']];
  const IMG_CAT = [
  ['community', 'base', 'ghcr.io/nvidia/openshell-community/sandboxes/base', 'Default OpenShell sandbox: common dev tools and agent CLIs'],
  ['community', 'ollama', 'openshell-community/ollama', 'Local models with Ollama'],
  ['community', 'openclaw', 'openshell-community/openclaw', 'OpenClaw agent environment'],
  ['company', 'acme/node-service', 'artifactory.acme.dev/sandbox/node-service:22', 'Acme Node services, internal registries preconfigured'],
  ['company', 'acme/ml-gpu', 'artifactory.acme.dev/sandbox/ml-gpu:cuda12', 'Acme ML image with CUDA and approved Python wheels']];
  const ADDONS = [
  ['Databases', 'Postgres 16', 'Relational database, started next to the agent'], ['Databases', 'MySQL 8', 'Relational database'], ['Databases', 'Redis 7', 'In-memory store and queues'], ['Databases', 'MongoDB 7', 'Document database'],
  ['Testing & browsers', 'Playwright browsers', 'Chromium, Firefox and WebKit for end-to-end tests'], ['Testing & browsers', 'Cypress', 'Browser testing with Electron'],
  ['Services', 'LocalStack', 'Local AWS services (S3, SQS, Lambda)'], ['Services', 'Kafka', 'Event streaming broker'], ['Services', 'Mailpit', 'Catch outgoing e-mails during tests'],
  ['GPU & ML', 'GPU (CUDA 12.4)', 'NVIDIA GPU passthrough'], ['GPU & ML', 'JupyterLab', 'Notebooks on a forwarded port'], ['GPU & ML', 'Ollama', 'Run local models inside the sandbox'],
  ['Tools', 'Docker in the sandbox', 'Build and run containers from the agent'], ['Tools', 'kubectl + kind', 'A throwaway Kubernetes cluster'], ['Tools', 'Terraform', 'Plan infrastructure changes']];
  KD.CAT = { CREDS, TOOLS_CAT, IMG_CAT, ADDONS };
  const SEARCH = I('search');
  let P = null, q = '';
  function el() { let v = document.getElementById('kdpick'); if (!v) { v = document.createElement('div'); v.id = 'kdpick'; v.className = 'pick'; v.innerHTML = '<div class="pk" id="kdpk"></div>'; document.body.appendChild(v); v.onclick = e => { if (e.target === v) close(); }; } return v; }
  function close() { el().classList.remove('on'); if (P && P.onClose) P.onClose(); P = null; }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && P) close(); });
  const hit = s => !q || s.toLowerCase().includes(q.toLowerCase());
  const ck = on => `<span class="ck2 ${on ? 'on' : ''}">${on ? I('check') : ''}</span>`;
  function draw() {
    const k = P.kind, sel = P.selected ? P.selected() : [], here = P.here || 'In this sandbox';
    let head = '', body = '', ph = '';
    if (k === 'addon') {
      ph = 'Search add-ons…'; head = `Add-ons <span class="hsub">${sel.length} selected</span>`;
      const det = (P.detected || []).filter(d => hit(d.id));
      const row = (id, sub, tag) => { const on = sel.includes(id); return `<button class="pr ${on ? 'on' : ''}" data-kt="${id}">${ck(on)}<span class="tx"><b>${id}</b><small>${sub}</small></span>${tag ? `<small class="pt2">${tag}</small>` : ''}</button>`; };
      const groups = [...new Set(ADDONS.map(a => a[0]))], detIds = det.map(d => d.id);
      body = (!q && det.length ? `<div class="pg">${P.detectedTitle || 'Suggested'}</div>` + det.map(d => row(d.id, d.why || (ADDONS.find(a => a[1] === d.id) || [0, 0, ''])[2], d.tag)).join('') : '')
        + groups.map(g => [g, ADDONS.filter(a => a[0] === g && hit(a[1] + a[2]) && (q || !detIds.includes(a[1])))]).filter(g => g[1].length).map(g => `<div class="pg">${g[0]}</div>` + g[1].map(a => row(a[1], a[2])).join('')).join('')
        + `<div class="pk-foot"><span>Missing one? Add it to the project's Dockerfile, or ask your admin to publish it.</span><span class="sp"></span><button data-kdone="1" class="done">Done</button></div>`;
    } else if (k === 'cred' || k === 'tool') {
      const cr = k === 'cred', hosts = P.hosts || [];
      ph = cr ? 'Search credentials or hosts…' : 'Search skills, MCP servers and knowledge…';
      const all = cr ? CREDS.map(c => ({ id: c[0], sub: `${c[1]} · for <span class="mono">${c[2]}</span>`, grp: 'In your Secret Vault', sug: hosts.includes(c[2]), tag: c[3].length > 1 ? c[3].length + ' secrets' : '' }))
        : TOOLS_CAT.map(t => ({ id: t[1], kind: t[0], sub: t[2] + (t[3] ? ` · uses the <span class="mono">${t[3]}</span> credential` : ''), grp: { Skill: 'Skills', MCP: 'MCP servers', Knowledge: 'Knowledge' }[t[0]] }));
      const rows = all.filter(x => hit(x.id + ' ' + x.sub.replace(/<[^>]+>/g, '')));
      const row = x => { const on = sel.includes(x.id); return `<button class="pr ${on ? 'on' : ''}" data-kt="${x.id}">${ck(on)}${cr ? `<span class="ii">${I('key')}</span>` : KD.kicon(x.kind)}<span class="tx"><b class="mono">${x.id}</b><small>${x.sub}</small></span>${x.tag ? `<small class="pt2">${x.tag}</small>` : ''}</button>`; };
      const chosen = q ? [] : rows.filter(x => sel.includes(x.id)), sug = !q && cr ? rows.filter(x => x.sug && !sel.includes(x.id)) : [], rest = rows.filter(x => q || (!sel.includes(x.id) && !sug.includes(x)));
      head = `${cr ? 'Credentials' : 'Tools'} <span class="hsub">${sel.length} selected · ${all.length} ${cr ? 'in your Secret Vault' : 'installed'}</span>`;
      const where = cr ? ['vault', 'Secret Vault', 'Credentials are created and stored in the Secret Vault. The agent never sees the secret.'] : ['tools', 'Tools settings', 'Skills, MCP servers and knowledge are installed in Settings › Tools.'];
      body = (chosen.length ? `<div class="pg">${here}</div>` + chosen.map(row).join('') : '') + (sug.length ? `<div class="pg">${P.sugTitle || 'For the hosts it reaches'}</div>` + sug.map(row).join('') : '')
        + [...new Set(rest.map(x => x.grp))].map(g => `<div class="pg">${q ? 'Matching' : g}</div>` + rest.filter(x => x.grp === g).map(row).join('')).join('')
        + (!rows.length ? `<div class="pk-empty"><span>No ${cr ? 'credential' : 'tool'} matches <b>${q}</b>.</span><button data-kgo="${where[0]}">${I('plus')}${cr ? `Create “${q}” in the Secret Vault` : `Install “${q}” from Settings › Tools`}${I('ext')}</button></div>` : '')
        + `<div class="pk-foot"><span>${where[2]}</span><span class="sp"></span><button data-kgo="${where[0]}">Open ${where[1]}${I('ext')}</button><button data-kdone="1" class="done">Done</button></div>`;
    } else if (k === 'image') {
      ph = 'Search images, or paste an image reference…'; head = 'Choose the sandbox image';
      const cur = P.current(), ref = /[/:.]/.test(q) && !/\s/.test(q);
      const row = (v, sub, badge) => `<button class="pr ${cur === v ? 'on' : ''}" data-kimg="${v}" data-ksrc="${badge}"><span class="ii">${I(badge === 'Your own' ? 'file' : badge === 'Acme' ? 'building' : 'box')}</span><span class="tx"><b class="mono">${v}</b><small>${sub}</small></span><small class="pt2">${badge}</small>${cur === v ? I('check') : ''}</button>`;
      const sug = (P.suggested || []).filter(s => hit(s.v + s.sub)).map(s => row(s.v, s.sub, 'Suggested')), own = (P.own || []).filter(s => hit(s.v + s.sub)).map(s => row(s.v, s.sub, 'Your own'));
      const org = KD.ent() ? IMG_CAT.filter(c => c[0] === 'company' && hit(c[1] + c[2] + c[3])).map(c => row(c[2], c[3], 'Acme')) : [], com = IMG_CAT.filter(c => c[0] === 'community' && hit(c[1] + c[2] + c[3])).map(c => row(c[2], c[3], 'OpenShell'));
      body = (ref ? `<div class="pg">Use your image</div><button class="pr" data-kimg="${q}" data-ksrc="Your own"><span class="ii">${I('plus')}</span><span class="tx"><b class="mono">${q}</b><small>Pull this image reference from its registry</small></span><kbd>↵</kbd></button>` : '')
        + (sug.length ? '<div class="pg">Suggested</div>' + sug.join('') : '') + (own.length ? '<div class="pg">From your code</div>' + own.join('') : '')
        + (org.length ? '<div class="pg">Acme</div>' + org.join('') : '') + (com.length ? '<div class="pg">OpenShell community</div>' + com.join('') : '')
        + `<div class="pk-foot">${I('info')}<span>Paste any image reference, e.g. <span class="mono">ghcr.io/you/image:tag</span>. Kaiden adds the agent and the boundary at start.</span></div>`;
    }
    if (k === 'list') {
      /* a generic picker: groups of rows, each with one or more actions (the first is the row's own click) */
      ph = P.placeholder || 'Search…'; head = P.title;
      const row = r => `<div class="pr lr" data-kla="${r.id}|${r.actions[0].id}" role="button" tabindex="0"><span class="ii">${I(r.icon)}</span><span class="tx"><b>${r.title}</b><small>${r.sub || ''}</small></span>${r.actions.map((a, n) => `<button class="la ${n ? '' : 'pri'}" data-kla="${r.id}|${a.id}">${a.label}</button>`).join('')}</div>`;
      body = P.groups.map(g => [g, g.rows.filter(r => hit(r.title + ' ' + (r.sub || '').replace(/<[^>]+>/g, '')))]).filter(g => g[1].length).map(g => `<div class="pg">${g[0].title}</div>` + g[1].map(row).join('')).join('')
        + (P.foot ? `<div class="pk-foot">${I('info')}<span>${P.foot}</span></div>` : '');
    }
    const box = document.getElementById('kdpk');
    box.innerHTML = `<div class="pk-h"><b>${head}</b></div><div class="pk-s">${SEARCH}<input id="kdpq" value="${q}" placeholder="${ph}" spellcheck="false"><kbd>esc</kbd></div><div class="pk-b">${body}</div>`;
    const inp = box.querySelector('#kdpq'); inp.oninput = () => { q = inp.value; const pos = inp.selectionStart; draw(); const n = document.getElementById('kdpq'); n.focus(); n.setSelectionRange(pos, pos); };
    inp.onkeydown = e => { if (e.key === 'Enter' && k === 'image') { const f = box.querySelector('[data-kimg]'); if (f) f.click(); } };
    box.querySelectorAll('[data-kt]').forEach(b => b.onclick = () => { P.toggle(b.dataset.kt); if (P.onChange) P.onChange(); draw(); document.getElementById('kdpq').focus(); });
    box.querySelectorAll('[data-kimg]').forEach(b => b.onclick = () => { P.choose(b.dataset.kimg, b.dataset.ksrc); const p = P; close(); if (p.onChange) p.onChange(); });
    box.querySelectorAll('[data-kdone]').forEach(b => b.onclick = close);
    box.querySelectorAll('[data-kla]').forEach(b => b.onclick = e => { e.stopPropagation(); const [id, act] = b.dataset.kla.split('|'); const p = P; close(); p.choose(id, act); if (p.onChange) p.onChange(); });
    box.querySelectorAll('[data-kgo]').forEach(b => b.onclick = () => KD.toast(b.dataset.kgo === 'vault' ? 'Opens <b>Settings › Secret Vault</b> in a new window. What you were editing stays as you left it, and a new credential shows up in this list.' : 'Opens <b>Settings › Tools</b> in a new window. What you were editing stays as you left it, and what you install shows up in this list.'));
  }
  KD.pick = { open(spec) { P = spec; q = ''; el().classList.add('on'); draw(); setTimeout(() => { const n = document.getElementById('kdpq'); if (n) n.focus(); }, 30); }, close };
})();
