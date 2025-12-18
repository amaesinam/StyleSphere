// Connect Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const loggedIn = localStorage.getItem('ss_loggedIn');
    if (!loggedIn) {
        window.location.href = 'public_index.html';
        return;
    }

    // Search functionality
    const searchBtn = document.querySelector('.btn-search');
    const locationInput = document.getElementById('locationInput');
    const categorySelect = document.getElementById('categorySelect');

    if (searchBtn) {
        searchBtn.addEventListener('click', filterExperts);
    }

    locationInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            filterExperts();
        }
    });

    // Back button functionality
    const backLink = document.querySelector('.back-link');
    if (backLink) {
        backLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'dashboard.html';
        });
    }

    // Expert card contact buttons
    const contactButtons = document.querySelectorAll('.btn-contact');
    contactButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.expert-card');
            const name = card.querySelector('h4').textContent;
            showContactModal(name);
        });
    });

    // Apply button
    const applyBtn = document.querySelector('.cta-connect .btn-primary');
    if (applyBtn) {
        applyBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showApplicationModal();
        });
    }
});

// Filter experts by location and category
function filterExperts() {
    const location = document.getElementById('locationInput').value.toLowerCase().trim();
    const category = document.getElementById('categorySelect').value;

    const cards = document.querySelectorAll('.expert-card');
    let visibleCount = 0;

    cards.forEach(card => {
        const cardText = card.innerText.toLowerCase();
        const categoryGroup = card.closest('.category-group');
        const categoryName = categoryGroup.querySelector('h3').textContent.toLowerCase();

        let matchLocation = !location || cardText.includes(location);
        let matchCategory = !category || categoryName.includes(category);

        if (matchLocation && matchCategory) {
            card.style.display = 'block';
            card.style.animation = 'slideInUp 0.3s ease forwards';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    // Show message if no results
    if (visibleCount === 0) {
        showNotification('No experts found matching your criteria. Try a different search.', 'info');
    }
}

// Show contact modal for expert
function showContactModal(expertName) {
    const modal = document.createElement('div');
    modal.className = 'connect-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <h2>Connect with ${expertName}</h2>
            <form class="contact-form">
                <div class="form-group">
                    <label for="userName">Your Name</label>
                    <input type="text" id="userName" name="userName" required>
                </div>
                <div class="form-group">
                    <label for="userEmail">Your Email</label>
                    <input type="email" id="userEmail" name="userEmail" required>
                </div>
                <div class="form-group">
                    <label for="userMessage">Message (Optional)</label>
                    <textarea id="userMessage" name="userMessage" rows="4" placeholder="Tell them about your interests..."></textarea>
                </div>
                <button type="submit" class="btn btn-primary btn-large">Send Request</button>
            </form>
        </div>
    `;

    document.body.appendChild(modal);
    modal.style.display = 'flex';

    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', function() {
        modal.remove();
    });

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // Handle form submission
    const form = modal.querySelector('.contact-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const userName = document.getElementById('userName').value;
        const userEmail = document.getElementById('userEmail').value;
        const userMessage = document.getElementById('userMessage').value;

        // Save connection request to localStorage
        const requests = JSON.parse(localStorage.getItem('ss_connections') || '[]');
        requests.push({
            expertName: expertName,
            userName: userName,
            userEmail: userEmail,
            message: userMessage,
            timestamp: new Date().toLocaleString()
        });
        localStorage.setItem('ss_connections', JSON.stringify(requests));

        showNotification(`Connection request sent to ${expertName}! They will contact you soon.`, 'success');
        modal.remove();
    });
}

// Show application modal for experts to apply
function showApplicationModal() {
    const modal = document.createElement('div');
    modal.className = 'connect-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <h2>Apply to Join StyleSphere Network</h2>
            <p style="color: #666; margin-bottom: 1.5rem;">Help us connect users with amazing fashion experts!</p>
            <form class="application-form">
                <div class="form-group">
                    <label for="businessName">Business/Professional Name</label>
                    <input type="text" id="businessName" name="businessName" required>
                </div>
                <div class="form-group">
                    <label for="businessEmail">Business Email</label>
                    <input type="email" id="businessEmail" name="businessEmail" required>
                </div>
                <div class="form-group">
                    <label for="businessPhone">Phone Number</label>
                    <input type="tel" id="businessPhone" name="businessPhone" required>
                </div>
                <div class="form-group">
                    <label for="businessType">Type of Business</label>
                    <select id="businessType" name="businessType" required>
                        <option value="">Select Type</option>
                        <option value="retailer">Fashion Retailer</option>
                        <option value="designer">Fashion Designer</option>
                        <option value="tailor">Tailor/Alterations</option>
                        <option value="influencer">Style Influencer</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="businessLocation">Location (City, State)</label>
                    <input type="text" id="businessLocation" name="businessLocation" required>
                </div>
                <div class="form-group">
                    <label for="businessWebsite">Website/Social Media (Optional)</label>
                    <input type="url" id="businessWebsite" name="businessWebsite" placeholder="https://...">
                </div>
                <div class="form-group">
                    <label for="businessDescription">Tell us about your business</label>
                    <textarea id="businessDescription" name="businessDescription" rows="5" required placeholder="What makes your business special?"></textarea>
                </div>
                <button type="submit" class="btn btn-primary btn-large">Submit Application</button>
            </form>
        </div>
    `;

    document.body.appendChild(modal);
    modal.style.display = 'flex';

    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', function() {
        modal.remove();
    });

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // Handle form submission
    const form = modal.querySelector('.application-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = {
            businessName: document.getElementById('businessName').value,
            businessEmail: document.getElementById('businessEmail').value,
            businessPhone: document.getElementById('businessPhone').value,
            businessType: document.getElementById('businessType').value,
            businessLocation: document.getElementById('businessLocation').value,
            businessWebsite: document.getElementById('businessWebsite').value,
            businessDescription: document.getElementById('businessDescription').value,
            submittedAt: new Date().toLocaleString()
        };

        // Save application to localStorage
        const applications = JSON.parse(localStorage.getItem('ss_applications') || '[]');
        applications.push(formData);
        localStorage.setItem('ss_applications', JSON.stringify(applications));

        showNotification('Application submitted! We will review your business and contact you soon.', 'success');
        modal.remove();
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add styles for modal and notification dynamically
const style = document.createElement('style');
style.textContent = `
    /* Modal Styles */
    .connect-modal {
        display: none !important;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 0.3s ease;
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    .modal-content {
        background: white;
        padding: 2rem;
        border-radius: 16px;
        max-width: 500px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        position: relative;
        animation: slideUp 0.3s ease;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .modal-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: none;
        border: none;
        font-size: 2rem;
        cursor: pointer;
        color: #999;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: all 0.3s ease;
    }

    .modal-close:hover {
        background: #f0f0f0;
        color: #333;
    }

    .modal-content h2 {
        color: #1a237e;
        margin-top: 0;
        font-size: 1.8rem;
    }

    .modal-content p {
        color: #666;
        line-height: 1.6;
    }

    /* Form Styles */
    .form-group {
        margin-bottom: 1.5rem;
    }

    .form-group label {
        display: block;
        margin-bottom: 0.5rem;
        color: #333;
        font-weight: 600;
        font-size: 0.95rem;
    }

    .form-group input,
    .form-group select,
    .form-group textarea {
        width: 100%;
        padding: 0.8rem;
        border: 2px solid #ddd;
        border-radius: 8px;
        font-size: 1rem;
        font-family: inherit;
        transition: all 0.3s ease;
        box-sizing: border-box;
    }

    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus {
        outline: none;
        border-color: #ff6fa3;
        box-shadow: 0 0 0 3px rgba(255, 111, 163, 0.1);
    }

    .form-group textarea {
        resize: vertical;
    }

    /* Notification Styles */
    .notification {
        position: fixed;
        bottom: -100px;
        left: 50%;
        transform: translateX(-50%);
        background: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        z-index: 2000;
        transition: all 0.3s ease;
        max-width: 90%;
        text-align: center;
        font-weight: 600;
    }

    .notification.show {
        bottom: 20px;
    }

    .notification-success {
        background: #4caf50;
        color: white;
        border-left: 4px solid #45a049;
    }

    .notification-info {
        background: #2196f3;
        color: white;
        border-left: 4px solid #0b7dda;
    }

    .notification-error {
        background: #f44336;
        color: white;
        border-left: 4px solid #da190b;
    }

    .notification-warning {
        background: #ff9800;
        color: white;
        border-left: 4px solid #e68900;
    }

    @media (max-width: 768px) {
        .modal-content {
            padding: 1.5rem;
            max-width: 95%;
        }

        .modal-content h2 {
            font-size: 1.5rem;
        }
    }
`;
document.head.appendChild(style);
