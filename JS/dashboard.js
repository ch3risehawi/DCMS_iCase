// JS/dashboard.js
document.addEventListener('DOMContentLoaded', () => {
  const email = localStorage.getItem('userEmail');
  const role = localStorage.getItem('userRole');
  const token = localStorage.getItem('token');

  // If not authenticated, bounce to login
  if (!email || !role || !token) {
    window.location.href = 'login.html';
    return;
  }

  // Populate placeholders if present
  const emailEl = document.getElementById('userEmail');
  const roleEl = document.getElementById('userRole');
  if (emailEl) emailEl.textContent = email;
  if (roleEl) roleEl.textContent = role;

  // Optional: show role/email in header if you have a header span
  const headerTitle = document.querySelector('.page-header h2');
  if (headerTitle) {
    headerTitle.textContent = `Welcome to the ${role} Dashboard`;
  }

  // Sign out
  const signOutButtons = document.querySelectorAll('.sign-out-button, .signout-btn');
  signOutButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      localStorage.clear();
      window.location.href = 'login.html';
    });
  });
});
