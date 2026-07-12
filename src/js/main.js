/* ============================================================
   Avidas boot
   ============================================================ */
(async function boot(){
  // restore the saved theme before first paint
  initTheme();

  // env pill
  const pill = document.getElementById('env-pill');
  const label = document.getElementById('env-label');
  if (Avidas.isTauri){ pill.classList.add('live'); label.textContent = 'Avidas · native'; }
  else { label.textContent = 'Web preview'; }

  // nav
  document.querySelectorAll('.nav-item').forEach(btn=>{
    btn.onclick = ()=>go(btn.dataset.view);
  });

  // load catalog + skillmaster keychain, then render home
  await Promise.all([loadCatalog(), loadKeychain()]);
  go('dashboard');
})();
