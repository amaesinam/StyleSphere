// Signup functionality with database backend

async function registerUser() {
    const name = document.getElementById('suName').value.trim();
    const email = document.getElementById('suEmail').value.trim().toLowerCase();
    const password = document.getElementById('suPassword').value;
    const resultEl = document.getElementById('signupResult');

    // Validation
    if (!name || !email || !password) {
        showError(resultEl, 'Please fill all fields.');
        return;
    }

    if (password.length < 6) {
        showError(resultEl, 'Password must be at least 6 characters.');
        return;
    }

    if (!isValidEmail(email)) {
        showError(resultEl, 'Please enter a valid email address.');
        return;
    }

    // Show loading
    resultEl.textContent = 'Creating your account...';
    resultEl.className = 'result-message';

    try {
        // Send registration request to backend
        const response = await fetch('../../backend/api/register.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                firstName: name.split(' ')[0],
                lastName: name.split(' ').slice(1).join(' ') || name.split(' ')[0],
                email: email,
                password: password,
                confirmPassword: password,
                bodyShapeId: 0,
                stylePersonalityId: 0
            })
        });

        const data = await response.json();
        
        if (!response.ok) {
            // Show specific validation errors if available
            if (data.errors && Object.keys(data.errors).length > 0) {
                const errorMessages = Object.values(data.errors).join(', ');
                throw new Error(errorMessages);
            }
            throw new Error(data.message || `HTTP error! status: ${response.status}`);
        }

        if (data.success) {
            // Store user info in localStorage for session management
            localStorage.setItem('userName', name);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userId', data.user_id);
            localStorage.setItem('ss_loggedIn', JSON.stringify({ 
                email: email, 
                name: name,
                user_id: data.user_id 
            }));

            showSuccess(resultEl, 'Account created! Redirecting to dashboard...');
            
            // Redirect to user-dashboard after 1.5 seconds
            setTimeout(function() {
                window.location.href = 'user-dashboard.html';
            }, 1500);
        } else {
            showError(resultEl, data.message || 'Registration failed. Please try again.');
        }
    } catch (error) {
        console.error('Registration error:', error);
        showError(resultEl, `Error: ${error.message || 'Connection error. Please check your internet and try again.'}`);
    }
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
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
    const form = document.getElementById('signupForm');
    if (form) {
        form.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                registerUser();
            }
        });
    }
});
