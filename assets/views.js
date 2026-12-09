/* Three ways to show one sandbox boundary, behind one switcher:
   card (compact visual) · map (same language as the template editor) · form (every item, in sections) */
(function () {
  const I = KD.icon, ok = a => a.filter(x => !x.clip);
  const VIEWS = [['form', 'Full list'], ['map', 'Map']];
  let current = 'form';
  try { current = localStorage.getItem('kd-boundary-view2') || 'form'; } catch (e) { /* storage unavailable */ }

  function switcher(cur) {
    cur = cur || current;
    return `<div class="vsw" role="tablist">${VIEWS.map(v => `<button class="${cur === v[0] ? 'on' : ''}" data-view="${v[0]}" role="tab">${v[1]}</button>`).join('')}</div>`;
  }

  const pill = (x, label, w) => `<span class="hp sc-${x.src} ${w && x.mode === 'rw' ? 'w' : ''}" title="${label} · from ${KD.SCOPES[x.src].label}">${label}</span>`;
  function list(items, label, w) {
    const show = items.slice(0, 3);
    return show.map(x => pill(x, label(x), w)).join('') + (items.length > 3 ? `<button class="more" data-view="form">+${items.length - 3}</button>` : '');
  }

  function card(r) {
    const files = ok(r.files), w = files.filter(f => f.mode === 'rw'), ro = files.length - w.length;
    const hosts = ok(r.net).sort((a, b) => (b.src === 'sandbox') - (a.src === 'sandbox') || (a.src === 'org') - (b.src === 'org'));
    const sk = r.tools.filter(e => e.k === 'Skill').length, mc = r.tools.filter(e => e.k === 'MCP').length;
    return `<div class="bcard">
      <div class="brow">${I('folder')}<span class="k">Writes</span><span class="v">${w.length ? list(w, x => x.label, 1) : '<span class="none">nothing</span>'}${ro ? `<span class="more-t">· reads ${ro}</span>` : ''}</span></div>
      <div class="brow">${I('globe')}<span class="k">Connects to</span><span class="v">${hosts.length ? list(hosts, x => x.host) : '<span class="none">nothing</span>'}</span></div>
      <div class="brow">${I('key')}<span class="k">Credentials</span><span class="v">${r.creds.length ? list(r.creds, x => x.name) : '<span class="none">none</span>'}</span></div>
      <div class="brow">${I('tool')}<span class="k">Tools</span><span class="v">${sk ? `<span class="tcount sc-repo">${KD.kicon('Skill')}${sk}</span>` : ''}${mc ? `<span class="tcount sc-repo">${KD.kicon('MCP')}${mc}</span>` : ''}${!sk && !mc ? '<span class="none">environment only</span>' : ''}</span></div>
    </div>`;
  }

  /* vertical version of the editor's map: machine on top, sandbox in the middle, outside below */
  function map(r, agent) {
    const f = ok(r.files), h = ok(r.net), blocked = r.clipped;
    const node = (x, ic, label, extra, side) => `<span class="mn sc-${x.src}" data-side="${side}" data-w="${x.mode === 'rw' ? 1 : 0}" title="From ${KD.SCOPES[x.src].label}">${I(ic)}<span class="mono">${label}</span>${extra || ''}</span>`;
    return `<div class="bmap">
      <div class="mz"><div class="mz-h">${I('monitor')}Your machine</div>
      ${r.creds.length ? `<div class="mvault">${I('lock')}<span>Secret Vault · added at the network gate</span>${r.creds.map(c => `<span class="mk sc-${c.src}">${I('key')}${c.name}</span>`).join('')}</div>` : ''}
      <div class="mz-b">${f.map(x => node(x, 'folder', x.label, `<span class="tag ${x.mode}">${x.mode === 'rw' ? 'write' : 'read'}</span>`, 't')).join('')}</div></div>
      <div class="mwall"><span class="mgate t">${I('folder')}</span><span class="mgate b">${I('key')}</span>
        <div class="mwall-l">${I('shield')}Sandbox</div>
        <div class="magent">${I('bot')}<b>${agent || 'Agent'}</b></div>
        <div class="mkit">${r.equip.filter(e => e.k === 'Image').map(KD.chip).join('')}${r.tools.map(KD.chip).join('') || '<span class="none">No skills or MCP servers</span>'}</div>
      </div>
      <div class="mz"><div class="mz-b">
        ${h.map(x => { const c = r.creds.find(k => k.where === x.host); return node(x, 'globe', x.host, c ? `<span class="mkey" title="Uses ${c.name}">${I('key')}</span>` : '', 'b'); }).join('') || '<span class="none">Network closed</span>'}
        ${blocked.map(x => `<span class="mn blk" title="${x.clip.text}">${I('ban')}<span class="mono">${x.host || x.label}</span></span>`).join('')}
      </div><div class="mz-h" style="margin-top:8px">${I('globe')}Outside · everything else blocked</div></div>
      <svg class="mwires"></svg>
    </div>`;
  }

  function wires(root) {
    const m = root.querySelector('.bmap'); if (!m) return;
    const c = m.getBoundingClientRect(), css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
    const gt = m.querySelector('.mgate.t').getBoundingClientRect(), gb = m.querySelector('.mgate.b').getBoundingClientRect();
    let out = '';
    m.querySelectorAll('.mn[data-side]').forEach(n => {
      const b = n.getBoundingClientRect(), top = n.dataset.side === 't';
      const x1 = b.left + b.width / 2 - c.left, y1 = (top ? b.bottom : b.top) - c.top;
      const g = top ? gt : gb, x2 = g.left + g.width / 2 - c.left + (x1 - (g.left + g.width / 2 - c.left)) * .12, y2 = (top ? g.top : g.bottom) - c.top;
      const my = (y1 + y2) / 2, src = [...n.classList].find(k => k.startsWith('sc-')).slice(3);
      out += `<path d="M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}" stroke="${css('--sc-' + src)}" stroke-width="${n.dataset.w === '1' ? 2.4 : 1.4}" stroke-dasharray="${n.dataset.w === '1' || !top ? '' : '5 4'}" fill="none" opacity=".85"/>`;
    });
    const svg = m.querySelector('.mwires'); svg.setAttribute('width', c.width); svg.setAttribute('height', c.height); svg.innerHTML = out;
  }

  /* renders the switcher + current view into el; redraws itself on switch */
  /* opts.view: a view chosen for this screen only (not saved as the user's preference) */
  function render(el, r, opts) {
    opts = opts || {};
    const cur = opts.view || current;
    const body = cur === 'map' ? map(r, opts.agent) : KD.accordion(r, { path: p => opts.short ? p.replace('payments-api', opts.short) : p, more: opts.more });
    el.innerHTML = `<div class="vsw-row"><span class="lbl">${opts.title || 'How it is configured'}</span>${switcher(cur)}</div>${body}`;
    el.querySelectorAll('[data-view]').forEach(b => b.onclick = e => { e.preventDefault(); if (opts.view) opts.view = b.dataset.view; else { current = b.dataset.view; try { localStorage.setItem('kd-boundary-view2', current); } catch (x) { /* ignore */ } } render(el, r, opts); });
    if (cur === 'map') requestAnimationFrame(() => wires(el));
  }
  KD.boundaryView = render;
  /* D-88: what a sandbox is, read the same way before and after it starts: the agent, what it can do (summary, then list or map), the template.
     o: { agent, icon, sub, agentLink, r, extra, tpl: [chip, note], tplLink }. The caller then renders KD.boundaryView into #bview */
  KD.sbConfig = o => `<div class="lbl">Agent</div>${o.agent ? `<div class="agentb">${o.icon}<div><b>${o.agent}</b><small>${o.sub}</small></div></div>` : `<div class="agentb empty"><span class="agf">${I('bot')}</span><div><b>${o.emptyTitle || 'No agent yet'}</b><small>${o.sub}</small></div></div>`}${o.agentLink || ''}
    <div class="lbl" style="margin-top:16px">${o.canTitle || `What ${o.agent || 'the agent'} can do`}</div><div class="sum">${KD.sentence(o.r)}${o.extra || ''}</div>
    <div id="bview"></div>
    <div class="lbl" style="margin-top:16px">${o.tplTitle || 'Sandbox template applied'}</div><div class="sbc-tpl">${o.tpl[0]}<span class="muted">${o.tpl[1]}</span></div>${o.tplLink || ''}`;
  /* D-74: the map alone, without the view switch (used by the first-run explanation) */
  KD.mapView = (el, r, agent) => { el.innerHTML = map(r, agent); requestAnimationFrame(() => wires(el)); };
  KD.boundaryMap = map;
  KD.boundaryWires = wires;
})();
