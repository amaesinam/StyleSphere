// Dashboard JavaScript
// Handles user greeting and logout functionality

document.addEventListener('DOMContentLoaded', function() {
    // Get user info from localStorage
    const userName = localStorage.getItem('userName') || 'User';
    const userGreeting = document.getElementById('userGreeting');
    const logoutBtn = document.getElementById('logoutBtn');

    // Update greeting
    if (userGreeting) {
        userGreeting.textContent = `Welcome, ${userName}! 💖`;
    }

    // Logout functionality
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                // Clear user data
                localStorage.removeItem('userName');
                localStorage.removeItem('userEmail');
                localStorage.removeItem('bodyShape');
                localStorage.removeItem('personality');
                
                // Redirect to public home
                window.location.href = 'public_index.html';
            }
        });
    }

    // Check if user is logged in
    if (!localStorage.getItem('userName')) {
        // Redirect to login if not authenticated
        window.location.href = 'public_index.html';
    }
});
