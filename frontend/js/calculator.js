// Body Shape Calculator Script
// Collects measurements and determines body type

function clearResults() {
    document.getElementById('result').innerText = '';
    document.getElementById('recoText').innerText = '';
    document.getElementById('mediaPreview').innerHTML = '';
    const img = document.getElementById('avatarImage');
    if (img) {
        img.src = '';
        img.style.display = 'none';
    }
    try { localStorage.removeItem('bodyShape'); localStorage.removeItem('bodyData'); }
    catch (e) { /* ignore */ }
}

function calculateBodyShape() {
    const units = document.getElementById('units').value || 'in';
    const toInches = (v) => units === 'cm' ? (v * 0.393700787) : v;

    const shoulderRaw = parseFloat(document.getElementById('shoulder').value || 0);
    const bustRaw = parseFloat(document.getElementById('bust').value || 0);
    const waistRaw = parseFloat(document.getElementById('waist').value || 0);
    const hipRaw = parseFloat(document.getElementById('hip').value || 0);

    if (!shoulderRaw || !waistRaw || !hipRaw) {
        alert('Please enter shoulder, waist and hip measurements.');
        return;
    }

    const shoulder = toInches(shoulderRaw);
    const bust = bustRaw ? toInches(bustRaw) : null;
    const waist = toInches(waistRaw);
    const hip = toInches(hipRaw);

    // Helper thresholds (in inches)
    const closeDiff = 2; // inches
    const wideDiff = 3; // inches

    let shape = '';

    // Apply rules (order: Hourglass, Pear, Inverted Triangle, Rectangle, Apple)
    if ((Math.abs(shoulder - hip) <= closeDiff) && (waist <= 0.75 * shoulder)) {
        shape = 'Hourglass';
    } else if ((hip - shoulder) >= wideDiff && (waist <= 0.8 * hip)) {
        shape = 'Pear';
    } else if ((shoulder - hip) >= wideDiff) {
        shape = 'Inverted Triangle';
    } else if ((Math.abs(shoulder - hip) <= closeDiff) && (waist >= 0.8 * shoulder)) {
        shape = 'Rectangle';
    } else if ((waist >= shoulder * 0.95) || (waist >= hip * 0.95)) {
        shape = 'Apple';
    } else {
        // fallback - choose closest by shoulder/hip
        const diff = shoulder - hip;
        shape = Math.abs(diff) < 1 ? 'Rectangle' : (diff > 0 ? 'Inverted Triangle' : 'Pear');
    }

    // Display results
    const out = document.getElementById('result');
    out.innerText = `Detected shape: ${shape}`;

    // Simple recommendation mapping
    const recs = [];
    if (shape === 'Hourglass') recs.push('Fitted dresses and high-waist skirts enhance your hourglass figure. Emphasize the waist with belts.');
    if (shape === 'Pear') recs.push('Highlight shoulders and upper body with structured tops, boat necks, and statement necklaces.');
    if (shape === 'Inverted Triangle') recs.push('Balance shoulders with A-line skirts, wide-leg pants, and softer fabrics on top.');
    if (shape === 'Rectangle') recs.push('Create the illusion of curves with peplums, belts, and layered pieces. Try defined waistlines.');
    if (shape === 'Apple') recs.push('Choose V-necks, long cardigans, and empire waists to elongate and balance your torso.');

    let recoHtml = recs.map(r => `<span>${r}</span>`).join('');
    recoHtml += '<br><br><a href="style_showcase.html" class="btn btn-primary" style="margin-top: 15px;">View Style Showcase ✨</a>';
    document.getElementById('recoText').innerHTML = recoHtml;

    // Tailor suggestions by country
    const country = document.getElementById('country').value || '';
    const tailorEl = document.getElementById('tailorLink');
    if (country.trim()) {
        const q = encodeURIComponent('tailor near ' + country);
        tailorEl.innerHTML = `Tailor recommendations: <a href="https://www.google.com/maps/search/${q}" target="_blank">Search tailors in ${country}</a>`;
    } else {
        tailorEl.innerText = 'Add your country to get local tailor suggestions.';
    }

    // Save structured data for recommendations page
    const data = { shape, shoulder: shoulderRaw, bust: bustRaw, waist: waistRaw, hip: hipRaw, units, height: document.getElementById('height').value, weight: document.getElementById('weight').value, gender: document.getElementById('gender').value, country };
    try { localStorage.setItem('bodyShape', shape); localStorage.setItem('bodyData', JSON.stringify(data)); }
    catch (e) { console.warn('Could not save to localStorage', e); }

    // Display relevant image and update background
    displayBodyShapeImage(shape);
    updateFabricBackground(shape);

    // Show media previews if provided
    const imgUrl = document.getElementById('imgUrl').value;
    const videoUrl = document.getElementById('videoUrl').value;
    const media = document.getElementById('mediaPreview');
    media.innerHTML = '';
    if (imgUrl) {
        const img = document.createElement('img');
        img.src = imgUrl;
        img.alt = 'Preview image';
        img.style.maxWidth = '180px';
        img.style.display = 'block';
        img.style.margin = '6px 0';
        media.appendChild(img);
    }
    if (videoUrl) {
        const link = document.createElement('a');
        link.href = videoUrl;
        link.target = '_blank';
        link.innerText = 'Open video';
        media.appendChild(link);
    }
}

function displayBodyShapeImage(shape) {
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
        // Fallback for other shapes (Inverted Triangle, Rectangle, Apple, Diamond)
        'default': [
            '../images/GF.webp',
            '../images/GF_2.jpg',
            '../images/GF_2.webp',
            '../images/GF_3.webp',
            '../images/GF_4.avif',
            '../images/GF_6.webp',
            '../images/GF_8.jpg',
            '../images/GF_9.jpg',
            '../images/GF_10.jpg',
        ]
    };

    const shapeKey = imageMap[shape] ? shape : 'default';
    const images = imageMap[shapeKey];
    const randomIndex = Math.floor(Math.random() * images.length);
    const selectedImage = images[randomIndex];

    const imgEl = document.getElementById('avatarImage');
    if (imgEl) {
        imgEl.src = selectedImage;
        imgEl.style.display = 'block';
    }
}

function updateFabricBackground(shape) {
    const fabricMap = {
        'Hourglass': '../images/satin-blue.jpg',
        'Pear': '../images/velvet  fabric.jpg',
        'Inverted Triangle': '../images/homepage-image.jpg',
        'Rectangle': '../images/homepage-image.jpg',
        'Apple': '../images/homepage-image.jpg',
    };

    const fabricImage = fabricMap[shape] || '../images/homepage-image.jpg';
    const fabricEl = document.getElementById('fabric-background');
    if (fabricEl) {
        fabricEl.style.backgroundImage = `url(${fabricImage})`;
    }
}

