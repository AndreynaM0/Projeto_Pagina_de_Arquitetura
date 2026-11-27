const resetMessage = document.getElementById('reset-message');
const resetForm = document.getElementById('reset-form');
const parameters = new URLSearchParams(window.location.hash.slice(1));
const recoveryToken = parameters.get('type') === 'recovery' ? parameters.get('access_token') : null;
history.replaceState(null, '', window.location.pathname);
if (!recoveryToken) { resetForm.hidden = true; resetMessage.textContent = 'Link inválido ou expirado. Solicite uma nova recuperação.'; }
resetForm.addEventListener('submit', async event => {
  event.preventDefault(); resetMessage.textContent = '';
  try {
    const response = await fetch('/api/auth/reset', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: recoveryToken, password: document.getElementById('new-password').value }) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Não foi possível atualizar a senha.');
    resetForm.reset(); resetForm.hidden = true; resetMessage.textContent = result.message;
  } catch (error) { resetMessage.textContent = error.message; }
});
