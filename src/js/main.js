/* ============================================================
   Avidas boot — v0.2
   ============================================================ */
(async function boot(){
  initTheme();

  const pill = document.getElementById('env-pill');
  const label = document.getElementById('env-label');
  if (Avidas.isTauri){ pill.classList.add('live'); label.textContent = 'Avidas · native'; }
  else { label.textContent = 'Web preview'; }

  document.querySelectorAll('.nav-item').forEach(btn=>{
    btn.onclick = ()=>go(btn.dataset.view);
  });

  await loadCatalog();
  await resolvePaths();
  go('dashboard');
})();
