/* ============================================================
   Avidas seed data — v0.2 mission-aligned
   Pillars: Armory · Key Vault · Research
   Amplifiers: Studio · Handoff · Playbooks · Design
   ============================================================ */
const AvidasData = {
  providers: [
    { id:'gemini',     name:'Google Gemini',      glyph:'G',  color:'#4f8cff', use:'Imagen 4 + Nano Banana — top-tier image gen & edit', keyEnv:'GEMINI_API_KEY',     getKey:'https://aistudio.google.com/app/apikey', test:true,  tag:'image' },
    { id:'openai',     name:'OpenAI',             glyph:'O',  color:'#10a37f', use:'GPT-Image / DALL·E + GPT for copy & ideation',       keyEnv:'OPENAI_API_KEY',     getKey:'https://platform.openai.com/api-keys',    test:true,  tag:'image' },
    { id:'fal',        name:'fal.ai',             glyph:'f',  color:'#ff5b9e', use:'Flux & open image/video models, blazing fast',        keyEnv:'FAL_KEY',            getKey:'https://fal.ai/dashboard/keys',           test:false, tag:'image' },
    { id:'replicate',  name:'Replicate',          glyph:'R',  color:'#ffd166', use:'One key → hundreds of open image/video/audio models', keyEnv:'REPLICATE_API_TOKEN',getKey:'https://replicate.com/account/api-tokens',test:false, tag:'image' },
    { id:'bfl',        name:'Black Forest (Flux)',glyph:'⬡',  color:'#c08bff', use:'Flux 1.1 Pro / Ultra — direct, highest-fidelity Flux',keyEnv:'BFL_API_KEY',        getKey:'https://docs.bfl.ml/',                    test:false, tag:'image' },
    { id:'ideogram',   name:'Ideogram',           glyph:'I',  color:'#ff8a5b', use:'Best text-in-image, logos & typographic design',      keyEnv:'IDEOGRAM_API_KEY',   getKey:'https://ideogram.ai/manage-api',          test:false, tag:'image' },
    { id:'recraft',    name:'Recraft',            glyph:'R',  color:'#9b8bff', use:'Shippable assets — true scalable SVG vectors, logos, icons', keyEnv:'RECRAFT_API_TOKEN', getKey:'https://www.recraft.ai/profile/api',   test:false, tag:'image' },
    { id:'stability',  name:'Stability AI',       glyph:'S',  color:'#9d6bff', use:'Open-weights / self-hostable image gen + flagship quality', keyEnv:'STABILITY_API_KEY', getKey:'https://platform.stability.ai/account/keys', test:false, tag:'image' },
    { id:'elevenlabs', name:'ElevenLabs',         glyph:'⏵',  color:'#2fe6a0', use:'Voice / narration / SFX for trailers & demos',        keyEnv:'ELEVENLABS_API_KEY', getKey:'https://elevenlabs.io/app/settings/api-keys', test:false, tag:'audio' },
    { id:'exa',        name:'Exa',                glyph:'E',  color:'#7c9cff', use:'Neural web search — powers the research engine',      keyEnv:'EXA_API_KEY',        getKey:'https://dashboard.exa.ai/api-keys',       test:false, tag:'research' },
    { id:'firecrawl',  name:'Firecrawl',          glyph:'🔥', color:'#ff7a3c', use:'Clean web → markdown scraping for deep research',     keyEnv:'FIRECRAWL_API_KEY',  getKey:'https://www.firecrawl.dev/app/api-keys',  test:false, tag:'research' },
    { id:'perplexity', name:'Perplexity',         glyph:'∞',  color:'#22b8cd', use:'Search-grounded, citation-backed answers + deep research', keyEnv:'PERPLEXITY_API_KEY', getKey:'https://www.perplexity.ai/settings/api',  test:false, tag:'research' },
    { id:'anthropic',  name:'Anthropic',          glyph:'✳',  color:'#d9a679', use:'Claude — the brain behind Avidas advisor features',   keyEnv:'ANTHROPIC_API_KEY',  getKey:'https://console.anthropic.com/settings/keys', test:false, tag:'llm' },
  ],

  // Dashboard action board — pillars first, amplifiers second
  actions: [
    { id:'a_armory',   title:'Install a starter pack from the Armory', desc:'Browse the verified catalog and mark (or run) installs for the must-have skills, plugins & MCP servers.', tags:['armory','★ start here'], view:'armory' },
    { id:'a_research', title:'Refresh the Research catalog',           desc:'Re-scan for the newest, highest-rated Claude Code power-ups and write a verified catalog.json.', tags:['research'], view:'research' },
    { id:'a_gemini',   title:'Add your Gemini key',                    desc:'Drop an Imagen / Nano Banana key into the Vault so Studio can generate art & icons.', tags:['vault'], view:'vault' },
    { id:'a_icon',     title:'Generate the Avidas app icon',           desc:'Use Studio to mint a 1024×1024 icon, then wire it with `npm run icon`.', tags:['studio'], view:'studio' },
    { id:'a_handoff',  title:'Inspect an app, then open Drydock',      desc:'Handoff inspects setup/test/build. Drydock runs Developer-ID notarize and sell.', tags:['handoff','drydock'], view:'pipeline' },
  ],

  // Replaced at runtime by data/catalog.json when the research engine finishes.
  catalogSeed: {
    generated: null,
    note: 'Seed catalog — run Research to replace this with verified, current picks.',
    items: [
      { name:'anthropics/skills', kind:'skill', category:'Skills', what:'Anthropic\'s official Agent Skills collection (pptx, xlsx, pdf, docx, mcp-builder, skill-creator…).', why_great:'First-party, battle-tested, the canonical reference for writing your own.', install_or_access:'/plugin marketplace add anthropics/skills', source_url:'https://github.com/anthropics/skills', badge:'Official', confidence:'high' },
      { name:'Playwright MCP', kind:'mcp', category:'Dev & Test', what:'Drives a real browser so Claude can click, fill, and screenshot to verify the app.', why_great:'The gold standard for closing the "did it actually work" loop on UI changes.', install_or_access:'claude mcp add playwright npx @playwright/mcp@latest', source_url:'https://github.com/microsoft/playwright-mcp', badge:'Popular', confidence:'high' },
      { name:'Context7 MCP', kind:'mcp', category:'Dev & Test', what:'Pulls up-to-date, version-correct docs for any library into context on demand.', why_great:'Kills hallucinated APIs — Claude writes against the real current docs.', install_or_access:'claude mcp add context7 -- npx -y @upstash/context7-mcp', source_url:'https://github.com/upstash/context7', badge:'Popular', confidence:'high' },
    ],
  },
};

let CATALOG = AvidasData.catalogSeed;

/** Resolved at boot when running native (docs dir, project root). */
const Paths = {
  docs: null,
  project: null,
  home: null,
};

async function loadCatalog(){
  try{
    const res = await fetch('data/catalog.json', { cache:'no-store' });
    if (res.ok){
      const json = await res.json();
      if (json && Array.isArray(json.items) && json.items.length) { CATALOG = json; return CATALOG; }
    }
  }catch(e){ /* use seed */ }
  return CATALOG;
}

async function resolvePaths(){
  if (!Avidas.isTauri) return Paths;
  try{
    const r = await invoke('resolve_paths');
    if (r && r.ok){
      Paths.docs = r.docs || null;
      Paths.project = r.project || null;
      Paths.home = r.home || null;
      if (r.project && !Store.get('researchRoot', '')) Store.set('researchRoot', r.project);
    }
  }catch(e){ /* keep nulls */ }
  return Paths;
}

/* ---- installed power-ups (local tracking) ---- */
const Installed = {
  all(){ return Store.get('installed', {}); },
  has(name){ return !!Store.get('installed', {})[name]; },
  set(name, on){
    const m = Store.get('installed', {});
    if (on) m[name] = { at: Date.now() }; else delete m[name];
    Store.set('installed', m);
  },
  count(){ return Object.keys(Store.get('installed', {})).length; },
};

/* ---- key store (local only — never bundled, gitignored) ---- */
const Keys = {
  all(){ return Store.get('keys', {}); },
  get(id){ return (Store.get('keys', {})[id]) || ''; },
  set(id, val){
    const k = Store.get('keys', {});
    if (val){ k[id]=val; } else { delete k[id]; }
    Store.set('keys', k);
    // Best-effort mirror to keys.local.json via native layer (gitignored).
    if (Avidas.isTauri){
      invoke('vault_sync', { keys: k }).catch(()=>{});
    }
  },
  count(){ return Object.values(Store.get('keys', {})).filter(Boolean).length; },
};
