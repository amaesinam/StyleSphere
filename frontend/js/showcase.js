// Style Showcase Carousel Script
// Displays flowing images of body shapes with different people and styling ideas

// Image collections for each body shape
const shapeImageMap = {
    'Hourglass': [
        '../images/HG_Option_1.png',
        '../images/HG_Option_2.avif',
        '../images/HG_Option_3.jpg',
        '../images/HG_Option_4.webp',
        '../images/HG_Option_5.webp',
        '../images/HG_Option_6.jpg',
        '../images/HG_Option_7.jpg',
        '../images/HG_Option_8.jpg',
        '../images/HG_Option_9.jpg',
        '../images/HG_Option_10.webp',
        '../images/HG_Option_11.jpeg',
        '../images/HG_Option_12.webp',
    ],
    'Pear': [
        '../images/PS_01.jpg',
        '../images/PS_02.webp',
        '../images/PS_03.jpg',
        '../images/PS_04.jpg',
        '../images/PS_05.jpg',
        '../images/PS_06.webp',
        '../images/PS_07.avif',
        '../images/PS_08.webp',
        '../images/PS_09.webp',
        '../images/PS_10.jpg',
    ],
    'Inverted Triangle': [
        '../images/GF.webp',
        '../images/GF_2.jpg',
        '../images/GF_3.webp',
        '../images/GF_4.avif',
        '../images/GF_6.webp',
        '../images/GF_8.jpg',
        '../images/GF_9.jpg',
        '../images/GF_10.jpg',
    ],
    'Rectangle': [
        '../images/GF.webp',
        '../images/GF_2.webp',
        '../images/GF_3.webp',
        '../images/GF_4.avif',
        '../images/GF_6.webp',
        '../images/GF_8.jpg',
    ],
    'Apple': [
        '../images/GF_2.jpg',
        '../images/GF_3.webp',
        '../images/GF_4.avif',
        '../images/GF_6.webp',
        '../images/GF_8.jpg',
        '../images/GF_9.jpg',
    ]
};

// Styling tips for each body shape
const styleTips = {
    'Hourglass': [
        {
            title: 'Emphasize the Waist',
            description: 'Wear belts, cinched dresses, and fitted silhouettes to highlight your natural curves.'
        },
        {
            title: 'Bodycon & Fit',
            description: 'Form-fitting clothes beautifully showcase your balanced proportions and curves.'
        },
        {
            title: 'Statement Pieces',
            description: 'Go bold! Your balanced shape can carry dramatic pieces and bold colors.'
        },
        {
            title: 'High-Waist Details',
            description: 'High-waisted skirts and pants emphasize your smallest point and beautiful curves.'
        }
    ],
    'Pear': [
        {
            title: 'Highlight Shoulders',
            description: 'Use boat necks, off-shoulder tops, and statement necklaces to draw attention upward.'
        },
        {
            title: 'Structured Tops',
            description: 'Choose tops with texture, patterns, or embellishments to balance your proportions.'
        },
        {
            title: 'A-Line Bottoms',
            description: 'Flowy skirts and A-line silhouettes balance wider hips beautifully.'
        },
        {
            title: 'Darker Bottoms',
            description: 'Darker colors on the bottom create a slimming effect while keeping the focus above.'
        }
    ],
    'Inverted Triangle': [
        {
            title: 'Balance with Bottoms',
            description: 'Wear A-line skirts and wide-leg pants to balance your broader shoulders.'
        },
        {
            title: 'Soft Textures',
            description: 'Use softer fabrics on top to create a more relaxed, proportional silhouette.'
        },
        {
            title: 'V-Necks & Verticals',
            description: 'V-necklines and vertical stripes elongate and narrow the upper body.'
        },
        {
            title: 'Statement Bottoms',
            description: 'Draw attention to your lower half with patterns, colors, and interesting details.'
        }
    ],
    'Rectangle': [
        {
            title: 'Create Definition',
            description: 'Use belts, peplums, and layering to add dimension and highlight the waist.'
        },
        {
            title: 'Horizontal Details',
            description: 'Horizontal stripes and ruffles add volume and visual curves to your straight shape.'
        },
        {
            title: 'Defined Waistlines',
            description: 'Empire waists, wrap dresses, and fitted pieces create the illusion of curves.'
        },
        {
            title: 'Layering & Texture',
            description: 'Build visual interest with layered pieces and varied textures.'
        }
    ],
    'Apple': [
        {
            title: 'V-Necks & Elongation',
            description: 'V-necklines draw the eye downward and create a lengthening effect.'
        },
        {
            title: 'Long Cardigans',
            description: 'Flowing cardigans hide the midsection while creating elegant vertical lines.'
        },
        {
            title: 'Empire Waists',
            description: 'Empire waist styles balance your torso and create a flattering silhouette.'
        },
        {
            title: 'Lighter Bottoms',
            description: 'Lighter colors on legs draw attention away from the midsection.'
        }
    ]
};

// Carousel state
let currentIndex = 0;
let images = [];
let isAutoPlaying = false;
let autoPlayInterval;
let bodyShape = '';

// Initialize carousel on page load
document.addEventListener('DOMContentLoaded', initializeShowcase);

function initializeShowcase() {
    // Get body shape from localStorage
    bodyShape = localStorage.getItem('bodyShape') || '';

    console.log('Body Shape from localStorage:', bodyShape);

    if (!bodyShape) {
        // Default to Hourglass if no body shape is stored
        bodyShape = 'Hourglass';
        console.log('No body shape found, defaulting to:', bodyShape);
    }

    // Get images for the body shape
    images = shapeImageMap[bodyShape] || shapeImageMap['Hourglass'];
    
    console.log('Images to display:', images);

    // Update page title and description
    updatePageInfo();

    // Build carousel
    buildCarousel();

    // Setup event listeners
    setupEventListeners();

    // Display style tips
    displayStyleTips();

    // Auto-play carousel
    autoPlayCarousel();
}

function showNoDataMessage() {
    const track = document.getElementById('carouselTrack');
    const container = document.querySelector('.carousel-container');
    
    if (container) {
        container.innerHTML = '<p style="text-align: center; color: #999; font-size: 1.1em;">No data found. Please complete the <a href="body_calculator.html">Body Shape Calculator</a> first.</p>';
    }

    const controlsBtn = document.getElementById('playBtn');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    
    if (controlsBtn) controlsBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = true;
    if (prevBtn) prevBtn.disabled = true;
}

function updatePageInfo() {
    const title = document.getElementById('showcase-title');
    const description = document.getElementById('showcase-description');

    if (title) {
        title.textContent = `${bodyShape} Body Shape Styles`;
    }

    if (description) {
        description.textContent = `Beautiful styling inspiration for your ${bodyShape} body shape - high-resolution images with diverse models`;
    }
}

function buildCarousel() {
    const track = document.getElementById('carouselTrack');
    const indicators = document.getElementById('indicators');

    if (!track || !indicators) return;

    track.innerHTML = '';
    indicators.innerHTML = '';

    images.forEach((image, index) => {
        // Create slide
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        slide.id = `slide-${index}`;

        const img = document.createElement('img');
        img.src = image;
        img.alt = `${bodyShape} style ${index + 1}`;
        img.loading = 'eager';
        
        console.log('Attempting to load image:', image);
        
        // Add error handling for images
        img.onerror = function() {
            console.error('Failed to load image:', image);
            console.error('Current page location:', window.location.href);
            console.error('Image element src:', this.src);
            this.style.display = 'none';
            slide.innerHTML = '<p style="color: #999;">Image failed to load</p>';
        };
        
        img.onload = function() {
            console.log('Successfully loaded image:', image);
        };

        slide.appendChild(img);
        track.appendChild(slide);

        // Create indicator
        const indicator = document.createElement('button');
        indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
        indicator.setAttribute('aria-label', `Go to slide ${index + 1}`);
        indicator.addEventListener('click', () => goToSlide(index));

        indicators.appendChild(indicator);
    });
}

function setupEventListeners() {
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (playBtn) playBtn.addEventListener('click', startAutoPlay);
    if (pauseBtn) pauseBtn.addEventListener('click', stopAutoPlay);
}

function updateCarouselPosition() {
    const track = document.getElementById('carouselTrack');
    if (!track) return;

    // Scroll to the current slide
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Update indicators
    updateIndicators();
}

function updateIndicators() {
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        if (index === currentIndex) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % images.length;
    updateCarouselPosition();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateCarouselPosition();
}

function goToSlide(index) {
    currentIndex = index;
    updateCarouselPosition();
}

function autoPlayCarousel() {
    startAutoPlay();
}

function startAutoPlay() {
    if (isAutoPlaying) return;

    isAutoPlaying = true;

    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');

    if (playBtn) playBtn.classList.add('hidden');
    if (pauseBtn) pauseBtn.classList.remove('hidden');

    autoPlayInterval = setInterval(() => {
        nextSlide();
    }, 4000); // Change image every 4 seconds
}

function stopAutoPlay() {
    isAutoPlaying = false;

    clearInterval(autoPlayInterval);

    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');

    if (playBtn) playBtn.classList.remove('hidden');
    if (pauseBtn) pauseBtn.classList.add('hidden');
}

function displayStyleTips() {
    const tipsContent = document.getElementById('tips-content');
    if (!tipsContent) return;

    const tips = styleTips[bodyShape] || styleTips['Hourglass'];

    tipsContent.innerHTML = tips.map(tip => `
        <div class="tip-card">
            <h4>${tip.title}</h4>
            <p>${tip.description}</p>
        </div>
    `).join('');
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevSlide();
        stopAutoPlay();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
        stopAutoPlay();
    }
});
