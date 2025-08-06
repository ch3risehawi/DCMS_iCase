document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const loginMessage = document.getElementById('login-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        loginMessage.textContent = '';
        loginMessage.style.color = '#d32f2f'; // error by default

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        // Basic validation
        if (!email) {
            loginMessage.textContent = 'Please enter your email address.';
            emailInput.focus();
            return;
        }

        if (!password) {
            loginMessage.textContent = 'Please enter your password.';
            passwordInput.focus();
            return;
        }

        try {
            // Send login request to backend API
            const response = await fetch('http://your-backend-api.com/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();

            if (response.ok) {
                // Store token, email, role, or whatever is returned
                localStorage.setItem('token', result.token);
                localStorage.setItem('userEmail', result.email);
                localStorage.setItem('userRole', result.role);

                loginMessage.style.color = '#388e3c';
                loginMessage.textContent = 'Login successful! Redirecting...';

                // Redirect based on role
                let dashboardPage = '';
                switch (result.role) {
                    case 'System Administrator': dashboardPage = 'admin_dashboard.html'; break;
                    case 'Judge': dashboardPage = 'judge_dashboard.html'; break;
                    case 'Court Clerk': dashboardPage = 'clerk_dashboard.html'; break;
                    case 'Lawyer': dashboardPage = 'lawyer_dashboard.html'; break;
                    case 'Police Officer': dashboardPage = 'police_dashboard.html'; break;
                    default: dashboardPage = 'homepage.html';
                }

                setTimeout(() => {
                    window.location.href = dashboardPage;
                }, 1000);
            } else {
                loginMessage.textContent = result.message || 'Invalid credentials.';
            }
        } catch (error) {
            console.error('Login error:', error);
            loginMessage.textContent = 'An error occurred. Please try again.';
        }
    });
});
