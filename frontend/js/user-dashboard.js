// ========================================
// USER DASHBOARD JAVASCRIPT
// ========================================

// Quiz Data
const quizQuestions = [
    {
        question: "What best describes your personal style?",
        answers: ["Classic & Timeless", "Trendy & Modern", "Bohemian & Free", "Minimalist & Simple", "Bold & Dramatic"]
    },
    {
        question: "What's your ideal outfit comfort level?",
        answers: ["Loose & Flowy", "Fitted & Tailored", "Athletic & Functional", "Relaxed & Casual", "Structured & Elegant"]
    },
    {
        question: "Which colors do you gravitate towards?",
        answers: ["Neutrals (Black, White, Gray)", "Earth Tones", "Pastels", "Vibrant Colors", "Jewel Tones"]
    },
    {
        question: "How do you feel about patterns?",
        answers: ["Love them, the bolder the better", "Subtle and sophisticated", "Geometric and structured", "Floral and romantic", "No patterns, solid colors only"]
    },
    {
        question: "What's your shoe style?",
        answers: ["Sneakers & Comfort", "Heels & Dressy", "Boots & Edgy", "Flats & Casual", "Statement Shoes"]
    },
    {
        question: "Accessories - more is more or less is more?",
        answers: ["Minimal & Understated", "Layered & Bold", "Statement Pieces", "Delicate & Dainty", "Maximalist & Creative"]
    },
    {
        question: "What's your fabric preference?",
        answers: ["Cotton & Natural", "Silk & Luxe", "Denim & Casual", "Knit & Cozy", "Mixed & Experimental"]
    },
    {
        question: "How often do you update your wardrobe?",
        answers: ["Never, stick with classics", "Seasonally", "Constantly, love trends", "Only when something breaks", "Based on mood & inspiration"]
    },
    {
        question: "What makes you feel confident?",
        answers: ["Well-fitted clothes", "High-quality pieces", "Comfortable & relaxed", "Standing out from the crowd", "Looking polished & put-together"]
    },
    {
        question: "What's your shopping style?",
        answers: ["Planned & Organized", "Spontaneous & Impulse", "Mix of both", "Research-heavy", "Minimal shopper"]
    }
];

const stylePersonalities = {
    0: { name: "Classic Elegance", description: "You have a timeless, refined style. You prefer quality over quantity and love pieces that never go out of style." },
    1: { name: "Modern Trendsetter", description: "You're always on top of the latest trends and love expressing yourself through fashion. Your style is current and fresh!" },
    2: { name: "Bohemian Spirit", description: "You have a free-spirited, artistic style. You love flowing fabrics, patterns, and self-expression through unique pieces." },
    3: { name: "Minimalist Chic", description: "You believe in the power of simplicity. Your style is clean, organized, and focuses on essential, high-quality basics." },
    4: { name: "Dramatic Diva", description: "You love making a statement! Bold colors, statement pieces, and standing out from the crowd is your jam!" }
};

// Global State
let currentQuizQuestion = 0;
let quizAnswers = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    setupNavigation();
    setupMobileMenu();
    setupQuiz();
    setupProfileForm();
    loadUserData();
    setupEventListeners();
});

// ========================================
// NAVIGATION SETUP
// ========================================

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            switchSection(section);
        });
    });
}

function switchSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Remove active from all nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Show selected section
    const section = document.getElementById(sectionName + '-section');
    if (section) {
        section.classList.add('active');
    }
    
    // Mark nav link as active
    const activeLink = document.querySelector(`[data-section="${sectionName}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function setupMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
}

// Logout functionality
document.addEventListener('DOMContentLoaded', function() {
    const logoutBtn = document.getElementById('logoutNavBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            logout();
        });
    }
});

function logout() {
    // Clear user session
    localStorage.removeItem('userToken');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userId');
    
    // Redirect to public home page
    window.location.href = 'index.html';
}

// ========================================
// QUIZ SETUP
// ========================================

function setupQuiz() {
    const quizContent = document.getElementById('quizContent');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextQuizQuestion);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevQuizQuestion);
    }
    
    displayQuizQuestion(0);
}

function displayQuizQuestion(index) {
    const quizContent = document.getElementById('quizContent');
    const question = quizQuestions[index];
    
    let html = `
        <div class="question-card">
            <h3>${question.question}</h3>
            <div class="answer-options">
    `;
    
    question.answers.forEach((answer, i) => {
        const answerId = `answer-${index}-${i}`;
        const isChecked = quizAnswers[index] === i ? 'checked' : '';
        html += `
            <label class="answer-option">
                <input type="radio" id="${answerId}" name="question-${index}" value="${i}" ${isChecked}>
                <label for="${answerId}" class="answer-label">${answer}</label>
            </label>
        `;
    });
    
    html += `
            </div>
        </div>
    `;
    
    quizContent.innerHTML = html;
    
    // Update progress
    const progress = ((index + 1) / quizQuestions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = `Question ${index + 1} of ${quizQuestions.length}`;
    
    // Handle answer selection
    const answerRadios = document.querySelectorAll('input[type="radio"]');
    answerRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            quizAnswers[index] = parseInt(this.value);
        });
    });
    
    // Update button visibility
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (index > 0) {
        prevBtn.style.display = 'inline-block';
    } else {
        prevBtn.style.display = 'none';
    }
    
    if (index === quizQuestions.length - 1) {
        nextBtn.textContent = 'See Results →';
    } else {
        nextBtn.textContent = 'Next →';
    }
}

function nextQuizQuestion() {
    if (currentQuizQuestion < quizQuestions.length - 1) {
        currentQuizQuestion++;
        displayQuizQuestion(currentQuizQuestion);
    } else {
        showQuizResults();
    }
}

function prevQuizQuestion() {
    if (currentQuizQuestion > 0) {
        currentQuizQuestion--;
        displayQuizQuestion(currentQuizQuestion);
    }
}

function showQuizResults() {
    // Calculate personality based on answers
    let total = 0;
    quizAnswers.forEach(answer => {
        total += answer;
    });
    const personalityIndex = Math.floor((total / (quizAnswers.length * 4)) * 5);
    const personality = stylePersonalities[Math.min(personalityIndex, 4)];
    
    const quizContent = document.getElementById('quizContent');
    const quizActions = document.querySelector('.quiz-actions');
    const quizResults = document.getElementById('quizResults');
    const resultsCard = document.getElementById('resultsCard');
    
    quizContent.style.display = 'none';
    quizActions.style.display = 'none';
    quizResults.style.display = 'block';
    
    resultsCard.innerHTML = `
        <div class="results-title">${personality.name} ✨</div>
        <div class="results-description">${personality.description}</div>
    `;
    
    // Save personality to localStorage
    localStorage.setItem('userPersonality', personality.name);
}

// ========================================
// PROFILE FORM
// ========================================

function setupProfileForm() {
    const form = document.getElementById('userProfileForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            saveUserProfile();
        });
    }
    
    // Live preview updates
    document.getElementById('firstName')?.addEventListener('input', updateProfilePreview);
    document.getElementById('lastName')?.addEventListener('input', updateProfilePreview);
    document.getElementById('height')?.addEventListener('input', updateProfilePreview);
    document.getElementById('budgetRange')?.addEventListener('change', updateProfilePreview);
    
    document.querySelectorAll('input[name="bodyShape"]').forEach(input => {
        input.addEventListener('change', updateProfilePreview);
    });
    
    document.querySelectorAll('input[name="colors"]').forEach(input => {
        input.addEventListener('change', updateProfilePreview);
    });
}

function updateProfilePreview() {
    const firstName = document.getElementById('firstName')?.value || '';
    const lastName = document.getElementById('lastName')?.value || '';
    const height = document.getElementById('height')?.value || '';
    const budget = document.getElementById('budgetRange')?.value || '';
    const bodyShape = document.querySelector('input[name="bodyShape"]:checked')?.value || '';
    
    document.getElementById('previewName').textContent = firstName + ' ' + lastName || 'Not set';
    document.getElementById('previewHeight').textContent = height ? height + ' cm' : 'Not set';
    document.getElementById('previewBudget').textContent = budget || 'Not set';
    document.getElementById('previewShape').textContent = bodyShape || 'Not selected';
    
    // Update colors
    const selectedColors = Array.from(document.querySelectorAll('input[name="colors"]:checked'))
        .map(input => input.value)
        .map(color => `<span class="color-tag">${color}</span>`)
        .join('');
    
    document.getElementById('previewColorsList').innerHTML = selectedColors || 'None selected';
}

function saveUserProfile() {
    const profile = {
        firstName: document.getElementById('firstName')?.value || '',
        lastName: document.getElementById('lastName')?.value || '',
        bust: document.getElementById('bust')?.value || '',
        waist: document.getElementById('waist')?.value || '',
        hips: document.getElementById('hips')?.value || '',
        height: document.getElementById('height')?.value || '',
        inseam: document.getElementById('inseam')?.value || '',
        bodyShape: document.querySelector('input[name="bodyShape"]:checked')?.value || '',
        budgetRange: document.getElementById('budgetRange')?.value || '',
        colors: Array.from(document.querySelectorAll('input[name="colors"]:checked'))
            .map(input => input.value)
    };
    
    // Save to localStorage
    localStorage.setItem('userProfile', JSON.stringify(profile));
    
    // Show success message
    alert('Profile saved successfully! 🎉');
    
    // Update dashboard stats
    updateDashboardStats(profile);
}

function updateDashboardStats(profile) {
    const bodyShapeMap = {
        'hourglass': '⌛ Hourglass',
        'pear': '🍐 Pear',
        'apple': '● Apple',
        'triangle': '△ Triangle',
        'rectangle': '▭ Rectangle',
        'inverted-triangle': '▲ Inverted Triangle'
    };
    
    document.getElementById('statBodyShape').textContent = bodyShapeMap[profile.bodyShape] || 'Not set';
    document.getElementById('navUserName').textContent = profile.firstName ? `${profile.firstName}!` : 'Welcome!';
    document.getElementById('userNameDisplay').textContent = profile.firstName || 'Stylista';
}

// ========================================
// USER DATA LOADING
// ========================================

function loadUserData() {
    // Get user info from localStorage or API
    const userEmail = localStorage.getItem('userEmail');
    const userProfile = localStorage.getItem('userProfile');
    const userPersonality = localStorage.getItem('userPersonality');
    
    if (userEmail) {
        document.getElementById('navUserName').textContent = userEmail.split('@')[0] + '!';
        document.getElementById('userNameDisplay').textContent = userEmail.split('@')[0];
    }
    
    if (userProfile) {
        const profile = JSON.parse(userProfile);
        updateDashboardStats(profile);
        loadProfileFormData(profile);
    }
    
    if (userPersonality) {
        document.getElementById('statPersonality').textContent = userPersonality;
    }
    
    loadRecommendations();
    loadGallery();
    loadExperts();
}

function loadProfileFormData(profile) {
    document.getElementById('firstName').value = profile.firstName || '';
    document.getElementById('lastName').value = profile.lastName || '';
    document.getElementById('bust').value = profile.bust || '';
    document.getElementById('waist').value = profile.waist || '';
    document.getElementById('hips').value = profile.hips || '';
    document.getElementById('height').value = profile.height || '';
    document.getElementById('inseam').value = profile.inseam || '';
    document.getElementById('budgetRange').value = profile.budgetRange || '';
    
    if (profile.bodyShape) {
        document.querySelector(`input[value="${profile.bodyShape}"]`).checked = true;
    }
    
    if (profile.colors) {
        profile.colors.forEach(color => {
            document.querySelector(`input[value="${color}"]`).checked = true;
        });
    }
}

// ========================================
// RECOMMENDATIONS LOADING
// ========================================

function loadRecommendations() {
    const grid = document.getElementById('recommendationsGrid');
    const empty = document.getElementById('noRecommendations');
    
    // Sample recommendations data
    const recommendations = [
        {
            title: "Elegant Evening Set",
            occasion: "Evening",
            season: "Fall",
            description: "A sophisticated black dress with gold accessories",
            emoji: "👗"
        },
        {
            title: "Casual Weekend Look",
            occasion: "Weekend",
            season: "Spring",
            description: "Comfortable jeans paired with a flowing blouse",
            emoji: "👕"
        },
        {
            title: "Professional Work Outfit",
            occasion: "Work",
            season: "Winter",
            description: "Tailored blazer with classic trousers",
            emoji: "💼"
        },
        {
            title: "Summer Beach Style",
            occasion: "Casual",
            season: "Summer",
            description: "Light cotton dress with sun hat",
            emoji: "👒"
        },
        {
            title: "Bold Date Night",
            occasion: "Evening",
            season: "Fall",
            description: "Stunning red dress with statement jewelry",
            emoji: "💃"
        },
        {
            title: "Comfy Home Look",
            occasion: "Casual",
            season: "Winter",
            description: "Cozy sweater with soft leggings",
            emoji: "🏡"
        }
    ];
    
    if (recommendations.length > 0) {
        grid.style.display = 'grid';
        empty.style.display = 'none';
        
        grid.innerHTML = recommendations.map((rec, index) => `
            <div class="recommendation-card" data-id="${index}">
                <div class="rec-image">
                    ${rec.emoji}
                    <button class="rec-save-btn" onclick="saveRecommendation(${index})">♡</button>
                </div>
                <div class="rec-content">
                    <h4>${rec.title}</h4>
                    <span class="rec-occasion">${rec.occasion}</span>
                    <p class="rec-description">${rec.description}</p>
                    <div class="rec-meta">
                        <span class="rec-season">🗓️ ${rec.season}</span>
                        <span class="rec-rating">★★★★★</span>
                    </div>
                </div>
            </div>
        `).join('');
    } else {
        grid.style.display = 'none';
        empty.style.display = 'block';
    }
}

function saveRecommendation(index) {
    const btn = document.querySelector(`[data-id="${index}"] .rec-save-btn`);
    btn.classList.toggle('saved');
    btn.textContent = btn.classList.contains('saved') ? '❤️' : '♡';
}

// ========================================
// GALLERY LOADING
// ========================================

function loadGallery() {
    const grid = document.getElementById('galleryGrid');
    const empty = document.getElementById('noGallery');
    
    // Sample gallery data
    const gallery = [
        { name: "Hourglass Beauty", shape: "hourglass", emoji: "⌛" },
        { name: "Pear Perfect", shape: "pear", emoji: "🍐" },
        { name: "Apple Elegance", shape: "apple", emoji: "🎨" },
        { name: "Triangle Chic", shape: "triangle", emoji: "✨" },
        { name: "Rectangle Modern", shape: "rectangle", emoji: "🌟" },
        { name: "Inverted Style", shape: "inverted-triangle", emoji: "💎" }
    ];
    
    if (gallery.length > 0) {
        grid.style.display = 'grid';
        empty.style.display = 'none';
        
        grid.innerHTML = gallery.map((item, index) => `
            <div class="gallery-item" data-shape="${item.shape}">
                <div class="gallery-image">${item.emoji}</div>
                <div class="gallery-overlay">
                    <button class="btn btn-primary">View More</button>
                </div>
                <div class="gallery-info">
                    <h4>${item.name}</h4>
                </div>
            </div>
        `).join('');
    } else {
        grid.style.display = 'none';
        empty.style.display = 'block';
    }
}

// ========================================
// EXPERTS LOADING
// ========================================

function loadExperts() {
    const grid = document.getElementById('expertsGrid');
    const empty = document.getElementById('noExperts');
    
    // Sample experts data
    const experts = [
        {
            name: "Fashion Forward Boutique",
            type: "Retailer",
            icon: "🏬",
            description: "Specializing in trendy styles for all body shapes",
            contact: "info@fashionforward.com"
        },
        {
            name: "Elegant Tailoring Co.",
            type: "Tailor",
            icon: "✂️",
            description: "Expert alterations and custom tailoring services",
            contact: "+1-555-0101"
        },
        {
            name: "Style Guru Studios",
            type: "Stylist",
            icon: "💄",
            description: "Personal styling and wardrobe consultation",
            contact: "book@styleguru.com"
        },
        {
            name: "Luxury Designer Hub",
            type: "Designer",
            icon: "👗",
            description: "Exclusive designer pieces and custom creations",
            contact: "hello@luxurydesigner.com"
        }
    ];
    
    if (experts.length > 0) {
        grid.style.display = 'grid';
        empty.style.display = 'none';
        
        grid.innerHTML = experts.map((expert, index) => `
            <div class="expert-card">
                <div class="expert-icon">${expert.icon}</div>
                <h4>${expert.name}</h4>
                <span class="expert-type">${expert.type}</span>
                <p>${expert.description}</p>
                <div class="expert-contact">
                    <a href="mailto:${expert.contact}">${expert.contact}</a>
                </div>
            </div>
        `).join('');
    } else {
        grid.style.display = 'none';
        empty.style.display = 'block';
    }
}

// ========================================
// EVENT LISTENERS SETUP
// ========================================

function setupEventListeners() {
    // Filter implementations
    const searchInput = document.getElementById('filterSearch');
    if (searchInput) {
        searchInput.addEventListener('input', filterRecommendations);
    }
    
    const occasionFilter = document.getElementById('filterOccasion');
    if (occasionFilter) {
        occasionFilter.addEventListener('change', filterRecommendations);
    }
    
    const seasonFilter = document.getElementById('filterSeason');
    if (seasonFilter) {
        seasonFilter.addEventListener('change', filterRecommendations);
    }
}

function filterRecommendations() {
    // Implement filtering logic based on selected filters
    console.log('Filtering recommendations...');
}

// ========================================
// WARDROBE MANAGER FUNCTIONALITY
// ========================================

function setupWardrobeManager() {
    const uploadForm = document.getElementById('wardrobe-upload-form');
    const clothesUpload = document.getElementById('wardrobe-clothes-upload');
    const wardrobeGallery = document.getElementById('wardrobe-gallery');
    const outfitSuggestion = document.getElementById('wardrobe-outfit-suggestion');

    if (!uploadForm) return;

    // Load existing wardrobe from localStorage
    let wardrobe = JSON.parse(localStorage.getItem('ss_wardrobe') || '[]');
    displayWardrobe();

    // Handle form submission
    uploadForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleWardrobeUpload();
    });

    function handleWardrobeUpload() {
        const files = clothesUpload.files;
        if (files.length === 0) {
            alert('Please select at least one image to upload.');
            return;
        }

        // Process each file
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const item = {
                        id: Date.now() + Math.random(),
                        name: file.name,
                        image: e.target.result,
                        uploadDate: new Date().toISOString()
                    };
                    wardrobe.push(item);
                    saveWardrobe();
                    displayWardrobe();
                };
                reader.readAsDataURL(file);
            }
        });

        // Clear form
        uploadForm.reset();
        setTimeout(() => {
            alert('Clothes uploaded successfully!');
        }, 500);
    }

    function saveWardrobe() {
        try {
            localStorage.setItem('ss_wardrobe', JSON.stringify(wardrobe));
        } catch (e) {
            console.error('Failed to save wardrobe:', e);
            alert('Storage limit reached. Please delete some items.');
        }
    }

    function displayWardrobe() {
        if (!wardrobeGallery) return;

        if (wardrobe.length === 0) {
            wardrobeGallery.innerHTML = '<p style="text-align:center; color:#666; grid-column: 1/-1;">No clothes uploaded yet. Start by adding your wardrobe items above!</p>';
            if (outfitSuggestion) {
                outfitSuggestion.innerHTML = '<p style="text-align:center; color:#666;">Upload more items to get outfit suggestions!</p>';
            }
            return;
        }

        wardrobeGallery.innerHTML = '';
        wardrobe.forEach(item => {
            const div = document.createElement('div');
            div.style.cssText = 'background: white; border-radius: 10px; padding: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); text-align: center;';
            div.innerHTML = `
                <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 10px;">
                <p style="font-weight: 600; color: #333; margin: 10px 0; font-size: 0.9em; word-break: break-word;">${item.name}</p>
                <button onclick="deleteWardrobeItem('${item.id}')" style="background: #ff4444; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer; font-weight: 600; transition: all 0.3s;">Delete</button>
            `;
            wardrobeGallery.appendChild(div);
        });

        // Generate outfit suggestion
        generateOutfitSuggestion();
    }

    function generateOutfitSuggestion() {
        if (!outfitSuggestion) return;

        if (wardrobe.length < 2) {
            outfitSuggestion.innerHTML = '<p style="text-align:center; color:#666;">Upload more items to get outfit suggestions!</p>';
            return;
        }

        // Randomly select 2-3 items for suggestion
        const numItems = Math.min(3, wardrobe.length);
        const shuffled = [...wardrobe].sort(() => 0.5 - Math.random());
        const suggested = shuffled.slice(0, numItems);

        outfitSuggestion.innerHTML = '<h3 style="color: #1a237e; margin: 0 0 1rem 0;">Today\'s Outfit Suggestion</h3><div id="outfit-items" style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;"></div>';
        const outfitItems = document.getElementById('outfit-items');
        
        suggested.forEach(item => {
            const div = document.createElement('div');
            div.style.cssText = 'background: white; border-radius: 10px; padding: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); text-align: center; max-width: 200px;';
            div.innerHTML = `<img src="${item.image}" alt="${item.name}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 10px;"><p style="font-weight: 600; color: #333; font-size: 0.9em;">${item.name}</p>`;
            outfitItems.appendChild(div);
        });
    }

    // Global delete function
    window.deleteWardrobeItem = function(id) {
        if (confirm('Are you sure you want to delete this item?')) {
            wardrobe = wardrobe.filter(item => item.id != id);
            saveWardrobe();
            displayWardrobe();
        }
    };
}

// Initialize wardrobe manager when section is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupWardrobeManager();
    setupExpertsConnect();
});

// ========================================
// EXPERTS CONNECT FUNCTIONALITY
// ========================================

function setupExpertsConnect() {
    const searchBtn = document.getElementById('searchExpertsBtn');
    const locationInput = document.getElementById('filterLocation');
    const typeFilter = document.getElementById('filterExpertType');
    const expertsGrid = document.getElementById('expertsGrid');
    const noExpertsDiv = document.getElementById('noExperts');
    const mapPlaceholder = document.getElementById('mapPlaceholder');

    if (!searchBtn) return;

    // Sample expert data
    const sampleExperts = [
        {
            name: "Elegance Tailors",
            type: "tailor",
            location: "Accra, Ghana",
            icon: "📍",
            rating: 4.8,
            specialty: "Custom suits & dresses",
            contact: "+233 24 123 4567",
            address: "Osu, Accra"
        },
        {
            name: "Fashion Hub Boutique",
            type: "retailer",
            location: "Lagos, Nigeria",
            icon: "🏪",
            rating: 4.5,
            specialty: "African prints & modern wear",
            contact: "+234 80 123 4567",
            address: "Victoria Island, Lagos"
        },
        {
            name: "Adaeze Designs",
            type: "designer",
            location: "Accra, Ghana",
            icon: "✨",
            rating: 4.9,
            specialty: "Kente & contemporary fusion",
            contact: "+233 20 987 6543",
            address: "East Legon, Accra"
        },
        {
            name: "Style Maven Studio",
            type: "stylist",
            location: "Nairobi, Kenya",
            icon: "💇",
            rating: 4.7,
            specialty: "Personal styling & wardrobe consulting",
            contact: "+254 71 234 5678",
            address: "Westlands, Nairobi"
        },
        {
            name: "Perfect Fit Tailoring",
            type: "tailor",
            location: "Lagos, Nigeria",
            icon: "📍",
            rating: 4.6,
            specialty: "Alterations & bespoke clothing",
            contact: "+234 90 876 5432",
            address: "Lekki, Lagos"
        },
        {
            name: "Ankara Dreams",
            type: "retailer",
            location: "Accra, Ghana",
            icon: "🏪",
            rating: 4.8,
            specialty: "Ankara fabrics & ready-to-wear",
            contact: "+233 27 456 7890",
            address: "Tema, Accra"
        }
    ];

    searchBtn.addEventListener('click', function() {
        const location = locationInput.value.trim().toLowerCase();
        const type = typeFilter.value;

        if (!location) {
            alert('Please enter a location to search');
            return;
        }

        // Filter experts
        let filteredExperts = sampleExperts.filter(expert => {
            const matchesLocation = expert.location.toLowerCase().includes(location);
            const matchesType = !type || expert.type === type;
            return matchesLocation && matchesType;
        });

        displayExperts(filteredExperts);
        updateMap(location, filteredExperts);
    });

    function displayExperts(experts) {
        if (experts.length === 0) {
            expertsGrid.style.display = 'none';
            noExpertsDiv.style.display = 'block';
            return;
        }

        noExpertsDiv.style.display = 'none';
        expertsGrid.style.display = 'grid';
        expertsGrid.innerHTML = '';

        experts.forEach(expert => {
            const card = document.createElement('div');
            card.style.cssText = 'background: linear-gradient(135deg, #f3f8ff 0%, #fbeff5 100%); border-radius: 12px; padding: 1.5rem; border: 2px solid transparent; transition: all 0.3s ease; cursor: pointer;';
            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                    <span style="font-size: 2.5rem;">${expert.icon}</span>
                    <div style="background: linear-gradient(135deg, #ff6fa3 0%, #667eea 100%); color: white; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.85rem; font-weight: 700;">
                        ⭐ ${expert.rating}
                    </div>
                </div>
                <h4 style="color: #1a237e; margin: 0 0 0.5rem 0; font-size: 1.2rem;">${expert.name}</h4>
                <p style="color: #666; font-size: 0.9rem; margin: 0.3rem 0; font-style: italic;">${expert.specialty}</p>
                <div style="margin: 1rem 0; padding-top: 1rem; border-top: 1px solid rgba(0,0,0,0.1);">
                    <p style="color: #333; margin: 0.3rem 0; font-size: 0.9rem;"><strong>📍</strong> ${expert.address}</p>
                    <p style="color: #333; margin: 0.3rem 0; font-size: 0.9rem;"><strong>📞</strong> ${expert.contact}</p>
                    <p style="color: #667eea; margin: 0.3rem 0; font-size: 0.85rem; text-transform: capitalize;"><strong>Type:</strong> ${expert.type}</p>
                </div>
                <button style="width: 100%; padding: 0.8rem; background: linear-gradient(135deg, #ff6fa3 0%, #667eea 100%); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: transform 0.2s;">
                    Contact Now
                </button>
            `;

            // Hover effect
            card.addEventListener('mouseenter', () => {
                card.style.borderColor = '#ff6fa3';
                card.style.transform = 'translateY(-5px)';
                card.style.boxShadow = '0 10px 30px rgba(255, 111, 163, 0.2)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.borderColor = 'transparent';
                card.style.transform = 'translateY(0)';
                card.style.boxShadow = 'none';
            });

            expertsGrid.appendChild(card);
        });
    }

    function updateMap(location, experts) {
        if (!mapPlaceholder) return;

        mapPlaceholder.innerHTML = `
            <div style="width: 100%; height: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; flex-direction: column; color: white; padding: 2rem; text-align: center;">
                <div style="font-size: 5rem; margin-bottom: 1rem;">📍</div>
                <h3 style="margin: 0 0 1rem 0; font-size: 1.8rem;">Showing ${experts.length} experts in ${location}</h3>
                <p style="max-width: 500px; margin: 0 0 1.5rem 0; opacity: 0.9;">Map shows approximate locations of fashion experts. Scroll down to see detailed cards with contact information.</p>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; width: 100%; max-width: 600px;">
                    ${experts.map((expert, i) => `
                        <div style="background: rgba(255,255,255,0.2); padding: 1rem; border-radius: 10px; backdrop-filter: blur(10px);">
                            <div style="font-size: 2rem; margin-bottom: 0.5rem;">${expert.icon}</div>
                            <div style="font-weight: 600; font-size: 0.9rem;">${expert.name}</div>
                            <div style="font-size: 0.8rem; opacity: 0.9; margin-top: 0.3rem;">${expert.address}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
}
