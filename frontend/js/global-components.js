// Global Navigation and Footer Component
// This script loads consistent header and footer across all pages

document.addEventListener('DOMContentLoaded', function() {
    loadNavigation();
    loadFooter();
});

function loadNavigation() {
    const headerHTML = `
    <header class="main-header">
        <a href="index.html" class="logo">
            <img src="../images/logo.png" alt="StyleSphere Logo" class="logo-image">
        </a>
        <nav class="main-nav">
            <a href="index.html">Home</a>
            <a href="body_calculator.html">Calculator</a>
            <a href="personality_quiz.html">Quiz</a>
            <a href="style_showcase.html">Showcase</a>
            <a href="learning_hub.html">Learn</a>
            <a href="contact.html">Contact</a>
            <a href="login.html" class="btn btn-primary">Login</a>
            <a href="signup.html" class="btn btn-secondary">Sign up</a>
        </nav>
    </header>
    `;
    
    // Check if header already exists
    const existingHeader = document.querySelector('.main-header');
    if (existingHeader) {
        existingHeader.outerHTML = headerHTML;
    } else {
        // Insert at the beginning of body
        document.body.insertAdjacentHTML('afterbegin', headerHTML);
    }
}

function loadFooter() {
    const footerHTML = `
    <footer>
        <div class="footer-content">
            <div class="footer-section footer-brand">
                <div class="footer-brand-header">
                    <img src="../images/logo.png" alt="StyleSphere" class="footer-logo">
                    <h3>STYLESPHERE</h3>
                </div>
                <p>Your personalized fashion journey starts here. Discover your perfect style with confidence.</p>
                <div class="footer-social-icons">
                    <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                    <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
                    <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                </div>
            </div>
            <div class="footer-section">
                <h4>Quick Links</h4>
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="body_calculator.html">Body Calculator</a></li>
                    <li><a href="personality_quiz.html">Style Quiz</a></li>
                    <li><a href="style_showcase.html">Showcase</a></li>
                    <li><a href="learning_hub.html">Learning Hub</a></li>
                </ul>
            </div>
            <div class="footer-section">
                <h4>Get Started</h4>
                <ul>
                    <li><a href="signup.html">Create Account</a></li>
                    <li><a href="login.html">Sign In</a></li>
                    <li><a href="contact.html">Contact</a></li>
                </ul>
            </div>
            <div class="footer-section">
                <h4>Contact</h4>
                <ul class="footer-contact">
                    <li>info@stylesphere.com</li>
                    <li>Available Worldwide</li>
                    <li>Every body is beautiful</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>© 2025 StyleSphere. All rights reserved.</p>
        </div>
    </footer>
    `;
    
    // Check if footer already exists
    const existingFooter = document.querySelector('footer');
    if (existingFooter) {
        existingFooter.outerHTML = footerHTML;
    } else {
        // Insert at the end of body
        document.body.insertAdjacentHTML('beforeend', footerHTML);
    }
}
