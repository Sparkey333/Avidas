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
      <div class="stat"><div class="k">Keys set</div><div class="v">${Keys.count()}</div><div class="sub">of ${AvidasData.providers.length} providers</div></div>
      <div class="stat"><div class="k">Pipeline</div><div class="v">4</div><div class="sub">setup · test · notarize · ship</div></div>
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

/* ---------------- MORNING BUDDY ---------------- */
function buddyAnswers(){ return Store.get('buddyAnswers', {}); }
function buddyAnsweredCount(){
  return Object.values(buddyAnswers()).filter(value=>String(value || '').trim()).length;
}
function buddyQuestionCard(question){
  const value = buddyAnswers()[question.id] || '';
  return `<label class="buddy-question ${value?'answered':''}">
    <span class="bq-number">${String(question.id).padStart(3, '0')}</span>
    <span class="bq-body">
      <span class="bq-prompt">${esc(question.prompt)}</span>
      <textarea data-buddy-answer="${question.id}" rows="2" placeholder="Type your answer — saved only on this device">${esc(value)}</textarea>
    </span>
  </label>`;
}
function buddyToday(){
  const brief = BuddyData.today;
  const savedAnswers = buddyAnswers();
  const usingDemoFixture = Object.values(savedAnswers).every(value=>!String(value || '').trim());
  const composed = BuddyData.composeBrief(usingDemoFixture ? BuddyData.demoFixture.answers : savedAnswers);
  const priorities = brief.priorities.map((item, index)=>`
    <article class="buddy-priority">
      <span class="bp-index">${esc(item.icon)}</span>
      <div class="bp-body">
        <div class="bp-title">${esc(item.title)}</div>
        <p>${esc(item.detail)}</p>
        <div class="bp-foot">
          <span>↳ ${esc(item.source)}</span>
          <button class="btn sm ghost" data-buddy-action="${index===0?'mail':index===1?'research':'architecture'}">${esc(item.action)} →</button>
        </div>
      </div>
    </article>`).join('');
  const composedItems = composed.items.map((item, index)=>`
    <article class="buddy-proof-item ${item.status}">
      <span>${String(index + 1).padStart(2, '0')}</span>
      <div>
        <b>${esc(item.title)}</b>
        <p>${esc(item.detail)}</p>
        <small>↳ ${esc(item.source)}</small>
      </div>
    </article>`).join('');
  const summary = (title, items, tone)=>`
    <div class="card buddy-summary ${tone}">
      <div class="buddy-eyebrow">${title}</div>
      <ul>${items.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>
    </div>`;
  return `
    <section class="buddy-brief-head">
      <div>
        <div class="buddy-kicker">Your private morning brief</div>
        <h2>${esc(brief.greeting)}</h2>
        <p>${esc(brief.date)} · ${esc(brief.runtime)}</p>
      </div>
      <div class="buddy-weather" aria-label="Demo morning status">
        <span class="buddy-sun">☀</span>
        <span><b>Start small</b><small>12 prompts · one useful ritual</small></span>
      </div>
    </section>
    <div class="buddy-section-title"><span>Top of mind</span><small>Three decisions, not an infinite feed</small></div>
    <div class="buddy-priority-list">${priorities}</div>
    <div class="buddy-section-title"><span>Deterministic proof</span><small>${usingDemoFixture?'developer-authored fixture · no user data':'your explicit local answers'} · no model</small></div>
    <div class="buddy-proof">
      <div class="buddy-proof-list">${composedItems}</div>
      <div class="buddy-ledger">
        <div class="buddy-eyebrow">Inspectable run ledger</div>
        <pre>${esc(BuddyData.renderRunLedger(composed))}</pre>
        <button class="btn sm ghost" data-buddy-action="discover">${usingDemoFixture?'Replace fixture with my answers':'Review source answers'} →</button>
      </div>
    </div>
    <div class="buddy-section-title"><span>Continuity</span><small>Daily archive preview</small></div>
    <div class="grid cols-2 buddy-summary-grid">
      ${summary('Yesterday · baseline', brief.yesterday, 'quiet')}
      ${summary('Today · build log', brief.todaySummary, 'bright')}
    </div>
    <div class="buddy-trust-strip">
      <span class="trust-orb">◎</span>
      <div><b>Trust is a feature, not fine print.</b><small>Demo answers remain in local browser storage. Nothing is inferred, emailed, or sent without confirmation.</small></div>
      <button class="btn sm" data-buddy-action="architecture">See the privacy model</button>
    </div>`;
}
function buddyDiscover(){
  const activeModule = Store.get('buddyModule', 'quick');
  const answered = buddyAnsweredCount();
  const moduleButtons = [
    `<button class="chip ${activeModule==='quick'?'active':''}" data-buddy-module="quick">Quick start · 12</button>`,
    ...BuddyData.modules.map(module=>`<button class="chip ${activeModule===module.id?'active':''}" data-buddy-module="${module.id}">${esc(module.title)}${module.sensitive?' · optional':''}</button>`)
  ].join('');
  const questions = activeModule === 'quick'
    ? BuddyData.quickStart.map(id=>BuddyData.questions.find(question=>question.id===id))
    : BuddyData.questions.filter(question=>question.module===activeModule);
  const module = BuddyData.modules.find(item=>item.id===activeModule);
  const intro = activeModule === 'quick'
    ? {
        title: 'Get the first useful brief in five minutes',
        benefit: 'These 12 answers define the job, priorities, boundaries, format, and approval rules. The other 88 remain available as optional depth.'
      }
    : module;
  return `
    <div class="buddy-discover-head">
      <div>
        <div class="buddy-kicker">Discovery, not interrogation</div>
        <h2>${esc(intro.title)}</h2>
        <p>${esc(intro.benefit)}</p>
      </div>
      <div class="buddy-progress" aria-label="${answered} of 100 answered">
        <div class="bp-count"><b>${answered}</b><span>/ 100 answered</span></div>
        <div class="bp-track"><i style="width:${answered}%"></i></div>
        <button class="btn sm ghost" id="buddy-export">Copy answers</button>
      </div>
    </div>
    <div class="chips buddy-module-chips">${moduleButtons}</div>
    ${module?.sensitive?'<div class="note buddy-sensitive"><b>Optional and sensitive.</b> Skip any prompt. These answers should never be inferred or connected without a separate, explicit permission.</div>':''}
    <div class="buddy-question-list">${questions.map(buddyQuestionCard).join('')}</div>
    <div class="buddy-discover-foot">
      <span>Every answer is optional. A blank answer is not permission to infer one.</span>
      <button class="btn primary" data-buddy-action="today">Preview today’s brief →</button>
    </div>`;
}
function buddyMail(){
  return `
    <div class="buddy-discover-head">
      <div>
        <div class="buddy-kicker">Gmail handoff · review before import</div>
        <h2>Prepare the message. Keep sending under your control.</h2>
        <p>Avidas can open a prefilled Gmail compose window, but it cannot send mail or read your inbox. Paste only the new text from your reply to preview numbered answers before saving them locally.</p>
      </div>
      <span class="buddy-mail-mark" aria-hidden="true">↗</span>
    </div>
    <div class="grid cols-2 buddy-mail-grid">
      <article class="card buddy-mail-card">
        <div class="buddy-eyebrow">First message</div>
        <h3>Complete direction bank · 100 questions</h3>
        <p>The full reference email, with the 12 practical starting questions marked ★.</p>
        <div class="buddy-mail-actions">
          <button class="btn primary" data-buddy-mail="first">Open Gmail draft</button>
          <button class="btn sm ghost" data-buddy-copy-mail="first">Copy full email</button>
        </div>
      </article>
      <article class="card buddy-mail-card">
        <div class="buddy-eyebrow">Today’s message</div>
        <h3>${esc(BuddyData.today.date)} continuity brief</h3>
        <p>An honest yesterday/today summary, three decisions, and the safe reply format.</p>
        <div class="buddy-mail-actions">
          <button class="btn primary" data-buddy-mail="daily">Open Gmail draft</button>
          <button class="btn sm ghost" data-buddy-copy-mail="daily">Copy daily email</button>
        </div>
      </article>
    </div>
    <div class="buddy-mail-workbench">
      <div class="buddy-reply-panel">
        <div class="buddy-section-title"><span>Reply review</span><small>Nothing saves until you confirm</small></div>
        <label class="buddy-reply-label" for="buddy-reply">
          Paste only your new reply text
          <textarea id="buddy-reply" rows="9" placeholder="1: I want a calm plan for the day.&#10;4: Shipping my first iPhone prototype…"></textarea>
        </label>
        <div class="buddy-mail-actions">
          <button class="btn primary" id="buddy-preview-reply">Preview numbered answers</button>
          <button class="btn sm ghost" id="buddy-clear-reply">Clear</button>
        </div>
        <div id="buddy-reply-preview" class="buddy-reply-preview" aria-live="polite">
          Numbered lines such as “1: …” become proposed answers. Quoted Gmail lines beginning with “&gt;” are ignored.
        </div>
      </div>
      <figure class="buddy-art-study">
        <img src="assets/buddy-evaluation-lattice.png" alt="3D concept of a glass buddy orb surrounded by a twelve-node evaluation lattice" />
        <figcaption><b>Evaluation lattice · study 03</b><span>12 answers · versioned fixtures · measurable direction</span></figcaption>
      </figure>
    </div>
    <div class="note buddy-mail-note">
      <b>Current boundary:</b> this is a compose-and-paste prototype, not Gmail automation. A production inbox connector needs OAuth, thread-safe parsing, prompt-injection isolation, a review queue, and explicit approval before durable memory or external action.
    </div>`;
}
function buddyResearch(){
  const cards = BuddyData.research.map(item=>`
    <article class="card buddy-research-card">
      <div class="buddy-eyebrow">Reference pattern</div>
      <h3>${esc(item.name)}</h3>
      <p><b>Pattern</b> · ${esc(item.pattern)}</p>
      <p><b>Use here</b> · ${esc(item.lesson)}</p>
      <button class="btn sm ghost" data-open="${esc(item.url)}">Primary source ↗</button>
    </article>`).join('');
  return `
    <div class="buddy-discover-head">
      <div>
        <div class="buddy-kicker">Research synthesis · ${esc(BuddyData.generated)}</div>
        <h2>Borrow the behavior, not the surveillance.</h2>
        <p>The best opening is a trustworthy daily ritual: selected context, memory with receipts, visible model availability, and helpful drafts that never take consequential action alone.</p>
      </div>
      <span class="buddy-research-mark">⌕</span>
    </div>
    <div class="grid cols-3 buddy-research-grid">${cards}</div>
    <div class="note buddy-research-note">
      <b>Positioning:</b> “The private companion that helps you enter the day prepared.” Measure useful follow-through, corrected memories, and real-world connection—not session duration or emotional dependence.
    </div>`;
}
function buddyArchitecture(){
  return `
    <div class="buddy-discover-head">
      <div>
        <div class="buddy-kicker">Honest local-first architecture</div>
        <h2>On demand, permissioned, and inspectable.</h2>
        <p>iOS suspends ordinary apps in the background. The credible product is an on-demand companion with scheduled check-ins—not an always-awake autonomous agent.</p>
      </div>
      <span class="buddy-arch-badge">LOCAL<br><b>FIRST</b></span>
    </div>
    <div class="buddy-architecture">
      <div class="arch-node accent"><small>01 · Experience</small><b>SwiftUI or Tauri shell</b><span>Brief · capture · memory review</span></div>
      <i>→</i>
      <div class="arch-node"><small>02 · Policy</small><b>Consent gate</b><span>Read narrowly · confirm writes</span></div>
      <i>→</i>
      <div class="arch-node"><small>03 · Intelligence</small><b>Provider abstraction</b><span>Apple model · deterministic fallback</span></div>
      <i>→</i>
      <div class="arch-node"><small>04 · Memory</small><b>Encrypted local store</b><span>Source · scope · confidence · expiry</span></div>
    </div>
    <div class="grid cols-2 buddy-architecture-grid">
      <div class="card">
        <div class="buddy-eyebrow">MVP recommendation</div>
        <h3>Ship a stable iOS 26 path, enhance for iOS 27</h3>
        <ul class="buddy-checks">
          <li>Foundation Models on eligible Apple Intelligence devices</li>
          <li>Measured context and small retrieval instead of an endless transcript</li>
          <li>Local notifications for user-approved morning reminders</li>
          <li>Visible provider modes; Dynamic Profiles only when available</li>
        </ul>
      </div>
      <div class="card">
        <div class="buddy-eyebrow">Prototype truth</div>
        <h3>What this demo does—and does not do</h3>
        <ul class="buddy-checks caution">
          <li>Does: mobile UI, local answers, briefing ritual, research archive</li>
          <li>Does not: run a model, read Calendar/Mail, or send messages</li>
          <li>Current localStorage is demo persistence, not a secure vault</li>
          <li>Tauri needs native Swift plugins for Apple AI and Keychain</li>
        </ul>
      </div>
    </div>
    <div class="buddy-source-row">
      <button class="btn sm ghost" data-open="https://developer.apple.com/wwdc26/guides/apple-intelligence/">Apple Intelligence guide ↗</button>
      <button class="btn sm ghost" data-open="https://developer.apple.com/documentation/usernotifications/scheduling-a-notification-locally-from-your-app">Local notifications ↗</button>
      <button class="btn sm ghost" data-open="https://v2.tauri.app/develop/plugins/develop-mobile/">Tauri mobile plugins ↗</button>
    </div>`;
}
Views.buddy = function(){
  const tab = Store.get('buddyTab', 'today');
  const content = tab==='discover' ? buddyDiscover() : tab==='mail' ? buddyMail() : tab==='research' ? buddyResearch() : tab==='architecture' ? buddyArchitecture() : buddyToday();
  const answered = buddyAnsweredCount();
  return `
    <div class="buddy-hero">
      <div class="buddy-hero-copy">
        <span class="buddy-pill"><i></i> iPhone concept · local-first</span>
        <h1>A calm start.<br><em>Your context, under your control.</em></h1>
        <p>A bounded morning companion that helps you prepare, remember with receipts, and act deliberately—without pretending to be always awake.</p>
        <div class="buddy-hero-actions">
          <button class="btn primary" data-buddy-action="discover">${answered?'Continue discovery':'Answer the first 12'}</button>
          <span>${answered}/100 answers saved locally</span>
        </div>
      </div>
      <div class="buddy-visual" aria-hidden="true">
        <img src="assets/buddy-evaluation-lattice.png" alt="" />
        <span class="buddy-visual-label">AVIDAS · EVALUATION LATTICE 03</span>
      </div>
    </div>
    <nav class="buddy-tabs" aria-label="Morning Buddy sections">
      ${[['today','Today'],['discover','Discover · 100'],['mail','Email loop'],['research','Inspiration'],['architecture','Architecture']].map(([id,label])=>`<button class="${tab===id?'active':''}" data-buddy-tab="${id}">${label}</button>`).join('')}
    </nav>
    <div class="buddy-panel">${content}</div>`;
};
Views.after_buddy = function(){
  const setTab = tab=>{ Store.set('buddyTab', tab); go('buddy'); };
  document.querySelectorAll('[data-buddy-tab]').forEach(button=>button.onclick=()=>setTab(button.dataset.buddyTab));
  document.querySelectorAll('[data-buddy-action]').forEach(button=>button.onclick=()=>setTab(button.dataset.buddyAction));
  document.querySelectorAll('[data-buddy-module]').forEach(button=>button.onclick=()=>{
    Store.set('buddyModule', button.dataset.buddyModule);
    go('buddy');
  });
  document.querySelectorAll('[data-buddy-answer]').forEach(input=>input.onchange=()=>{
    const answers = buddyAnswers();
    const value = input.value.trim();
    if(value) answers[input.dataset.buddyAnswer] = value;
    else delete answers[input.dataset.buddyAnswer];
    Store.set('buddyAnswers', answers);
    input.closest('.buddy-question')?.classList.toggle('answered', Boolean(value));
    toast(value ? 'Answer saved on this device' : 'Answer removed');
  });
  const exportButton = document.getElementById('buddy-export');
  if(exportButton) exportButton.onclick=()=>{
    const answers = buddyAnswers();
    const payload = BuddyData.questions
      .filter(question=>answers[question.id])
      .map(question=>`${question.id}. ${question.prompt}\n${answers[question.id]}`)
      .join('\n\n');
    copy(payload || 'No Avidas Buddy answers yet.');
  };
  const mailPayload = kind => kind === 'first'
    ? { subject: BuddyData.mail.firstSubject, body: BuddyData.renderFirstEmail() }
    : { subject: BuddyData.mail.dailySubject, body: BuddyData.renderDailyEmail() };
  document.querySelectorAll('[data-buddy-mail]').forEach(button=>button.onclick=()=>{
    const payload = mailPayload(button.dataset.buddyMail);
    const url = `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
    openExternal(url);
  });
  document.querySelectorAll('[data-buddy-copy-mail]').forEach(button=>button.onclick=()=>{
    const payload = mailPayload(button.dataset.buddyCopyMail);
    copy(`${payload.subject}\n\n${payload.body}`);
  });
  const replyInput = document.getElementById('buddy-reply');
  const replyPreview = document.getElementById('buddy-reply-preview');
  const previewButton = document.getElementById('buddy-preview-reply');
  const clearButton = document.getElementById('buddy-clear-reply');
  if(clearButton) clearButton.onclick=()=>{
    replyInput.value = '';
    replyPreview.textContent = 'Reply cleared. No answers were changed.';
  };
  if(previewButton) previewButton.onclick=()=>{
    const parsed = BuddyData.parseReply(replyInput.value);
    if(!parsed.length){
      replyPreview.innerHTML = '<b>No numbered answers found.</b><span>Use a line such as “1: My answer”. Nothing was saved.</span>';
      return;
    }
    replyPreview.innerHTML = `
      <b>${parsed.length} proposed answer${parsed.length===1?'':'s'}</b>
      <div class="buddy-reply-items">${parsed.map(item=>{
        const question = BuddyData.questions.find(entry=>entry.id===item.id);
        return `<div><span>${String(item.id).padStart(3,'0')}</span><p><b>${esc(question.prompt)}</b><small>${esc(item.answer)}</small></p></div>`;
      }).join('')}</div>
      <div class="buddy-mail-actions">
        <button class="btn primary" id="buddy-confirm-import">Confirm local import</button>
        <button class="btn sm ghost" id="buddy-copy-import">Copy archive markdown</button>
      </div>`;
    document.getElementById('buddy-confirm-import').onclick=()=>{
      const answers = buddyAnswers();
      parsed.forEach(item=>{ answers[item.id] = item.answer; });
      Store.set('buddyAnswers', answers);
      toast(`${parsed.length} answer${parsed.length===1?'':'s'} saved on this device`);
      setTab('discover');
    };
    document.getElementById('buddy-copy-import').onclick=()=>{
      const markdown = [
        '# Avidas Morning Buddy — approved reply answers',
        '',
        `Imported: ${BuddyData.generated}`,
        '',
        ...parsed.flatMap(item=>{
          const question = BuddyData.questions.find(entry=>entry.id===item.id);
          return [`## ${item.id}. ${question.prompt}`, '', item.answer, ''];
        })
      ].join('\n');
      copy(markdown);
    };
  };
  document.querySelectorAll('[data-open]').forEach(button=>button.onclick=()=>openExternal(button.dataset.open));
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
      <input id="pipe-target" placeholder="/Users/ansom/SomeApp" value="${esc(target)}" />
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
        <div class="muted">The in-app command center for Claude Code power-ups, creative keys, and the ship pipeline. DarkHearts · Forge pillar · <span class="kbd">com.darkhearts.avidas</span> · v0.1.0.</div>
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
