(() => {
  let deferredPrompt = null, ready = false, installed = false;
  const $$ = id => document.getElementById(id);
  const standalone = () => installed || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function refreshInstall(){
    for (const b of document.querySelectorAll('[data-install]')) {
      b.classList.toggle('hidden', standalone());
    }
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault(); deferredPrompt = event; refreshInstall();
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null; installed = true; refreshInstall();
  });
  async function install(){
    if (deferredPrompt) {
      try { const prompt = deferredPrompt; deferredPrompt = null; await prompt.prompt(); const choice = await prompt.userChoice; if(choice.outcome === 'accepted') return; }
      catch (_) { deferredPrompt = null; }
    }
    const status = $$('installStatus');
    status.textContent = standalone() ? 'HomeStyle BM is already running as an installed app.' : location.protocol === 'file:' ? 'Open the HTTPS-hosted version first. A downloaded HTML file cannot be installed directly.' : 'If your browser does not display an install prompt, follow the steps for your device.';
    const modal = $$('installDialog'); if(modal.showModal) modal.showModal(); else modal.setAttribute('open','');
  }
  document.querySelectorAll('[data-install]').forEach(b => b.addEventListener('click', install));
  $$('closeInstall').addEventListener('click', () => {const d=$$('installDialog');if(d.close)d.close();else d.removeAttribute('open');});
  const sidebar = $$('sidebar'), backdrop = $$('sidebarBackdrop');
  function syncMenu() {const open = sidebar.classList.contains('open') && matchMedia('(max-width:800px)').matches;backdrop.classList.toggle('hidden',!open);$$('menuToggle').setAttribute('aria-expanded',String(open));}
  new MutationObserver(syncMenu).observe(sidebar,{attributes:true,attributeFilter:['class']});
  backdrop.addEventListener('click',()=>{sidebar.classList.remove('open');syncMenu();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){sidebar.classList.remove('open');syncMenu();}});
  window.addEventListener('resize',syncMenu); syncMenu();
  document.addEventListener('click', e => { const b = e.target.closest('[data-quick]'); if(b) document.querySelector('.nav-btn[data-page="'+b.dataset.quick+'"]')?.click(); });
  function connection(){ $$('offlineBanner').classList.toggle('hidden',navigator.onLine); }
  window.addEventListener('online',connection);window.addEventListener('offline',connection);connection();
  refreshInstall();
  window.hsbmReady = () => { ready = true; $$('bootScreen').classList.add('hidden'); };
  setTimeout(()=>{if(!ready){$$('bootMessage').textContent='Unable to connect. Please check your internet connection and retry.';$$('retryBoot').classList.remove('hidden');}},12000);
  if('serviceWorker' in navigator && (location.protocol==='https:' || location.hostname==='localhost' || location.hostname==='127.0.0.1')){
    navigator.serviceWorker.register('./service-worker.js',{scope:'./'}).catch(err=>console.warn('HomeStyle BM service worker:',err));
  }
})();
