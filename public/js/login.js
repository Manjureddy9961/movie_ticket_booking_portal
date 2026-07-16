document.getElementById('login-form').addEventListener('submit', async function (e) {
    e.preventDefault();
  
    const alertBox = document.getElementById('alert-box');
    alertBox.innerHTML = '';
  
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
  
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
  
      if (data.success) {
        window.location.href = '/booking.html';
      } else {
        alertBox.innerHTML = `<div class="alert alert-error">${data.message || 'Login failed.'}</div>`;
      }
    } catch (err) {
      alertBox.innerHTML = `<div class="alert alert-error">Could not reach the server. Please try again.</div>`;
    }
  });