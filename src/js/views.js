/* ============================================================
   Avidas views
   ============================================================ */
const Views = {};

/* ---------------- DASHBOARD ---------------- */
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
    <div class="stats">
      <div class="stat"><div class="k">Power-ups</div><div class="v">${CATALOG.items.length}</div><div class="sub">in the Armory</div></div>
      <div class="stat"><div class="k">Skill keys</div><div class="v">${(KEYCHAIN.stats&&KEYCHAIN.stats.total)||KEYCHAIN.keys.length||0}</div><div class="sub">on the keychain</div></div>
      <div class="stat"><div class="k">Keys set</div><div class="v">${Keys.count()}</div><div class="sub">of ${AvidasData.providers.length} providers</div></div>
      <div class="stat"><div class="k">Next steps</div><div class="v">${AvidasData.actions.length-done}</div><div class="sub">${done} done</div></div>
    </div>

    <div class="section-head"><h2>Action board</h2><span class="hint">checks persist locally</span></div>
    <div class="grid cols-2">${cards}</div>

    <div class="section-head"><h2>Feedback</h2><span class="hint">ships with every build</span></div>
    ${feedbackCard()}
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
  bindFeedback();
};

/* ---------------- ARMORY ---------------- */
Views.armory = function(){
  const cats = ['All', ...Array.from(new Set(CATALOG.items.map(i=>i.category||'Other')))];
  const chips = cats.map((c,i)=>`<button class="chip ${i===0?'active':''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  const fresh = CATALOG.generated ? `Verified catalog · ${esc(CATALOG.generated)}` : (CATALOG.note || 'Seed catalog');
  return `
    <div class="toolbar">
      <input class="search" id="armory-search" placeholder="Search skills, plugins, MCP servers, hooks…" />
    </div>
    <div class="chips" id="armory-chips" style="margin-bottom:16px">${chips}</div>
    <div class="section-head"><h2 id="armory-count"></h2><span class="hint">${fresh}</span></div>
    <div class="grid cols-3" id="armory-grid"></div>
  `;
};
Views.after_armory = function(){
  const render = ()=>{
    const q = (document.getElementById('armory-search').value||'').toLowerCase();
    const cat = document.querySelector('#armory-chips .chip.active')?.dataset.cat || 'All';
    const items = CATALOG.items.filter(i=>{
      const inCat = cat==='All' || (i.category||'Other')===cat;
      const hay = `${i.name} ${i.what} ${i.why_great} ${i.kind}`.toLowerCase();
      return inCat && (!q || hay.includes(q));
    });
    document.getElementById('armory-count').textContent = `${items.length} power-up${items.length===1?'':'s'}`;
    document.getElementById('armory-grid').innerHTML = items.map(pwrCard).join('') || `<div class="empty"><div class="big">⌕</div>No matches. Run the Research engine for more.</div>`;
    bindArmoryCards();
  };
  document.getElementById('armory-search').oninput = render;
  document.querySelectorAll('#armory-chips .chip').forEach(c=>{
    c.onclick = ()=>{ document.querySelectorAll('#armory-chips .chip').forEach(x=>x.classList.remove('active')); c.classList.add('active'); render(); };
  });
  render();
};
function pwrCard(i){
  const badge = i.badge ? `<span class="pwr-badge">${esc(i.badge)}</span>` : '';
  const why = i.why_great ? `<div class="pwr-why">“${esc(i.why_great)}”</div>` : '';
  const cmd = i.install_or_access || '';
  const isCmd = /[\s/]/.test(cmd) && !/^https?:/.test(cmd);
  return `<div class="card pwr-card">
    <div class="pwr-top">
      <div><div class="pwr-kind">${esc(i.kind||'tool')} · ${esc(i.category||'')}</div><div class="pwr-name">${esc(i.name)}</div></div>
      ${badge}
    </div>
    <div class="pwr-what">${esc(i.what||'')}</div>
    ${why}
    <div class="pwr-foot">
      ${isCmd ? `<code class="code-inline" title="${esc(cmd)}">${esc(cmd)}</code>
        <button class="btn sm" data-copy="${esc(cmd)}">Copy</button>` :
        `<button class="btn sm" data-open="${esc(i.source_url||cmd)}" style="flex:1">Open access →</button>`}
      ${i.source_url ? `<button class="btn sm ghost" data-open="${esc(i.source_url)}">Source</button>`:''}
    </div>
  </div>`;
}
function bindArmoryCards(){
  document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy));
  document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openExternal(b.dataset.open));
}

/* ---------------- SKILLMASTER ---------------- */
const SM_TIER_ORDER = ['Mythic','Masterwork','Forge','Flame','Ember','Spark'];
const LOCAL_MAC = () => (KEYCHAIN.localMac || {
  home: '/Users/ansom',
  avidas: '/Users/ansom/Avidas',
  desktop: '/Users/ansom/Desktop',
  drydockApp: '/Users/ansom/Drydock/src-tauri/target/release/bundle/macos/Drydock.app',
  note: 'All ship/open/refresh lanes target this local Mac for now.',
});
function smPowerBar(power){
  const p = Math.max(0, Math.min(100, Number(power)||0));
  return `<div class="sm-bar" title="Power ${p}"><i style="width:${p}%"></i></div>`;
}
function smSteps(steps){
  if(!steps || !steps.length) return '';
  const rows = steps.map((s,i)=>`
    <div class="sm-step">
      <div class="sm-step-n">${String(i+1).padStart(2,'0')}</div>
      <div class="sm-step-body">
        <div class="sm-step-t">${esc(s.t||s)}</div>
        ${s.c?`<div class="sm-step-cmd"><code>${esc(s.c)}</code><button class="btn sm ghost" data-copy="${esc(s.c)}">Copy</button></div>`:''}
      </div>
    </div>`).join('');
  return `<div class="sm-steps"><div class="sm-steps-label">Steps</div>${rows}</div>`;
}
function smLinks(links){
  if(!links || !links.length) return '';
  const btns = links.map(l=>{
    const url = l.url || l.href || '';
    const label = l.label || l.title || url;
    if(!url) return '';
    return `<a class="sm-link" href="${esc(url)}" data-open="${esc(url)}">${esc(label)} ↗</a>`;
  }).filter(Boolean).join('');
  return btns ? `<div class="sm-links"><div class="sm-steps-label">Sites &amp; docs</div><div class="sm-link-row">${btns}</div></div>` : '';
}
function smKeyCard(k){
  const seen = Store.get('skillmasterSeen', {});
  const on = !!seen[k.id];
  const evidence = (k.evidence||[]).slice(0,2).map(e=>`<li>${esc(e)}</li>`).join('');
  const path = k.macPath || k.path || '';
  const meta = [
    k.ring, k.family, k.status, k.calls!=null?`${k.calls} calls`:null, k.xp!=null?`${k.xp} XP`:null
  ].filter(Boolean).map(x=>`<span class="tag">${esc(String(x))}</span>`).join('');
  const links = k.links || (k.source_url ? [{label:'Source / site', url:k.source_url}] : []);
  return `<div class="sm-key ${on?'seen':''}" data-sm-id="${esc(k.id)}">
    <div class="sm-key-top">
      <button class="action-check ${on?'on':''}" data-sm-check="${esc(k.id)}" title="Mark inspected">${on?'✓':''}</button>
      <div class="sm-key-main">
        <div class="sm-key-tier tier-${esc((k.tier||'Spark').toLowerCase())}">${esc(k.tier||'Spark')} · ${esc(String(k.power??0))}</div>
        <div class="sm-key-name">${esc(k.name||k.slug)}</div>
        <div class="sm-key-focus">${esc(k.focus||'')}</div>
        ${smPowerBar(k.power)}
        <div class="sm-key-meta">${meta}</div>
        ${smSteps(k.steps)}
        ${smLinks(links)}
        ${evidence?`<ul class="sm-evidence">${evidence}</ul>`:''}
        <div class="sm-key-origin">${esc(k.origin||'')}</div>
      </div>
    </div>
    <div class="sm-key-foot">
      ${path?`<code class="code-inline" title="${esc(path)}">${esc(path)}</code><button class="btn sm" data-copy="${esc(path)}">Copy path</button>`:''}
      ${k.playbook?`<span class="sm-ref">log: ${esc(k.playbook)}</span>`:''}
      ${k.pairsWith?`<span class="sm-ref">pairs: ${esc(k.pairsWith)}</span>`:''}
    </div>
  </div>`;
}
Views.skillmaster = function(){
  const stats = KEYCHAIN.stats || {};
  const total = stats.total || KEYCHAIN.keys.length || 0;
  const byRing = stats.byRing || {};
  const byTier = stats.byTier || {};
  const mac = LOCAL_MAC();
  const rings = ['All', ...Object.keys(KEYCHAIN.rings||{ darkhearts:1, playbook:1, catalog:1, 'cursor-plugins':1 })];
  const tiers = ['All', ...SM_TIER_ORDER];
  const ringChips = rings.map((r,i)=>`<button class="chip ${i===0?'active':''}" data-sm-ring="${esc(r)}">${esc(r)}${r!=='All'&&byRing[r]!=null?` · ${byRing[r]}`:''}</button>`).join('');
  const tierChips = tiers.map((t,i)=>`<button class="chip ${i===0?'active':''}" data-sm-tier="${esc(t)}">${esc(t)}${t!=='All'&&byTier[t]!=null?` · ${byTier[t]}`:''}</button>`).join('');
  const ringStats = Object.entries(byRing).map(([k,v])=>`<div class="stat"><div class="k">${esc(k)}</div><div class="v">${v}</div><div class="sub">keys</div></div>`).join('');
  const fresh = KEYCHAIN.generated ? `Keychain · ${esc(KEYCHAIN.generated)}` : 'Keychain seed';
  const refreshCmd = `cd ${mac.avidas||'/Users/ansom/Avidas'} && python3 scripts/refresh-keychain.py`;
  const buildCmd = `cd ${mac.avidas||'/Users/ansom/Avidas'} && npm run build`;
  return `
    <div class="sm-hero">
      <div>
        <div class="sm-kicker">Keymaster · skills first · this Mac</div>
        <h2>Skillmaster</h2>
        <p>Every skill on the chain with <b>clear steps</b> and <b>site links</b>. Mint when an agent does a job more than once. Charter: <span class="kbd">docs/SKILLMASTER.md</span>. Ship lane always targets <span class="kbd">${esc(mac.home||'/Users/ansom')}</span> for now.</p>
      </div>
      <div class="sm-hero-stats">
        <div class="stat"><div class="k">On chain</div><div class="v">${total}</div><div class="sub">${esc(KEYCHAIN.master||'skillmaster')}</div></div>
        <div class="stat"><div class="k">DarkHearts</div><div class="v">${byRing.darkhearts||0}</div><div class="sub">owned / minted</div></div>
        <div class="stat"><div class="k">Cursor</div><div class="v">${byRing['cursor-plugins']||0}</div><div class="sub">plugin skills</div></div>
      </div>
    </div>

    <div class="section-head"><h2>Local Mac lane</h2><span class="hint">${esc(mac.note||'this Mac only')}</span></div>
    <div class="card sm-mac-lane">
      <ol class="sm-mac-steps">
        <li><b>Refresh keychain</b> — rebuild catalog + Cursor rings; keep DarkHearts steps/links.</li>
        <li><b>Build / download</b> — on this Mac produce a new <span class="kbd">.dmg</span> (<span class="kbd">npm run build</span> or ship-notarized).</li>
        <li><b>Open the new DMG</b> — copy newest dmg to Desktop and <span class="kbd">open</span> it.</li>
      </ol>
      <div class="sm-mac-actions">
        <button class="btn primary" id="sm-refresh">Refresh keychain</button>
        <button class="btn" id="sm-open-dmg">Open latest DMG on Desktop</button>
        <button class="btn ghost" data-copy="${esc(refreshCmd)}">Copy refresh cmd</button>
        <button class="btn ghost" data-copy="${esc(buildCmd)}">Copy build cmd</button>
        <button class="btn ghost" data-goto="playbooks">Playbooks →</button>
      </div>
      <div class="sm-mac-paths">
        <span class="kbd">${esc(mac.avidas||'/Users/ansom/Avidas')}</span>
        <span class="kbd">${esc(mac.desktop||'/Users/ansom/Desktop')}</span>
        <a class="sm-link" href="https://github.com/Sparkey333/Avidas" data-open="https://github.com/Sparkey333/Avidas">Avidas on GitHub ↗</a>
        <a class="sm-link" href="https://github.com/Sparkey333/Avidas/pull/3" data-open="https://github.com/Sparkey333/Avidas/pull/3">Skillmaster PR ↗</a>
      </div>
      <div class="console sm-mac-console" id="sm-console"><span class="dim">Refresh / open output appears here (native Avidas on this Mac).</span></div>
    </div>

    <div class="section-head"><h2>Rings</h2><span class="hint">${fresh}</span></div>
    <div class="stats" style="grid-template-columns:repeat(${Math.max(2,Object.keys(byRing).length||2)},1fr)">${ringStats||'<div class="muted">No rings loaded.</div>'}</div>
    <div class="toolbar" style="margin-top:8px">
      <input class="search" id="sm-search" placeholder="Search keys by name, focus, origin, path, link…" />
      <button class="btn sm ghost" id="sm-sort-power">Sort by power</button>
      <button class="btn sm ghost" data-sm-ring-jump="darkhearts">DarkHearts only</button>
      <button class="btn sm ghost" data-goto="research">Armory research →</button>
    </div>
    <div class="chips" id="sm-rings" style="margin:12px 0 8px">${ringChips}</div>
    <div class="chips" id="sm-tiers" style="margin-bottom:16px">${tierChips}</div>
    <div class="section-head"><h2 id="sm-count"></h2><span class="hint">inspect checks persist locally</span></div>
    <div class="sm-list" id="sm-list"></div>
  `;
};
Views.after_skillmaster = function(){
  let sortPower = true;
  const con = document.getElementById('sm-console');
  const log = (msg, cls)=>{
    if(!con) return;
    const s=document.createElement('div'); if(cls)s.className=cls; s.textContent=msg; con.appendChild(s); con.scrollTop=con.scrollHeight;
  };
  const render = ()=>{
    const q = (document.getElementById('sm-search').value||'').toLowerCase();
    const ring = document.querySelector('#sm-rings .chip.active')?.dataset.smRing || 'All';
    const tier = document.querySelector('#sm-tiers .chip.active')?.dataset.smTier || 'All';
    let items = (KEYCHAIN.keys||[]).filter(k=>{
      const inRing = ring==='All' || k.ring===ring;
      const inTier = tier==='All' || k.tier===tier;
      const linkHay = (k.links||[]).map(l=>`${l.label||''} ${l.url||''}`).join(' ');
      const stepHay = (k.steps||[]).map(s=>`${s.t||''} ${s.c||''}`).join(' ');
      const hay = `${k.name} ${k.slug} ${k.focus} ${k.origin} ${k.path} ${k.macPath||''} ${k.family} ${k.id} ${linkHay} ${stepHay}`.toLowerCase();
      return inRing && inTier && (!q || hay.includes(q));
    });
    items = items.slice().sort((a,b)=>{
      if(sortPower) return (b.power||0)-(a.power||0) || String(a.name).localeCompare(String(b.name));
      return String(a.name||'').localeCompare(String(b.name||''));
    });
    document.getElementById('sm-count').textContent = `${items.length} key${items.length===1?'':'s'}`;
    document.getElementById('sm-list').innerHTML = items.map(smKeyCard).join('') || `<div class="empty"><div class="big">❖</div>No keys match. Refresh with <span class="kbd">python3 scripts/refresh-keychain.py</span>.</div>`;
    document.querySelectorAll('[data-sm-check]').forEach(btn=>{
      btn.onclick = ()=>{
        const id = btn.dataset.smCheck;
        const seen = Store.get('skillmasterSeen', {});
        seen[id] = !seen[id];
        Store.set('skillmasterSeen', seen);
        render();
      };
    });
    document.querySelectorAll('#sm-list [data-copy], .sm-mac-lane [data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy));
    document.querySelectorAll('#sm-list [data-open], .sm-mac-lane [data-open], #sm-list a.sm-link').forEach(b=>{
      b.onclick=(e)=>{ e.preventDefault(); openExternal(b.dataset.open || b.getAttribute('href')); };
    });
  };
  document.getElementById('sm-search').oninput = render;
  document.getElementById('sm-sort-power').onclick = ()=>{ sortPower=!sortPower; document.getElementById('sm-sort-power').textContent = sortPower?'Sort by power':'Sort A–Z'; render(); };
  document.querySelectorAll('#sm-rings .chip').forEach(c=>{
    c.onclick = ()=>{ document.querySelectorAll('#sm-rings .chip').forEach(x=>x.classList.remove('active')); c.classList.add('active'); render(); };
  });
  document.querySelectorAll('#sm-tiers .chip').forEach(c=>{
    c.onclick = ()=>{ document.querySelectorAll('#sm-tiers .chip').forEach(x=>x.classList.remove('active')); c.classList.add('active'); render(); };
  });
  document.querySelectorAll('[data-sm-ring-jump]').forEach(b=>{
    b.onclick = ()=>{
      const ring = b.dataset.smRingJump;
      document.querySelectorAll('#sm-rings .chip').forEach(c=>{
        c.classList.toggle('active', c.dataset.smRing===ring);
      });
      render();
    };
  });
  document.getElementById('sm-refresh').onclick = async ()=>{
    const b = document.getElementById('sm-refresh');
    if(!Avidas.isTauri){
      copy(`cd /Users/ansom/Avidas && python3 scripts/refresh-keychain.py`);
      toast('Copied refresh cmd — run on this Mac (or open native Avidas)');
      return;
    }
    b.disabled=true; log('\n◆ refresh_keychain…','ok');
    try{
      const r = await invoke('refresh_keychain');
      log(r.output||r.message||'(no output)', r.ok?'ok':'err');
      if(r.ok){ await loadKeychain(); toast('Keychain refreshed'); go('skillmaster'); return; }
      toast(r.message||'Refresh failed','err');
    }catch(e){ log('✗ '+(e.message||e),'err'); toast(String(e.message||e),'err'); }
    b.disabled=false;
  };
  document.getElementById('sm-open-dmg').onclick = async ()=>{
    const b = document.getElementById('sm-open-dmg');
    const mac = LOCAL_MAC();
    if(!Avidas.isTauri){
      copy(`DMG=$(ls -t ${mac.avidas}/src-tauri/target/release/bundle/dmg/*.dmg 2>/dev/null | head -1); cp -f \"$DMG\" ${mac.desktop}/ && open \"${mac.desktop}/$(basename \"$DMG\")\"`);
      toast('Copied open-DMG cmd — run on this Mac');
      return;
    }
    b.disabled=true; log('\n◆ open_latest_dmg → Desktop…','ok');
    try{
      const r = await invoke('open_latest_dmg',{ dir: mac.avidas||'/Users/ansom/Avidas' });
      log(r.output||r.message||'(no output)', r.ok?'ok':'err');
      toast(r.ok?'Opened DMG on Desktop':(r.message||'Open failed'), r.ok?undefined:'err');
    }catch(e){ log('✗ '+(e.message||e),'err'); toast(String(e.message||e),'err'); }
    b.disabled=false;
  };
  // hero/mac lane external links
  document.querySelectorAll('.sm-mac-lane [data-open]').forEach(b=>{
    b.onclick=(e)=>{ e.preventDefault(); openExternal(b.dataset.open || b.getAttribute('href')); };
  });
  bindGoto();
  render();
};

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
      <b>BYOK — bring your own key.</b> Keys live only on this Mac (local storage now, OS keychain next) and are <b>never</b> bundled into a shipped build or committed to git. Core features work without any key; image-gen & advisor features unlock as you add them.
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
        <div class="muted" style="margin-top:10px">Routes through Avidas' native layer using your stored key. ${Avidas.isTauri?'':'<b style="color:var(--ember)">Web preview — run the app to generate.</b>'}</div>
      </div>
      <div class="card">
        <h3>Canvas</h3>
        <div class="canvas" id="st-canvas">Your generated art appears here. Save it, then run <span class="kbd">npm run icon</span> to wire an app icon.</div>
      </div>
    </div>
  `;
};
Views.after_studio = function(){
  const go = document.getElementById('st-go');
  go.onclick = async ()=>{
    const provider = document.getElementById('st-provider').value;
    const prompt = document.getElementById('st-prompt').value.trim();
    const size = document.getElementById('st-size').value;
    const canvas = document.getElementById('st-canvas');
    if(!provider){ toast('Add an image provider key in the Vault first','err'); return; }
    if(!prompt){ toast('Write a prompt','err'); return; }
    if(!Avidas.isTauri){ toast('Open Avidas as the app to generate (browser CORS blocks provider APIs).','err'); return; }
    canvas.innerHTML='<span class="loading"></span> conjuring…';
    go.disabled=true;
    try{
      const key = Keys.get(provider);
      const r = await invoke('gen_image',{ provider, prompt, apiKey:key, size });
      if(r && r.b64){
        canvas.innerHTML = `<img src="data:image/png;base64,${r.b64}" alt="generated"/>`;
        toast('Art generated');
      } else { throw new Error(r?.message||'No image returned'); }
    }catch(e){ canvas.textContent='⚠ '+(e.message||e); toast('Generation failed','err'); }
    go.disabled=false;
  };
};

/* ---------------- PIPELINE ---------------- */
Views.pipeline = function(){
  const target = Store.get('pipelineTarget', '');
  const steps = [
    { n:'01', t:'Setup', d:'git init, .gitignore, deps, private GitHub repo (repo-setup standard).', cmd:'setup' },
    { n:'02', t:'Test',  d:'Run typecheck / unit / Playwright. Keep it green before shipping.', cmd:'test' },
    { n:'03', t:'Notarize', d:'Build, Developer-ID sign, notarytool submit + staple (ship-notarized).', cmd:'notarize' },
    { n:'04', t:'Ship',  d:'Package the signed .dmg, copy to ~/Desktop, open it. The finish line.', cmd:'ship' },
  ].map(s=>`<div class="pipe-step">
      <div class="ps-n">${s.n}</div><div class="ps-t">${s.t}</div><div class="ps-d">${s.d}</div>
      <div class="ps-run"><button class="btn sm primary" data-pipe="${s.cmd}">Run ${s.t}</button></div>
    </div>`).join('');
  return `
    <div class="field" style="max-width:560px">
      <label>Target app folder</label>
      <input id="pipe-target" placeholder="/Users/ansom/Avidas" value="${esc(target||'/Users/ansom/Avidas')}" />
    </div>
    <div class="pipe-steps" style="margin-top:14px">${steps}</div>
    <div class="section-head"><h2>Console</h2><button class="btn sm ghost" id="pipe-clear">Clear</button></div>
    <div class="console" id="pipe-console"><span class="dim">Pick a target folder and run a stage. Output streams here.</span></div>
    ${Avidas.isTauri?'':'<div class="note" style="margin-top:14px"><b>Web preview.</b> The pipeline shells out to git / cargo / notarytool — run Avidas as the app to execute it.</div>'}

    <div class="section-head" style="margin-top:22px"><h2>Hand off</h2><span class="hint">Avidas inspects & delivers · Drydock ships & sells</span></div>
    <div class="note">
      The <b>Notarize</b> and <b>Ship</b> stages here only <i>inspect</i> and <i>copy</i> the dmg — they never store Apple credentials or run <code class="code-inline">notarytool</code>. For the real Developer-ID notarize, landing page, storefront &amp; revenue, hand off to <b>Drydock</b>, the fleet ship-and-sell command center.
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
    if(!Avidas.isTauri){ toast('Run Avidas as the app to execute the pipeline','err'); return; }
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
// Verified, reusable process logs. Full write-ups live in docs/CASE-STUDY-*.md;
// these render the essence in-app with copy buttons + the Drydock connector.
const DOCS_DIR = '/Users/ansom/Avidas/docs';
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
    connector:{ name:'Drydock', label:'Open Drydock — run the real notarize + launch →', fallback:'/Users/ansom/Drydock/src-tauri/target/release/bundle/macos/Drydock.app' },
    steps:[
      { t:'Preflight (read-only) — checks cert + profile + tools', c:'~/.claude/skills/ship-notarized/scripts/doctor.sh' },
      { t:'Ship it — one command per app', c:'~/.claude/skills/ship-notarized/scripts/ship.sh /Users/ansom/<App>' },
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
      <b>Playbooks</b> are the verified, reusable processes we’ve run and logged — copy the commands to run them by hand, or open the full case-study log. The heavy lifting (real notarize, launch, sell) hands off to <b>Drydock</b>; Avidas keeps the developer-side console.
    </div>
    <div class="pb-grid">${cards}</div>
  `;
};
Views.after_playbooks = function(){
  document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy));
  document.querySelectorAll('[data-openlog]').forEach(b=>b.onclick=()=>osOpen({ path:`${DOCS_DIR}/${b.dataset.openlog}` }));
  bindDrydock();
};

// shared: the direct connector to the Drydock ship-and-sell app
function bindDrydock(){
  const conn = PLAYBOOKS.find(p=>p.connector)?.connector || { name:'Drydock', fallback:'/Users/ansom/Drydock/src-tauri/target/release/bundle/macos/Drydock.app' };
  document.querySelectorAll('[data-drydock]').forEach(b=>b.onclick=()=>osOpen({ app:conn.name, path:conn.fallback }));
}

/* ---------------- RESEARCH ---------------- */
Views.research = function(){
  const fresh = CATALOG.generated ? `Last verified: ${esc(CATALOG.generated)}` : 'Not yet run — showing seed picks';
  const cats = Array.from(new Set(CATALOG.items.map(i=>i.category||'Other')));
  const catChips = cats.map(c=>`<span class="tag">${esc(c)} · ${CATALOG.items.filter(i=>(i.category||'Other')===c).length}</span>`).join(' ');
  return `
    <div class="research-hero">
      <h2>⌕ The Research Engine</h2>
      <p>Avidas hunts the newest, highest-rated Claude Code power-ups and creative tools — fans out parallel searches, adversarially fact-checks every find, and writes a verified catalog the Armory loads. Keep it running to always have <b>new options to test</b>.</p>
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
  document.getElementById('rs-copy').onclick=()=>copy(RESEARCH_PROMPT);
  document.getElementById('rs-run').onclick=async()=>{
    const b=document.getElementById('rs-run');
    if(!Avidas.isTauri){ toast('Run Avidas as the app to refresh via the Claude CLI','err'); return; }
    b.innerHTML='<span class="loading"></span> researching…'; b.disabled=true;
    try{
      const r = await invoke('claude_research',{ prompt:RESEARCH_PROMPT });
      if(r && r.ok){ await loadCatalog(); toast('Catalog refreshed'); go('research'); }
      else { toast(r?.message||'Research failed — is the `claude` CLI installed?','err'); }
    }catch(e){ toast(String(e.message||e),'err'); }
    b.textContent='Refresh catalog via Claude'; b.disabled=false;
  };
};
const RESEARCH_PROMPT = 'Research the best, highest-rated Claude Code skills, plugins, MCP servers, hooks, subagents, statuslines, shipping automation, and BYOK creative providers as of today. For each: name, kind, what it does, why it is great, popularity signal, install/access command or URL, source URL. Verify each exists and is current. Write the result as JSON {generated, items:[{name,kind,category,what,why_great,install_or_access,source_url,badge,confidence}]} to src/data/catalog.json.';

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
  // resolve color values for the labels (forces var() substitution via a real property)
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;left:-9999px;top:-9999px;visibility:hidden';
  document.body.appendChild(probe);
  const resolve = (name)=>{ try{ probe.style.color=''; probe.style.color='var('+name+')'; const c=getComputedStyle(probe).color; return c||''; }catch(e){ return ''; } };
  document.querySelectorAll('[data-resolve]').forEach(el=>{ const v=resolve(el.dataset.resolve); if(v) el.textContent=v; });
  probe.remove();

  // theme switch
  document.querySelectorAll('[data-theme-set]').forEach(b=>b.onclick=()=>{
    applyTheme(b.dataset.themeSet);
    toast('Theme: '+(THEMES.find(t=>t.id===b.dataset.themeSet)?.name||b.dataset.themeSet));
    go('tokens');
  });

  // copy-on-click for every token swatch/row/box
  document.querySelectorAll('[data-copy]').forEach(el=>el.onclick=()=>copy(el.dataset.copy));

  // export
  const active = currentTheme();
  document.getElementById('tok-copy-active').onclick=()=>{
    // export the theme-specific COLOR tokens resolved; type/space/radius are
    // theme-independent so we point to the canonical source instead of guessing.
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
        <div class="muted">The in-app command center for Claude Code power-ups, creative keys, Skillmaster keychain, and the ship pipeline. DarkHearts · Forge pillar · <span class="kbd">com.darkhearts.avidas</span> · v0.1.0.</div>
      </div>
      <div class="card">
        <h3>Anonymous usage</h3>
        <div class="muted">Off by default. If enabled, sends only anonymous event counts (never keys, prompts, or file contents) to help improve Avidas.</div>
        <label style="display:flex;align-items:center;gap:9px;margin-top:12px;font-size:13px;cursor:pointer">
          <input type="checkbox" id="usage-toggle" ${usage?'checked':''}/> Enable anonymous usage
        </label>
      </div>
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
  const repo = 'darkhearts/avidas';
  const diag = `\n\n---\nAvidas v0.1.0 · ${navigator.platform||'mac'} · ${navigator.language||''}`;
  const issue = `https://github.com/${repo}/issues/new?title=${encodeURIComponent('[feedback] ')}&body=${encodeURIComponent('What happened / what would make Avidas better:\n\n'+diag)}`;
  const mail = `mailto:brandonlbarkey@gmail.com?subject=${encodeURIComponent('Avidas feedback')}&body=${encodeURIComponent('Thoughts:'+diag)}`;
  return `<div class="card">
    <h3>Send feedback</h3>
    <div class="muted">Found a bug or have an idea? Opens a prefilled GitHub issue (with a tiny diagnostics block — never your keys or files), with an email fallback.</div>
    <div style="display:flex;gap:9px;margin-top:13px;flex-wrap:wrap">
      <button class="btn primary" data-open="${esc(issue)}">Open GitHub issue ↗</button>
      <button class="btn ghost" data-open="${esc(mail)}">Email instead</button>
      <button class="btn ghost" data-copy="${esc('Avidas v0.1.0 — feedback: ')}">Copy template</button>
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
