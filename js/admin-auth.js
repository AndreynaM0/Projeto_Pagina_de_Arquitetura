const message = document.getElementById('auth-message');
const login = document.getElementById('login-form');
const recovery = document.getElementById('recovery-form');
const panel = document.getElementById('session-panel');

async function send(action, body) {
  const response = await fetch(`/api/auth/${action}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Não foi possível concluir a operação.');
  return data;
}
function showSession(authorized) { panel.hidden = !authorized; login.hidden = authorized; recovery.hidden = authorized; if (authorized) window.dispatchEvent(new Event('portfolio:authorized')); }
fetch('/api/auth/session').then(response => showSession(response.ok)).catch(() => { message.textContent = 'Não foi possível verificar a sessão.'; });
login.addEventListener('submit', async event => {
  event.preventDefault(); message.textContent = '';
  try { await send('login', { email: document.getElementById('email').value, password: document.getElementById('password').value }); login.reset(); showSession(true); }
  catch (error) { message.textContent = error.message; }
});
recovery.addEventListener('submit', async event => {
  event.preventDefault(); message.textContent = '';
  try { const result = await send('recovery', { email: document.getElementById('recovery-email').value }); message.textContent = result.message; }
  catch (error) { message.textContent = error.message; }
});
document.getElementById('logout').addEventListener('click', async () => {
  try { await send('logout', {}); showSession(false); message.textContent = 'Sessão encerrada.'; }
  catch (error) { message.textContent = error.message; }
});
