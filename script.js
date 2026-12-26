(() => {
  const key = 'notes-v1';
  const form = document.querySelector('#note-form');
  const input = document.querySelector('#note-input');
  const list = document.querySelector('#notes-list');
  const empty = document.querySelector('#empty-state');
  const count = document.querySelector('#note-count');
  const offline = document.querySelector('#offline-message');
  let notes = [];
  try { const saved = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(saved)) notes = saved.filter(n => typeof n === 'string'); } catch {}
  function render() {
    list.replaceChildren();
    notes.forEach(note => { const item = document.createElement('li'); item.className = 'note'; item.textContent = note; list.append(item); });
    empty.hidden = notes.length > 0;
    count.textContent = notes.length ? `${notes.length} ${notes.length === 1 ? 'note' : 'notes'}` : '';
  }
  form.addEventListener('submit', event => {
    event.preventDefault(); const value = input.value.trim(); if (!value) return;
    notes.unshift(value); localStorage.setItem(key, JSON.stringify(notes)); input.value = ''; render(); input.focus();
  });
  function updateOnline() { offline.hidden = navigator.onLine; }
  addEventListener('online', updateOnline); addEventListener('offline', updateOnline); updateOnline(); render();
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
