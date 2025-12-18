// Build simple recommendations based on stored body shape and personality
document.addEventListener('DOMContentLoaded', () => {
    const bodyShape = localStorage.getItem('bodyShape');
    const personality = localStorage.getItem('personality');

    const summaryEl = document.getElementById('summary');
    const recoEl = document.getElementById('reco');

    if (!summaryEl || !recoEl) return; // not on page

    if (!bodyShape && !personality) {
        summaryEl.innerText = 'No data found.';
        recoEl.innerHTML = '<p>Please complete the calculator and quiz to see recommendations.</p>';
        return;
    }

    summaryEl.innerHTML = `Body shape: <strong>${bodyShape || '—'}</strong><br>Personality: <strong>${personality || '—'}</strong>`;

    const recs = [];

    // recommendations by body shape (simple guidance)
    if (bodyShape) {
        if (bodyShape === 'Hourglass') {
            recs.push('<li>Emphasize waist with belts and fitted dresses.</li>');
        } else if (bodyShape === 'Pear Shape') {
            recs.push('<li>Highlight shoulders and upper body with structured tops.</li>');
        } else if (bodyShape === 'Inverted Triangle') {
            recs.push('<li>Balance shoulders with A-line skirts or wide-leg pants.</li>');
        } else {
            recs.push('<li>Try layering and tailored pieces to add shape.</li>');
        }
    }

    // recommendations by personality
    if (personality) {
        if (personality === 'Bold' || personality === 'Glam') {
            recs.push('<li>Choose statement pieces and bright colors.</li>');
        } else if (personality === 'Neutral' || personality === 'Minimal') {
            recs.push('<li>Stick to clean lines and neutral palettes for a timeless look.</li>');
        } else if (personality === 'Eclectic' || personality === 'Boho') {
            recs.push('<li>Mix patterns, textures, and layered accessories.</li>');
        } else if (personality === 'Structured' || personality === 'Fitted') {
            recs.push('<li>Go for tailored garments and defined silhouettes.</li>');
        } else {
            recs.push('<li>Explore looks that blend comfort with personality-driven accents.</li>');
        }
    }

    recoEl.innerHTML = recs.length ? `<ul>${recs.join('')}</ul>` : '<p>No specific recommendations available.</p>';

    // Display image gallery
    if (bodyShape) {
        displayImageGallery(bodyShape);
    }
});

function displayImageGallery(bodyShape) {
    const imageMap = {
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
        'Pear Shape': [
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
            '../images/GF_2.webp',
            '../images/GF_3.webp',
            '../images/GF_4.avif',
            '../images/GF_6.webp',
            '../images/GF_8.jpg',
            '../images/GF_9.jpg',
            '../images/GF_10.jpg',
            '../images/GF.webp',
        ],
        'Apple': [
            '../images/GF_4.avif',
            '../images/GF_6.webp',
            '../images/GF_8.jpg',
            '../images/GF_9.jpg',
            '../images/GF_10.jpg',
            '../images/GF.webp',
            '../images/GF_2.jpg',
            '../images/GF_3.webp',
        ],
        'Diamond': [
            '../images/GF_6.webp',
            '../images/GF_8.jpg',
            '../images/GF_9.jpg',
            '../images/GF_10.jpg',
            '../images/GF.webp',
            '../images/GF_2.webp',
            '../images/GF_3.webp',
            '../images/GF_4.avif',
        ],
        // General Fit for other shapes
        'General': [
            'GF.webp',
            'GF_2.jpg',
            'GF_2.webp',
            'GF_3.webp',
            'GF_4.avif',
            'GF_6.webp',
            'GF_8.jpg',
            'GF_9.jpg',
            'GF_10.jpg',
        ]
    };

    const galleryEl = document.getElementById('image-gallery');
    if (!galleryEl) return;

    let html = '';

    // Function to generate gallery for a shape
    const generateGallery = (shapeName, images) => {
        if (!images || images.length === 0) return '';
        let galleryHtml = `<div class="image-group"><h3>💕 ${shapeName} Styles ✨</h3><div class="image-grid">`;
        images.forEach(img => {
            galleryHtml += `<div class="image-item"><img src="../images/${img}" alt="${shapeName} style" loading="lazy"><p>${img.split('.')[0].replace(/_/g, ' ')}</p></div>`;
        });
        galleryHtml += `</div></div>`;
        return galleryHtml;
    };

    // Determine primary shape
    let primaryShape = bodyShape;
    let shapeImages = imageMap[bodyShape];
    
    // If exact match not found, try to find partial match
    if (!shapeImages) {
        if (bodyShape.includes('Pear')) {
            primaryShape = 'Pear Shape';
            shapeImages = imageMap['Pear Shape'];
        } else if (bodyShape.includes('Hourglass')) {
            primaryShape = 'Hourglass';
            shapeImages = imageMap['Hourglass'];
        } else if (bodyShape.includes('Inverted')) {
            primaryShape = 'Inverted Triangle';
            shapeImages = imageMap['Inverted Triangle'];
        } else if (bodyShape.includes('Rectangle')) {
            primaryShape = 'Rectangle';
            shapeImages = imageMap['Rectangle'];
        } else if (bodyShape.includes('Apple')) {
            primaryShape = 'Apple';
            shapeImages = imageMap['Apple'];
        } else if (bodyShape.includes('Diamond')) {
            primaryShape = 'Diamond';
            shapeImages = imageMap['Diamond'];
        } else {
            primaryShape = 'General';
            shapeImages = imageMap['General'];
        }
    }

    // Display the primary shape's images
    html += generateGallery(primaryShape + ' (Your Perfect Match)', shapeImages);

    // Display general styles as well
    if (primaryShape !== 'General') {
        html += generateGallery('More Style Inspiration', imageMap['General'].slice(0, 6));
    }

    galleryEl.innerHTML = html;
}
