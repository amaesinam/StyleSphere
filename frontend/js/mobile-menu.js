// Mobile Menu Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on a mobile device
    const isMobile = window.innerWidth <= 600;

    if (isMobile) {
        initializeMobileMenu();
    }

    // Re-initialize on resize
    window.addEventListener('resize', function() {
        const nowMobile = window.innerWidth <= 600;
        if (nowMobile && !document.querySelector('.mobile-menu-toggle')) {
            initializeMobileMenu();
        } else if (!nowMobile) {
            removeMobileMenu();
        }
    });
});

function initializeMobileMenu() {
    const header = document.querySelector('.main-header');
    const nav = document.querySelector('.main-nav');

    if (!header || !nav) return;

    // Check if mobile menu already exists
    if (document.querySelector('.mobile-menu-toggle')) return;

    // Create hamburger button
    const hamburger = document.createElement('button');
    hamburger.className = 'mobile-menu-toggle';
    hamburger.setAttribute('aria-label', 'Toggle menu');
    hamburger.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;

    // Create mobile menu overlay
    const overlay = document.createElement('div');
    overlay.className = 'mobile-menu-overlay';
    
    // Add logo/branding section
    const menuHeader = document.createElement('div');
    menuHeader.className = 'mobile-menu-header';
    menuHeader.innerHTML = `
        <div class="mobile-menu-logo">
            <span style="font-size: 1.5rem;">💎</span>
        </div>
    `;
    overlay.appendChild(menuHeader);
    
    // Clone navigation links
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
        const clonedLink = link.cloneNode(true);
        
        // Add ripple effect
        clonedLink.addEventListener('click', function(e) {
            createRipple(e, this);
            
            // Delay navigation slightly for smooth effect
            if (!this.classList.contains('btn-primary')) {
                e.preventDefault();
                const href = this.getAttribute('href');
                setTimeout(() => {
                    closeMobileMenu();
                    setTimeout(() => {
                        window.location.href = href;
                    }, 200);
                }, 100);
            } else {
                setTimeout(() => {
                    closeMobileMenu();
                }, 300);
            }
        });
        
        overlay.appendChild(clonedLink);
    });

    // Ripple effect function
    function createRipple(event, element) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Create close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'mobile-menu-close';
    closeBtn.setAttribute('aria-label', 'Close menu');
    closeBtn.innerHTML = '&times;';
    overlay.insertBefore(closeBtn, overlay.firstChild);

    // Add to DOM
    header.appendChild(hamburger);
    document.body.appendChild(overlay);

    // Event listeners
    hamburger.addEventListener('click', toggleMobileMenu);
    closeBtn.addEventListener('click', closeMobileMenu);
    
    // Close menu when clicking outside
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeMobileMenu();
        }
    });

    // Prevent body scroll when menu is open
    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = overlay.classList.contains('active') ? 'hidden' : '';
    }

    function closeMobileMenu() {
        hamburger.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Close menu on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && overlay.classList.contains('active')) {
            closeMobileMenu();
        }
    });
}

function removeMobileMenu() {
    const hamburger = document.querySelector('.mobile-menu-toggle');
    const overlay = document.querySelector('.mobile-menu-overlay');
    
    if (hamburger) hamburger.remove();
    if (overlay) overlay.remove();
    document.body.style.overflow = '';
}

// Make navigation sticky on scroll (optional enhancement)
let lastScroll = 0;
window.addEventListener('scroll', function() {
    const header = document.querySelector('.main-header');
    if (!header) return;

    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        header.classList.remove('scroll-up');
        return;
    }

    if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
        // Scrolling down
        header.classList.remove('scroll-up');
        header.classList.add('scroll-down');
    } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
        // Scrolling up
        header.classList.remove('scroll-down');
        header.classList.add('scroll-up');
    }
    
    lastScroll = currentScroll;
});
