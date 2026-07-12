/* ============================================================
   Avidas seed data
   - providers: BYOK creative + research keys (Brandon's picks + my recs)
   - actions:   Dashboard action board
   - catalog:   loaded from data/catalog.json (filled by the research engine);
                this seed shows until the real catalog lands.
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

  actions: [
    { id:'a_research', title:'Run the deep-research engine', desc:'Scan for the newest, highest-rated Claude Code power-ups and creative tools to test.', tags:['research','★ start here'], view:'research' },
    { id:'a_gemini',   title:'Add your Gemini key',          desc:'Drop your Imagen 4 / Nano Banana key into the Vault so Studio can generate art & icons.', tags:['vault','setup'], view:'vault' },
    { id:'a_icon',     title:'Generate the Avidas app icon', desc:'Use Studio to mint a 1024×1024 icon, then wire it with `npm run icon`.', tags:['studio','design'], view:'studio' },
    { id:'a_armory',   title:'Install your starter pack',    desc:'Browse the Armory and one-click copy install commands for the must-have skills, plugins & MCP servers.', tags:['armory'], view:'armory' },
    { id:'a_skillmaster', title:'Open the Skillmaster keychain', desc:'Ranked skills keychain — DarkHearts minted keys, catalog links, Cursor plugin skills, power tiers.', tags:['skillmaster','★ keys'], view:'skillmaster' },
    { id:'a_ship',     title:'Walk an app through the Pipeline', desc:'Setup → test → notarize → ship. Drive any DarkHearts app to a signed dmg without leaving Avidas.', tags:['pipeline','ship'], view:'pipeline' },
    { id:'a_backup',   title:'Back up Avidas to a private repo', desc:'git init + private GitHub repo so this command center is safe (repo-setup standard).', tags:['safety'], view:'pipeline' },
  ],

  // Replaced at runtime by data/catalog.json when the research engine finishes.
  catalogSeed: {
    generated: null,
    note: 'Seed catalog — run the Research engine to replace this with verified, current picks.',
    items: [
      { name:'anthropics/skills', kind:'skill', category:'Skills', what:'Anthropic\'s official Agent Skills collection (pptx, xlsx, pdf, docx, mcp-builder, skill-creator…).', why_great:'First-party, battle-tested, the canonical reference for writing your own.', install_or_access:'/plugin marketplace add anthropics/skills', source_url:'https://github.com/anthropics/skills', badge:'Official', confidence:'high' },
      { name:'Playwright MCP', kind:'mcp', category:'Dev & Test', what:'Drives a real browser so Claude can click, fill, and screenshot to verify the app.', why_great:'The gold standard for closing the "did it actually work" loop on UI changes.', install_or_access:'claude mcp add playwright npx @playwright/mcp@latest', source_url:'https://github.com/microsoft/playwright-mcp', badge:'Popular', confidence:'high' },
      { name:'Context7 MCP', kind:'mcp', category:'Dev & Test', what:'Pulls up-to-date, version-correct docs for any library into context on demand.', why_great:'Kills hallucinated APIs — Claude writes against the real current docs.', install_or_access:'claude mcp add context7 -- npx -y @upstash/context7-mcp', source_url:'https://github.com/upstash/context7', badge:'Popular', confidence:'high' },
    ],
  },
};

let CATALOG = AvidasData.catalogSeed;
let KEYCHAIN = {
  generated: null,
  master: 'skillmaster',
  keys: [],
  stats: { total: 0, byRing: {}, byTier: {} },
  rings: {},
  note: 'Keychain not loaded yet.',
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

async function loadKeychain(){
  try{
    const res = await fetch('data/keychain.json', { cache:'no-store' });
    if (res.ok){
      const json = await res.json();
      if (json && Array.isArray(json.keys)) { KEYCHAIN = json; return KEYCHAIN; }
    }
  }catch(e){ /* keep empty */ }
  return KEYCHAIN;
}

/* ---- key store (local only — never bundled, gitignored) ---- */
const Keys = {
  all(){ return Store.get('keys', {}); },
  get(id){ return (Store.get('keys', {})[id]) || ''; },
  set(id, val){ const k = Store.get('keys', {}); if(val){ k[id]=val; } else { delete k[id]; } Store.set('keys', k); },
  count(){ return Object.values(Store.get('keys', {})).filter(Boolean).length; },
};
