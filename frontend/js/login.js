// Login functionality with database backend

async function loginUser() {
    const email = document.getElementById('liEmail').value.trim().toLowerCase();
    const password = document.getElementById('liPassword').value;
    const resultEl = document.getElementById('loginResult');

    if (!email || !password) {
        showError(resultEl, 'Please fill all fields.');
        return;
    }

    // Show loading
    resultEl.textContent = 'Logging in...';
    resultEl.className = 'result-message';

    try {
        // Send login request to backend
        const response = await fetch('../../backend/api/login.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (data.success) {
            // Store user info in localStorage for session management
            localStorage.setItem('userName', data.user.first_name + ' ' + data.user.last_name);
            localStorage.setItem('userEmail', data.user.email);
            localStorage.setItem('userId', data.user.user_id);
            localStorage.setItem('ss_loggedIn', JSON.stringify({ 
                email: data.user.email, 
                name: data.user.first_name + ' ' + data.user.last_name,
                user_id: data.user.user_id 
            }));

            showSuccess(resultEl, `Welcome back, ${data.user.first_name}!`);
            
            // Redirect to dashboard after 1.5 seconds
            setTimeout(function() {
                window.location.href = 'user-dashboard.html';
            }, 1500);
        } else {
            showError(resultEl, data.message || 'Invalid email or password.');
        }
    } catch (error) {
        console.error('Login error:', error);
        showError(resultEl, 'Connection error. Please check your internet and try again.');
    }
}

function showError(element, message) {
    element.textContent = message;
    element.className = 'result-message error';
}

function showSuccess(element, message) {
    element.textContent = message;
    element.className = 'result-message success';
}

// Allow Enter key to submit form
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');
    if (form) {
        form.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                loginUser();
            }
        });
    }
});
