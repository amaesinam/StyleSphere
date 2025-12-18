// login-bg.js
// Change background color when user is logged in

document.addEventListener('DOMContentLoaded', function() {
    // Check login status (simple example: check localStorage or session)
    var isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn) {
        document.body.classList.add('logged-in-bg');
    }
});
