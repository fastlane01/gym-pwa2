
// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js');
  });
}

// Install prompt
let deferredPrompt;
const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});
installBtn?.addEventListener('click', async () => {
  installBtn.hidden = true;
  deferredPrompt?.prompt();
  await deferredPrompt?.userChoice;
  deferredPrompt = null;
});

// Simple table filtering
const q = document.getElementById('q');
const day = document.getElementById('day');
const tbody = document.querySelector('#tbl-1 tbody');

function filter() {
  const text = (q?.value || '').toLowerCase();
  const dsel = day?.value || '';
  for (const tr of tbody.querySelectorAll('tr')) {
    const cells = tr.querySelectorAll('td');
    const inDay = !dsel || cells[0].textContent.includes(dsel);
    const hay = tr.textContent.toLowerCase();
    tr.style.display = (inDay && hay.includes(text)) ? '' : 'none';
  }
}
q?.addEventListener('input', filter);
day?.addEventListener('change', filter);
