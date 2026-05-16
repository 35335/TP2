// ─── SHARED.JS — Task Manager ───
const API = 'http://localhost:3000/api';
 
// Determine current page from filename
const currentPage = (() => {
  const file = window.location.pathname.split('/').pop().replace('.html', '') || 'tarefas';
  return file;
})();
 
// ─── RENDER SIDEBAR ───
function renderSidebar() {
  const nav = [
    {
      id: 'tarefas', label: 'Tarefas', href: '/tarefas.html',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`
    },
    {
      id: 'colaboradores', label: 'Colaboradores', href: '/colaboradores.html',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
    },
    {
      id: 'atribuicoes', label: 'Atribuições', href: '/atribuicoes.html',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`
    },
    {
      id: 'mapa', label: 'Mapa Gestão', href: '/mapa.html',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`
    }
  ];
 
  document.getElementById('sidebar').innerHTML = `
    <div class="sidebar-logo">
      <h1>Task<span>Mgr</span></h1>
      <p>v1.0 · Node + MongoDB</p>
    </div>
    <nav>
      ${nav.map(item => `
        <a class="nav-item ${currentPage === item.id ? 'active' : ''}" href="${item.href}">
          ${item.icon}
          ${item.label}
        </a>
      `).join('')}
    </nav>
  `;
}
 
// ─── TOAST ───
function toast(msg, tipo = 'success') {
  const t = document.getElementById('toast');
  t.textContent = (tipo === 'success' ? '✓ ' : '✗ ') + msg;
  t.className = 'show ' + tipo;
  setTimeout(() => t.classList.remove('show'), 3000);
}
 
// ─── MODAL ───
function openModal(id) {
  document.getElementById('modal-' + id).classList.add('open');
}
function closeModal(id) {
  document.getElementById('modal-' + id).classList.remove('open');
}
 
// ─── HELPERS ───
function fmtData(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('pt-PT');
}
 
function badgeEstado(e) {
  const m = { 'Em curso': 'em-curso', 'Concluido': 'concluido', 'Pendente': 'pendente' };
  return `<span class="badge badge-${m[e] || 'pendente'}">${e}</span>`;
}
 
function badgeStatus(s) {
  const m = { 'Atrasado': 'atrasado', 'No prazo': 'no-prazo', 'Com atraso': 'com-atraso' };
  const icons = { 'Atrasado': '🔴', 'No prazo': '🟢', 'Com atraso': '🟡' };
  return `<span class="badge badge-${m[s] || 'no-prazo'}"><span class="icon-status">${icons[s] || '⚪'}</span>${s}</span>`;
}
 
// ─── INIT SIDEBAR ON DOM READY ───
document.addEventListener('DOMContentLoaded', renderSidebar);