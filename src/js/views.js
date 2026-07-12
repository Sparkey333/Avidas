/* ============================================================
   Avidas views — v0.2 mission
   Pillars: Armory · Vault · Research
   Amplifiers: Studio · Handoff · Playbooks · Design
   ============================================================ */
const Views = {};

/* ---------------- HOME / DASHBOARD ---------------- */
Views.dashboard = function(){
  const checks = Store.get('actionChecks', {});
  const done = AvidasData.actions.filter(a=>checks[a.id]).length;
  const cards = AvidasData.actions.map(a=>{
    const on = !!checks[a.id];
    const tags = a.tags.map(t=>`<span class="tag ${t.startsWith('★')?'go':''}">${esc(t)}</span>`).join('');
    return `<div class="action-card ${on?'done':''}" data-id="${a.id}">
      <button class="action-check ${on?'on':''}" data-check="${a.id}">${on?'✓':''}</button>
      <div class="action-body">
        <div class="action-title">${esc(a.title)}</div>
        <div class="action-desc">${esc(a.desc)}</div>
        <div class="action-meta">${tags}
          <button class="btn sm ghost" data-goto="${a.view}" style="margin-left:auto">Open →</button>
        </div>
      </div>
    </div>`;
  }).join('');

  return `
    <div class="mission-hero">
      <div class="mh-kicker">DarkHearts · Forge</div>
      <h1 class="mh-title">Keep Claude Code sharp.</h1>
      <p class="mh-lede">Avidas is the power-up command center — Armory, Vault, Research. Studio mints assets. Handoff inspects builds and opens Drydock for notarize &amp; sell.</p>
      <div class="mh-ctas">
        <button class="btn primary" data-goto="armory">Open Armory</button>
        <button class="btn ghost" data-goto="research">Refresh catalog</button>
        <button class="btn ghost" data-goto="pipeline">Handoff → Drydock</button>
      </div>
    </div>

    <div class="stats">
      <div class="stat"><div class="k">Power-ups</div><div class="v">${CATALOG.items.length}</div><div class="sub">in the Armory</div></div>
      <div class="stat"><div class="k">Installed</div><div class="v">${Installed.count()}</div><div class="sub">tracked locally</div></div>
      <div class="stat"><div class="k">Keys set</div><div class="v">${Keys.count()}</div><div class="sub">of ${AvidasData.providers.length} providers</div></div>
      <div class="stat"><div class="k">Next steps</div><div class="v">${AvidasData.actions.length-done}</div><div class="sub">${done} done</div></div>
    </div>

    <div class="section-head"><h2>Pillars</h2><span class="hint">the job of Avidas</span></div>
    <div class="grid cols-3">
      <button class="pillar-card" data-goto="armory">
        <div class="pc-ico">⚔</div>
        <div class="pc-name">Armory</div>
        <div class="pc-desc">Discover, install, and track Claude Code skills, plugins, MCP servers, and hooks.</div>
      </button>
      <button class="pillar-card" data-goto="vault">
        <div class="pc-ico">🗝</div>
        <div class="pc-name">Key Vault</div>
        <div class="pc-desc">BYOK only. Keys stay on this Mac — never bundled, never committed.</div>
      </button>
      <button class="pillar-card" data-goto="research">
        <div class="pc-ico">⌕</div>
        <div class="pc-name">Research</div>
        <div class="pc-desc">Refresh the verified catalog via the local Claude CLI.</div>
      </button>
    </div>

    <div class="section-head"><h2>Action board</h2><span class="hint">checks persist locally</span></div>
    <div class="grid cols-2">${cards}</div>

    <div class="section-head"><h2>Altitude</h2><span class="hint">connector, not merge</span></div>
    <div class="note">
      <b>Avidas</b> = power-ups + keys + research + inspect.
      <b>Drydock</b> = Developer-ID notarize + launch + revenue.
      See <span class="kbd">MISSION.md</span>.
    </div>
  `;
};
Views.after_dashboard = function(){
  document.querySelectorAll('[data-check]').forEach(btn=>{
    btn.onclick = ()=>{
      const id = btn.dataset.check;
      const checks = Store.get('actionChecks', {});
      checks[id] = !checks[id];
      Store.set('actionChecks', checks);
      go('dashboard');
    };
  });
  bindGoto();
};

/* ---------------- ARMORY ---------------- */
Views.armory = function(){
  const cats = ['All', 'Installed', ...Array.from(new Set(CATALOG.items.map(i=>i.category||'Other')))];
  const chips = cats.map((c,i)=>`<button class="chip ${i===0?'active':''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  const fresh = CATALOG.generated ? `Verified catalog · ${esc(CATALOG.generated)}` : (CATALOG.note || 'Seed catalog');
  return `
    <div class="toolbar">
      <input class="search" id="armory-search" placeholder="Search skills, plugins, MCP servers, hooks…" />
      <button class="btn sm ghost" id="armory-starter" title="Mark Context7, Playwright, anthropics/skills as installed">Starter pack ✓</button>
    </div>
    <div class="chips" id="armory-chips" style="margin-bottom:16px">${chips}</div>
    <div class="section-head"><h2 id="armory-count"></h2><span class="hint">${fresh} · ${Installed.count()} marked installed</span></div>
    <div class="grid cols-3" id="armory-grid"></div>
  `;
};
Views.after_armory = function(){
  const render = ()=>{
    const q = (document.getElementById('armory-search').value||'').toLowerCase();
    const cat = document.querySelector('#armory-chips .chip.active')?.dataset.cat || 'All';
    const items = CATALOG.items.filter(i=>{
      const on = Installed.has(i.name);
      const inCat = cat==='All' || (cat==='Installed' ? on : (i.category||'Other')===cat);
      const hay = `${i.name} ${i.what} ${i.why_great} ${i.kind}`.toLowerCase();
      return inCat && (!q || hay.includes(q));
    });
    document.getElementById('armory-count').textContent = `${items.length} power-up${items.length===1?'':'s'}`;
    document.getElementById('armory-grid').innerHTML = items.map(pwrCard).join('') || `<div class="empty"><div class="big">⌕</div>No matches. Run Research for more.</div>`;
    bindArmoryCards();
  };
  document.getElementById('armory-search').oninput = render;
  document.querySelectorAll('#armory-chips .chip').forEach(c=>{
    c.onclick = ()=>{ document.querySelectorAll('#armory-chips .chip').forEach(x=>x.classList.remove('active')); c.classList.add('active'); render(); };
  });
  document.getElementById('armory-starter').onclick = ()=>{
    const seeds = ['Context7 MCP','Playwright MCP','anthropics/skills'];
    seeds.forEach(n=>{
      const hit = CATALOG.items.find(i=>i.name===n || i.name.toLowerCase().includes(n.toLowerCase().split(' ')[0]));
      if (hit) Installed.set(hit.name, true);
    });
    // also mark common name variants
    CATALOG.items.filter(i=>/context7|playwright|anthropics\/skills/i.test(i.name)).forEach(i=>Installed.set(i.name, true));
    toast('Starter pack marked installed');
    render();
  };
  render();
};
function isInstallCmd(cmd){
  if (!cmd) return false;
  if (/^https?:/i.test(cmd)) return false;
  return /[\s/]/.test(cmd) || /^(claude|npm|npx|pip|uv|brew)\b/i.test(cmd);
}
function pwrCard(i){
  const on = Installed.has(i.name);
  const badge = i.badge ? `<span class="pwr-badge">${esc(i.badge)}</span>` : '';
  const installed = on ? `<span class="pwr-badge on">Installed</span>` : '';
  const why = i.why_great ? `<div class="pwr-why">“${esc(i.why_great)}”</div>` : '';
  const cmd = i.install_or_access || '';
  const canRun = isInstallCmd(cmd);
  return `<div class="card pwr-card ${on?'is-installed':''}">
    <div class="pwr-top">
      <div><div class="pwr-kind">${esc(i.kind||'tool')} · ${esc(i.category||'')}</div><div class="pwr-name">${esc(i.name)}</div></div>
      <div class="pwr-badges">${installed}${badge}</div>
    </div>
    <div class="pwr-what">${esc(i.what||'')}</div>
    ${why}
    <div class="pwr-foot">
      ${canRun
        ? `<code class="code-inline" title="${esc(cmd)}">${esc(cmd)}</code>
           <button class="btn sm" data-copy="${esc(cmd)}">Copy</button>
           <button class="btn sm primary" data-run="${esc(cmd)}" data-name="${esc(i.name)}">Run</button>`
        : `<button class="btn sm" data-open="${esc(i.source_url||cmd)}" style="flex:1">Open access →</button>`}
      <button class="btn sm ghost" data-toggle-install="${esc(i.name)}">${on?'Unmark':'Mark ✓'}</button>
      ${i.source_url ? `<button class="btn sm ghost" data-open="${esc(i.source_url)}">Source</button>`:''}
    </div>
  </div>`;
}
function bindArmoryCards(){
  document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy));
  document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openExternal(b.dataset.open));
  document.querySelectorAll('[data-toggle-install]').forEach(b=>b.onclick=()=>{
    const name = b.dataset.toggleInstall;
    Installed.set(name, !Installed.has(name));
    go('armory');
  });
  document.querySelectorAll('[data-run]').forEach(b=>b.onclick=async()=>{
    const cmd = b.dataset.run;
    const name = b.dataset.name;
    if (!Avidas.isTauri){ toast('Open Avidas as the app to run installs','err'); return; }
    b.disabled = true; b.textContent = '…';
    try{
      const r = await invoke('run_install', { command: cmd });
      if (r && r.ok){
        Installed.set(name, true);
        toast('Install finished');
        go('armory');
      } else {
        toast(r?.message || r?.output || 'Install failed','err');
        b.disabled = false; b.textContent = 'Run';
      }
    }catch(e){
      toast(String(e.message||e),'err');
      b.disabled = false; b.textContent = 'Run';
    }
  });
}

/* ---------------- KEY VAULT ---------------- */
Views.vault = function(){
  const rows = AvidasData.providers.map(p=>{
    const val = Keys.get(p.id);
    const set = !!val;
    return `<div class="kv-row" data-id="${p.id}">
      <div class="kv-logo" style="color:${p.color}">${p.glyph}</div>
      <div class="kv-info">
        <div class="kv-name">${esc(p.name)} <span class="kv-state ${set?'set':''}" data-state="${p.id}">${set?'key set':'no key'}</span></div>
        <div class="kv-use">${esc(p.use)} · <span class="kbd">${esc(p.keyEnv)}</span></div>
      </div>
      <div class="kv-input">
        <input type="password" placeholder="paste ${esc(p.name)} key" data-key="${p.id}" value="${esc(val)}" />
        <button class="btn sm" data-save="${p.id}">Save</button>
        ${p.test?`<button class="btn sm ghost" data-test="${p.id}">Test</button>`:''}
        <a href="${esc(p.getKey)}" class="btn sm ghost">Get ↗</a>
      </div>
    </div>`;
  }).join('');
  return `
    <div class="note" style="margin-bottom:18px">
      <b>BYOK — bring your own key.</b> Keys live only on this Mac (local storage + mirrored <span class="kbd">keys.local.json</span> when native). They are <b>never</b> bundled into a shipped build or committed to git. Core features work without any key; Studio &amp; research unlock as you add them. Next hardening: OS Keychain.
    </div>
    ${rows}
  `;
};
Views.after_vault = function(){
  document.querySelectorAll('[data-save]').forEach(b=>b.onclick=()=>{
    const id=b.dataset.save; const inp=document.querySelector(`[data-key="${id}"]`);
    Keys.set(id, inp.value.trim());
    const st=document.querySelector(`[data-state="${id}"]`);
    const on = !!inp.value.trim();
    st.textContent = on?'key set':'no key'; st.classList.toggle('set', on);
    toast(on?'Key saved locally':'Key cleared');
  });
  document.querySelectorAll('[data-test]').forEach(b=>b.onclick=async()=>{
    const id=b.dataset.test; const key=document.querySelector(`[data-key="${id}"]`).value.trim();
    if(!key){ toast('Paste a key first','err'); return; }
    b.innerHTML='<span class="loading"></span>'; b.disabled=true;
    try{
      if(!Avidas.isTauri) throw new Error('Open Avidas as the app to test keys (browser CORS blocks provider APIs).');
      const r = await invoke('test_key',{ provider:id, apiKey:key });
      toast(r && r.ok ? `${id}: ${r.message||'OK'}` : `${id}: ${r?.message||'failed'}`, r&&r.ok?'':'err');
    }catch(e){ toast(String(e.message||e),'err'); }
    b.textContent='Test'; b.disabled=false;
  });
};

/* ---------------- STUDIO ---------------- */
Views.studio = function(){
  const imageProviders = AvidasData.providers.filter(p=>p.tag==='image' && Keys.get(p.id));
  const opts = imageProviders.length
    ? imageProviders.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')
    : `<option value="">— add an image key in the Vault —</option>`;
  return `
    <div class="studio-grid">
      <div class="card">
        <h3>✦ Generate</h3>
        <div class="field"><label>Provider</label><select id="st-provider">${opts}</select></div>
        <div class="field"><label>Prompt</label><textarea id="st-prompt" placeholder="A 1024×1024 app icon: emerald-to-ember forge glyph 'A', dark background, premium, soft glow…"></textarea></div>
        <div class="field"><label>Aspect / size</label>
          <select id="st-size">
            <option value="1024x1024">Square · 1024 (icons)</option>
            <option value="1408x768">Wide · 16:9 (banners)</option>
            <option value="768x1408">Tall · 9:16 (posters)</option>
          </select>
        </div>
        <button class="btn primary" id="st-go" style="width:100%">Generate art</button>
        <div class="muted" style="margin-top:10px">Amplifier — routes through Avidas' native layer using your Vault key. ${Avidas.isTauri?'':'<b style="color:var(--ember)">Web preview — run the app to generate.</b>'}</div>
      </div>
      <div class="card">
        <h3>Canvas</h3>
        <div class="canvas" id="st-canvas">Your generated art appears here. Save it, then run <span class="kbd">npm run icon</span> to wire an app icon.</div>
      </div>
    </div>
  `;
};
Views.after_studio = function(){
  const goBtn = document.getElementById('st-go');
  goBtn.onclick = async ()=>{
    const provider = document.getElementById('st-provider').value;
    const prompt = document.getElementById('st-prompt').value.trim();
    const size = document.getElementById('st-size').value;
    const canvas = document.getElementById('st-canvas');
    if(!provider){ toast('Add an image provider key in the Vault first','err'); return; }
    if(!prompt){ toast('Write a prompt','err'); return; }
    if(!Avidas.isTauri){ toast('Open Avidas as the app to generate (browser CORS blocks provider APIs).','err'); return; }
    canvas.innerHTML='<span class="loading"></span> conjuring…';
    goBtn.disabled=true;
    try{
      const key = Keys.get(provider);
      const r = await invoke('gen_image',{ provider, prompt, apiKey:key, size });
      if(r && r.b64){
        canvas.innerHTML = `<img src="data:image/png;base64,${r.b64}" alt="generated"/>`;
        toast('Art generated');
      } else { throw new Error(r?.message||'No image returned'); }
    }catch(e){ canvas.textContent='⚠ '+(e.message||e); toast('Generation failed','err'); }
    goBtn.disabled=false;
  };
};

/* ---------------- HANDOFF (was Pipeline) ---------------- */
Views.pipeline = function(){
  const target = Store.get('pipelineTarget', '');
  const steps = [
    { n:'01', t:'Setup', d:'Local git init + status. Private GitHub push stays in the repo-setup playbook / skill.', cmd:'setup' },
    { n:'02', t:'Test',  d:'Run typecheck / unit / cargo test. Keep it green before notarize.', cmd:'test' },
    { n:'03', t:'Inspect', d:'Check codesign / Gatekeeper on the built .app — no notarytool, no Apple creds.', cmd:'notarize' },
    { n:'04', t:'Deliver',  d:'Copy the latest .dmg to Desktop if present. Real notarize lives in Drydock.', cmd:'ship' },
  ].map(s=>`<div class="pipe-step">
      <div class="ps-n">${s.n}</div><div class="ps-t">${s.t}</div><div class="ps-d">${s.d}</div>
      <div class="ps-run"><button class="btn sm primary" data-pipe="${s.cmd}">Run ${s.t}</button></div>
    </div>`).join('');
  return `
    <div class="note" style="margin-bottom:18px">
      <b>Handoff, not ship.</b> These stages <i>inspect</i> a target app folder. Avidas never stores Apple credentials or runs <code class="code-inline">notarytool</code>. For Developer-ID notarize, landing page, storefront &amp; revenue, open <b>Drydock</b>.
    </div>
    <div class="field" style="max-width:560px">
      <label>Target app folder</label>
      <input id="pipe-target" placeholder="/path/to/SomeApp" value="${esc(target)}" />
    </div>
    <div class="pipe-steps" style="margin-top:14px">${steps}</div>
    <div class="section-head"><h2>Console</h2><button class="btn sm ghost" id="pipe-clear">Clear</button></div>
    <div class="console" id="pipe-console"><span class="dim">Pick a target folder and run a stage. Output streams here.</span></div>
    ${Avidas.isTauri?'':'<div class="note" style="margin-top:14px"><b>Web preview.</b> Handoff shells out to git / cargo — run Avidas as the app to execute it.</div>'}

    <div class="section-head" style="margin-top:22px"><h2>Open Drydock</h2><span class="hint">the fleet ship-and-sell command center</span></div>
    <div class="note">
      Hand the build to Drydock when Setup and Test are green and you need a Gatekeeper-passing dmg.
      <div style="margin-top:12px;display:flex;gap:9px;flex-wrap:wrap">
        <button class="btn primary" data-drydock>Open Drydock →</button>
        <button class="btn ghost" data-goto="playbooks">Ship &amp; Notarize playbook</button>
      </div>
    </div>
  `;
};
Views.after_pipeline = function(){
  const tgt = document.getElementById('pipe-target');
  tgt.onchange = ()=>Store.set('pipelineTarget', tgt.value.trim());
  const con = document.getElementById('pipe-console');
  const log = (msg, cls)=>{ const s=document.createElement('div'); if(cls)s.className=cls; s.textContent=msg; con.appendChild(s); con.scrollTop=con.scrollHeight; };
  document.getElementById('pipe-clear').onclick=()=>con.innerHTML='';
  document.querySelectorAll('[data-pipe]').forEach(b=>b.onclick=async()=>{
    const stage=b.dataset.pipe; const dir=tgt.value.trim();
    if(!dir){ toast('Set a target app folder','err'); return; }
    if(!Avidas.isTauri){ toast('Run Avidas as the app to execute Handoff','err'); return; }
    log(`\n▲ ${stage.toUpperCase()} → ${dir}`, 'ok'); b.disabled=true;
    try{
      const r = await invoke('run_stage',{ stage, dir });
      log(r.output||'(no output)', r.ok?'':'err');
      log(r.ok?`✓ ${stage} complete`:`✗ ${stage} failed`, r.ok?'ok':'err');
    }catch(e){ log('✗ '+(e.message||e),'err'); }
    b.disabled=false;
  });
  bindGoto();
  bindDrydock();
};

/* ---------------- PLAYBOOKS ---------------- */
const PLAYBOOKS = [
  {
    id:'repo-setup', icon:'⎇', title:'Repo Setup', tag:'git init → private GitHub backup',
    blurb:'Put a project under version control and back it up to its own <b>private</b> Sparkey333/&lt;name&gt; repo. Private push is the standing default; still ask for public / gist / 3rd-party. Scan exactly what will commit before the first push.',
    log:'CASE-STUDY-repo-setup.md', skill:'repo-setup',
    steps:[
      { t:'Init on main (if not already a repo)', c:'git -C "$APP" rev-parse --git-dir 2>/dev/null || git -C "$APP" init -b main' },
      { t:'Stage, then scan EXACTLY what will commit', c:'git -C "$APP" add -A && git -C "$APP" ls-files --cached | grep -iE \'(^|/)\\.env($|\\.local$)|\\.pem$|credential|\\.(key|gb|gba|nes|iso|state|sav)$|bios\' || echo CLEAN' },
      { t:'Commit (with the co-author trailer)', c:'git -C "$APP" commit -q -m "$NAME v0.1.0 — initial import"' },
      { t:'Create the PRIVATE repo + push in one shot', c:'gh repo create "$NAME" --private --source="$APP" --remote=origin --push' },
      { t:'Verify private + in sync', c:'gh repo view "Sparkey333/$NAME" --json visibility,isPrivate,url' },
    ],
  },
  {
    id:'ship-notarize', icon:'✦', title:'Ship & Notarize', tag:'Developer-ID → double-clickable dmg',
    blurb:'Turn a Tauri build into a real, Gatekeeper-passing, notarized dmg — the fleet’s #1 shipping gate. Credentials live only in the Keychain profile <code class="code-inline">darkhearts-notary</code>, never in code. <b>Drydock</b> runs this across the whole fleet.',
    log:'CASE-STUDY-ship-notarize.md', skill:'ship-notarized',
    connector:{ name:'Drydock', label:'Open Drydock — run the real notarize + launch →', fallback:null },
    steps:[
      { t:'Preflight (read-only) — checks cert + profile + tools', c:'~/.claude/skills/ship-notarized/scripts/doctor.sh' },
      { t:'Ship it — one command per app', c:'~/.claude/skills/ship-notarized/scripts/ship.sh /path/to/<App>' },
      { t:'…notarize (foreground, ~5–10 min)', c:'xcrun notarytool submit "$DMG" --keychain-profile darkhearts-notary --wait' },
      { t:'…staple the ticket into the dmg', c:'xcrun stapler staple "$DMG"' },
      { t:'…verify the honest gate', c:'spctl -a -t open --context context:primary-signature -v "$DMG"   # accepted' },
    ],
  },
];

Views.playbooks = function(){
  const cards = PLAYBOOKS.map(p=>{
    const steps = p.steps.map((s,i)=>`
      <div class="pb-step">
        <div class="pb-step-n">${String(i+1).padStart(2,'0')}</div>
        <div class="pb-step-body">
          <div class="pb-step-t">${s.t}</div>
          <div class="pb-cmd"><code>${esc(s.c)}</code><button class="btn sm ghost" data-copy="${esc(s.c)}">Copy</button></div>
        </div>
      </div>`).join('');
    const allCmds = p.steps.map(s=>s.c).join('\n');
    const connector = p.connector
      ? `<button class="btn primary" data-drydock>${esc(p.connector.label)}</button>` : '';
    return `<div class="card pb-card">
      <div class="pb-head"><span class="pb-ico">${p.icon}</span>
        <div><div class="pb-title">${esc(p.title)}</div><div class="pb-tag">${esc(p.tag)}</div></div>
      </div>
      <div class="pb-blurb">${p.blurb}</div>
      <div class="pb-steps">${steps}</div>
      <div class="pb-foot">
        <button class="btn sm" data-copy="${esc(allCmds)}">Copy all commands</button>
        <button class="btn sm ghost" data-openlog="${esc(p.log)}">Open full log ↗</button>
        <span class="pb-ref">skill: <span class="kbd">${esc(p.skill)}</span> · log: <span class="kbd">docs/${esc(p.log)}</span></span>
        ${connector}
      </div>
    </div>`;
  }).join('');
  return `
    <div class="note" style="margin-bottom:18px">
      <b>Playbooks</b> are verified, reusable processes — copy commands to run by hand, or open the full case-study log. Real notarize / launch / sell hands off to <b>Drydock</b>.
    </div>
    <div class="pb-grid">${cards}</div>
  `;
};
Views.after_playbooks = function(){
  document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy));
  document.querySelectorAll('[data-openlog]').forEach(b=>b.onclick=()=>{
    const base = Paths.docs || (Paths.project ? Paths.project + '/docs' : null);
    if (!base){ toast('Docs path unknown — open docs/ in the repo','err'); return; }
    osOpen({ path:`${base}/${b.dataset.openlog}` });
  });
  bindDrydock();
};

function bindDrydock(){
  const conn = PLAYBOOKS.find(p=>p.connector)?.connector || { name:'Drydock' };
  const fallback = Paths.home ? `${Paths.home}/Drydock/src-tauri/target/release/bundle/macos/Drydock.app` : null;
  document.querySelectorAll('[data-drydock]').forEach(b=>b.onclick=()=>osOpen({ app:conn.name, path: fallback || undefined }));
}

/* ---------------- RESEARCH ---------------- */
const RESEARCH_PROMPT = `Research the best, highest-rated Claude Code skills, plugins, MCP servers, hooks, subagents, statuslines, shipping automation, and BYOK creative providers as of today.
For each item provide: name, kind, category, what, why_great, popularity_signal, install_or_access, source_url, badge, confidence.
Verify each exists and is current.
Respond with ONLY a JSON object (no markdown fences) shaped as:
{"generated":"YYYY-MM-DD","note":"","count":N,"items":[{"name":"","kind":"","category":"","what":"","why_great":"","popularity_signal":"","install_or_access":"","source_url":"","badge":"","confidence":"high|medium|low"}]}
Avidas will write this to src/data/catalog.json.`;

Views.research = function(){
  const fresh = CATALOG.generated ? `Last verified: ${esc(CATALOG.generated)}` : 'Not yet run — showing seed picks';
  const cats = Array.from(new Set(CATALOG.items.map(i=>i.category||'Other')));
  const catChips = cats.map(c=>`<span class="tag">${esc(c)} · ${CATALOG.items.filter(i=>(i.category||'Other')===c).length}</span>`).join(' ');
  const root = Store.get('researchRoot', Paths.project || '');
  return `
    <div class="research-hero">
      <h2>⌕ Research Engine</h2>
      <p>Refresh the Armory catalog — parallel search, adversarial fact-check, write verified JSON. This is a <b>pillar</b>: keep it current so you always have new options to test.</p>
      <div class="field" style="margin-top:14px;max-width:560px">
        <label>Project root (where catalog.json lives)</label>
        <input id="rs-root" placeholder="/path/to/Avidas" value="${esc(root)}" />
      </div>
      <div style="margin-top:14px;display:flex;gap:9px;flex-wrap:wrap">
        <button class="btn primary" id="rs-run">Refresh catalog via Claude</button>
        <button class="btn ghost" id="rs-copy">Copy research prompt</button>
        <button class="btn ghost" data-open="https://github.com/anthropics/claude-code">Claude Code docs ↗</button>
      </div>
    </div>
    <div class="section-head"><h2>Catalog status</h2><span class="hint">${fresh}</span></div>
    <div class="card"><div class="muted">${CATALOG.items.length} verified power-ups across:</div><div style="margin-top:10px;display:flex;gap:7px;flex-wrap:wrap">${catChips}</div></div>
  `;
};
Views.after_research = function(){
  bindGoto();
  document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openExternal(b.dataset.open));
  const rootEl = document.getElementById('rs-root');
  rootEl.onchange = ()=>Store.set('researchRoot', rootEl.value.trim());
  document.getElementById('rs-copy').onclick=()=>copy(RESEARCH_PROMPT);
  document.getElementById('rs-run').onclick=async()=>{
    const b=document.getElementById('rs-run');
    const root = rootEl.value.trim() || Paths.project || '';
    if(!Avidas.isTauri){ toast('Run Avidas as the app to refresh via the Claude CLI','err'); return; }
    if(!root){ toast('Set the project root (Avidas folder)','err'); return; }
    Store.set('researchRoot', root);
    b.innerHTML='<span class="loading"></span> researching…'; b.disabled=true;
    try{
      const r = await invoke('claude_research',{ prompt:RESEARCH_PROMPT, project: root });
      if(r && r.ok){
        if (r.wrote) toast(`Catalog refreshed · ${r.count||'?'} items`);
        else toast('Claude finished — reload if catalog did not update');
        await loadCatalog();
        go('research');
      } else {
        toast(r?.message||'Research failed — is the `claude` CLI installed?','err');
      }
    }catch(e){ toast(String(e.message||e),'err'); }
    b.textContent='Refresh catalog via Claude'; b.disabled=false;
  };
};

/* ---------------- DESIGN / TOKENS ---------------- */
const TOK = {
  colors: [
    { title:'Surfaces', items:['--bg','--bg-2','--panel','--panel-2','--well','--console-bg','--line','--line-soft'] },
    { title:'Ink', items:['--ink','--ink-dim','--ink-faint','--on-accent'] },
    { title:'Accents', items:['--accent','--accent-deep','--accent-2','--accent-3','--danger'] },
    { title:'Tints & glow', items:['--tint-accent-weak','--tint-accent-soft','--tint-accent','--tint-accent-strong','--tint-2-soft','--tint-2','--tint-3','--glow-accent'] },
    { title:'Borders', items:['--border-warm','--border-cool','--border-gold','--border-danger'] },
  ],
  type: [['--text-2xs','10.5px'],['--text-xs','11.5px'],['--text-sm','12.5px'],['--text-base','13.5px'],['--text-md','14.5px'],['--text-lg','16px'],['--text-xl','18px'],['--text-2xl','21px'],['--text-3xl','27px'],['--text-4xl','34px']],
  space: [['--space-1','2px'],['--space-2','4px'],['--space-3','6px'],['--space-4','8px'],['--space-5','10px'],['--space-6','12px'],['--space-7','14px'],['--space-8','16px'],['--space-9','18px'],['--space-10','20px'],['--space-12','24px'],['--space-14','30px'],['--space-16','38px'],['--space-20','60px']],
  radius: ['--r-2xs','--r-xs','--r-sm','--r-md','--r-lg','--r-xl','--r-pill','--r-circle'],
  shadow: ['--shadow-sm','--shadow-md','--shadow-glow'],
};

Views.tokens = function(){
  const active = currentTheme();
  const themeCards = THEMES.map(t=>`
    <button class="theme-card ${t.id===active?'active':''}" data-theme-set="${t.id}">
      <div class="tc-dots">
        <span class="tc-dot" style="background:${t.swatch[0]}"></span>
        <span class="tc-dot" style="background:${t.swatch[1]}"></span>
      </div>
      <div class="tc-name">${esc(t.name)} ${t.id===active?'<span class="tc-on">● active</span>':''}</div>
      <div class="tc-desc">${esc(t.desc)}</div>
    </button>`).join('');

  const swatch = (name)=>`
    <div class="swatch" data-copy="var(${name})" title="Click to copy var(${name})">
      <div class="sw-chip checker"><i class="sw-fill" style="background:var(${name})"></i></div>
      <div class="sw-meta"><div class="sw-name">${name}</div><div class="sw-val" data-resolve="${name}">—</div></div>
    </div>`;
  const colorBlocks = TOK.colors.map(g=>`
    <div class="section-head"><h2>${esc(g.title)}</h2><span class="hint">${g.items.length} tokens</span></div>
    <div class="swatch-grid">${g.items.map(swatch).join('')}</div>`).join('');

  const typeRows = TOK.type.map(([n,v])=>`
    <div class="type-row" data-copy="var(${n})" title="Click to copy var(${n})">
      <span class="ty-sample" style="font-size:var(${n})">Forge tempers steel</span>
      <span class="ty-name">${n}</span><span class="ty-val">${v}</span>
    </div>`).join('');

  const spaceRows = TOK.space.map(([n,v])=>`
    <div class="scale-row" data-copy="var(${n})" title="Click to copy var(${n})">
      <span class="sc-name">${n}</span><span class="sc-bar" style="width:var(${n})"></span><span class="sc-val">${v}</span>
    </div>`).join('');

  const radiusBoxes = TOK.radius.map(n=>`
    <div class="radius-box" data-copy="var(${n})" title="Click to copy var(${n})">
      <div class="rb-demo" style="border-radius:var(${n})"></div><div class="rb-name">${n}</div>
    </div>`).join('');

  const shadowBoxes = TOK.shadow.map(n=>`
    <div class="shadow-box" data-copy="var(${n})" title="Click to copy var(${n})">
      <div class="sh-demo" style="box-shadow:var(${n})"></div><div class="sh-name">${n}</div>
    </div>`).join('');

  return `
    <div class="tok-intro">
      <div class="tok-layer"><div class="l-n">Layer 1</div><div class="l-t">Primitives</div><div class="l-d">Raw house palette &amp; scales. Theme-independent. Never used directly in components.</div></div>
      <div class="tok-layer"><div class="l-n">Layer 2 <span class="l-arrow">→</span></div><div class="l-t">Semantic</div><div class="l-d">Role tokens components consume (<span class="kbd">--bg</span>, <span class="kbd">--accent</span>). These switch per theme.</div></div>
      <div class="tok-layer"><div class="l-n">Layer 3 <span class="l-arrow">→</span></div><div class="l-t">Component</div><div class="l-d">A few per-part knobs (<span class="kbd">--card-pad</span>, <span class="kbd">--btn-radius</span>) derived from semantic.</div></div>
    </div>

    <div class="section-head"><h2>Theme</h2><span class="hint">live · saved locally · every token below re-derives</span></div>
    <div class="theme-switch">${themeCards}</div>

    <div class="section-head" style="margin-top:30px"><h2>Signature gradient</h2><span class="hint">--grad · accent → accent-2</span></div>
    <div class="scale-row" data-copy="var(--grad)" title="Click to copy var(--grad)" style="cursor:pointer">
      <span class="sc-bar" style="width:100%;height:30px;border-radius:var(--r-md)"></span>
    </div>

    <div style="margin-top:24px"></div>
    ${colorBlocks}

    <div class="section-head" style="margin-top:30px"><h2>Type scale</h2><span class="hint">click any to copy</span></div>
    <div class="type-list">${typeRows}</div>

    <div class="section-head" style="margin-top:30px"><h2>Spacing</h2><span class="hint">≈4px base</span></div>
    <div class="scale-list">${spaceRows}</div>

    <div class="section-head" style="margin-top:30px"><h2>Radius</h2><span class="hint"></span></div>
    <div class="radius-grid">${radiusBoxes}</div>

    <div class="section-head" style="margin-top:30px"><h2>Elevation</h2><span class="hint"></span></div>
    <div class="shadow-grid">${shadowBoxes}</div>

    <div class="section-head" style="margin-top:30px"><h2>Export</h2></div>
    <div class="note">
      Source of truth: <span class="kbd">src/css/tokens.css</span> · machine-readable mirror <span class="kbd">src/data/tokens.json</span> · docs <span class="kbd">DESIGN-TOKENS.md</span>.
      <div style="margin-top:12px;display:flex;gap:9px;flex-wrap:wrap">
        <button class="btn sm" id="tok-copy-active">Copy “${esc(THEMES.find(t=>t.id===active).name)}” as CSS</button>
        <button class="btn sm ghost" id="tok-copy-names">Copy all token names</button>
      </div>
    </div>
  `;
};
Views.after_tokens = function(){
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;left:-9999px;top:-9999px;visibility:hidden';
  document.body.appendChild(probe);
  const resolve = (name)=>{ try{ probe.style.color=''; probe.style.color='var('+name+')'; const c=getComputedStyle(probe).color; return c||''; }catch(e){ return ''; } };
  document.querySelectorAll('[data-resolve]').forEach(el=>{ const v=resolve(el.dataset.resolve); if(v) el.textContent=v; });
  probe.remove();

  document.querySelectorAll('[data-theme-set]').forEach(b=>b.onclick=()=>{
    applyTheme(b.dataset.themeSet);
    toast('Theme: '+(THEMES.find(t=>t.id===b.dataset.themeSet)?.name||b.dataset.themeSet));
    go('tokens');
  });

  document.querySelectorAll('[data-copy]').forEach(el=>el.onclick=()=>copy(el.dataset.copy));

  const active = currentTheme();
  document.getElementById('tok-copy-active').onclick=()=>{
    const names = TOK.colors.flatMap(g=>g.items);
    const p = document.createElement('span'); p.style.cssText='position:absolute;left:-9999px';
    document.body.appendChild(p);
    const lines = names.map(n=>{ p.style.color=''; p.style.color='var('+n+')'; const c=getComputedStyle(p).color; return '  '+n+': '+(c||'/* see tokens.css */')+';'; });
    p.remove();
    copy(`/* Avidas — "${active}" theme colors (resolved).\n   Type, spacing, radius & motion are theme-independent — see css/tokens.css */\n:root[data-theme="${active}"]{\n${lines.join('\n')}\n}`);
  };
  document.getElementById('tok-copy-names').onclick=()=>{
    const names = [...TOK.colors.flatMap(g=>g.items), ...TOK.type.map(t=>t[0]), ...TOK.space.map(s=>s[0]), ...TOK.radius, ...TOK.shadow];
    copy(names.map(n=>'var('+n+')').join('\n'));
  };
};

/* ---------------- SETTINGS ---------------- */
Views.settings = function(){
  const usage = Store.get('usageOptIn', false);
  return `
    <div class="grid cols-2">
      <div class="card">
        <h3>About Avidas</h3>
        <div class="muted">Forge pillar — Claude Code power-up command center (Armory · Vault · Research). Hands notarize &amp; sell to Drydock. DarkHearts · <span class="kbd">com.darkhearts.avidas</span> · v0.2.0.</div>
        <div style="margin-top:12px"><button class="btn sm ghost" data-goto="dashboard">Mission home →</button></div>
      </div>
      <div class="card">
        <h3>Anonymous usage</h3>
        <div class="muted">Off by default. If enabled, sends only anonymous event counts (never keys, prompts, or file contents) to help improve Avidas.</div>
        <label style="display:flex;align-items:center;gap:9px;margin-top:12px;font-size:13px;cursor:pointer">
          <input type="checkbox" id="usage-toggle" ${usage?'checked':''}/> Enable anonymous usage
        </label>
      </div>
    </div>
    <div class="section-head"><h2>Scope</h2></div>
    <div class="note">
      <b>In:</b> Armory · Key Vault · Research · Studio · Handoff inspect · Playbooks · Design tokens.<br/>
      <b>Out:</b> notarize credentials, storefront, payments (→ Drydock). See <span class="kbd">MISSION.md</span>.
    </div>
    <div class="section-head"><h2>Feedback</h2></div>
    ${feedbackCard()}
    <div class="section-head"><h2>BYOK keys</h2></div>
    <div class="note">Keys are stored locally and gitignored. Manage them in the <a href="#" data-goto="vault">Key Vault</a>. They are never compiled into a shipped build.</div>
  `;
};
Views.after_settings = function(){
  bindGoto(); bindFeedback();
  const t=document.getElementById('usage-toggle');
  if(t) t.onchange=()=>{ Store.set('usageOptIn', t.checked); toast(t.checked?'Usage sharing on':'Usage sharing off'); };
};

/* ---------------- shared bits ---------------- */
function feedbackCard(){
  const repo = 'sparkey333/avidas';
  const diag = `\n\n---\nAvidas v0.2.0 · ${navigator.platform||'mac'} · ${navigator.language||''}`;
  const issue = `https://github.com/${repo}/issues/new?title=${encodeURIComponent('[feedback] ')}&body=${encodeURIComponent('What happened / what would make Avidas better:\n\n'+diag)}`;
  const mail = `mailto:brandonlbarkey@gmail.com?subject=${encodeURIComponent('Avidas feedback')}&body=${encodeURIComponent('Thoughts:'+diag)}`;
  return `<div class="card">
    <h3>Send feedback</h3>
    <div class="muted">Found a bug or have an idea? Opens a prefilled GitHub issue (with a tiny diagnostics block — never your keys or files), with an email fallback.</div>
    <div style="display:flex;gap:9px;margin-top:13px;flex-wrap:wrap">
      <button class="btn primary" data-open="${esc(issue)}">Open GitHub issue ↗</button>
      <button class="btn ghost" data-open="${esc(mail)}">Email instead</button>
      <button class="btn ghost" data-copy="${esc('Avidas v0.2.0 — feedback: ')}">Copy template</button>
    </div>
  </div>`;
}
function bindFeedback(){
  document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openExternal(b.dataset.open));
  document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy));
}
function bindGoto(){
  document.querySelectorAll('[data-goto]').forEach(b=>b.onclick=(e)=>{ e.preventDefault(); go(b.dataset.goto); });
}
