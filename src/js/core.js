/* ============================================================
   Avidas core — Tauri bridge, storage, router, toasts
   ============================================================ */
const Avidas = {
  view: 'dashboard',
  tauri: null,
  isTauri: false,
};

/* ---- Tauri detection + invoke bridge ---- */
(function detectTauri(){
  const t = window.__TAURI__;
  if (t) { Avidas.tauri = t; Avidas.isTauri = true; }
})();

async function invoke(cmd, args){
  if (!Avidas.isTauri || !Avidas.tauri?.core?.invoke) {
    throw new Error('NOT_TAURI');
  }
  return Avidas.tauri.core.invoke(cmd, args || {});
}

/* ---- external links (target=_blank is dead in a webview) ---- */
async function openExternal(url){
  try{
    const t = window.__TAURI__;
    if (t){
      if (t.opener?.openUrl){ await t.opener.openUrl(url); return; }
      if (t.core?.invoke){ await t.core.invoke('plugin:opener|open_url', { url }); return; }
    }
  }catch(e){ /* fall through */ }
  window.open(url, '_blank');
}
document.addEventListener('click', (e)=>{
  const a = e.target.closest?.('a[href]');
  if (a && /^(https?:|mailto:)/i.test(a.getAttribute('href') || '')){
    e.preventDefault();
    openExternal(a.getAttribute('href'));
  }
});

/* ---- connector: open a sibling mac app and/or a local file/folder (native only) ---- */
async function osOpen(opts){
  if(!Avidas.isTauri){ toast('Open Avidas as the app to launch that','err'); return false; }
  try{
    const r = await invoke('os_open', opts||{});
    if(r && r.ok){ toast('Opening…'); return true; }
    toast(r?.message||'Open failed','err'); return false;
  }catch(e){ toast(String(e.message||e),'err'); return false; }
}

/* ---- local storage helpers ---- */
const Store = {
  get(key, fallback){
    try{ const v = localStorage.getItem('avidas.'+key); return v===null ? fallback : JSON.parse(v); }
    catch(e){ return fallback; }
  },
  set(key, val){ try{ localStorage.setItem('avidas.'+key, JSON.stringify(val)); }catch(e){} },
};

/* ---- toast ---- */
function toast(msg, kind){
  const wrap = document.getElementById('toast-wrap');
  const el = document.createElement('div');
  el.className = 'toast' + (kind==='err' ? ' err' : '');
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateX(20px)'; setTimeout(()=>el.remove(),200); }, 3200);
}

function copy(text){
  navigator.clipboard?.writeText(text).then(
    ()=>toast('Copied to clipboard'),
    ()=>toast('Copy failed', 'err')
  );
}

/* ---- tiny html escape ---- */
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* ---- themes (token overrides live in tokens.css) ---- */
const THEMES = [
  { id:'forge',    name:'Forge',    swatch:['#2fe6a0','#ff7a3c'], desc:'emerald → ember · green-black' },
  { id:'obsidian', name:'Obsidian', swatch:['#3f63d6','#7a4fd0'], desc:'sapphire → amethyst · blue-black' },
  { id:'crimson',  name:'Crimson',  swatch:['#ff3b62','#ff8a3c'], desc:'ruby → ember · warm near-black' },
  { id:'daybreak', name:'Daybreak', swatch:['#0c724f','#b8470f'], desc:'deep ink on bone · light' },
];
function currentTheme(){ const id = Store.get('theme','forge'); return THEMES.some(t=>t.id===id) ? id : 'forge'; }
function applyTheme(id){
  if(!THEMES.some(t=>t.id===id)) id = 'forge';
  document.documentElement.setAttribute('data-theme', id);
  Store.set('theme', id);
}
function initTheme(){ document.documentElement.setAttribute('data-theme', currentTheme()); }

/* ---- router ---- */
function go(view){
  Avidas.view = view;
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active', b.dataset.view===view));
  const titles = {
    dashboard:'Home',
    armory:'Armory',
    vault:'Key Vault',
    studio:'Studio',
    pipeline:'Handoff',
    playbooks:'Playbooks',
    research:'Research',
    tokens:'Design',
    settings:'Settings',
  };
  document.getElementById('view-title').textContent = titles[view] || view;
  document.getElementById('topbar-actions').innerHTML = '';
  const fn = Views[view];
  const host = document.getElementById('view');
  host.scrollTop = 0;
  host.innerHTML = fn ? fn() : '<div class="empty">Not found</div>';
  if (Views['after_'+view]) Views['after_'+view]();
}
