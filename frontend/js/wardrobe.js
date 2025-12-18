// Wardrobe Manager JavaScript
// Handles file uploads, wardrobe display, and outfit suggestions

document.addEventListener('DOMContentLoaded', function() {
    const uploadForm = document.getElementById('upload-form');
    const clothesUpload = document.getElementById('clothes-upload');
    const wardrobeGallery = document.getElementById('wardrobe-gallery');
    const outfitSuggestion = document.getElementById('outfit-suggestion');

    // Load existing wardrobe from localStorage
    let wardrobe = JSON.parse(localStorage.getItem('ss_wardrobe') || '[]');
    displayWardrobe();

    // Handle form submission
    if (uploadForm) {
        uploadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleUpload();
        });
    }

    function handleUpload() {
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
        alert('Clothes uploaded successfully!');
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
        if (wardrobe.length === 0) {
            wardrobeGallery.innerHTML = '<p style="text-align:center; color:#666;">No clothes uploaded yet. Start by adding your wardrobe items above!</p>';
            return;
        }

        wardrobeGallery.innerHTML = '';
        wardrobe.forEach(item => {
            const div = document.createElement('div');
            div.className = 'wardrobe-item';
            div.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <p>${item.name}</p>
                <button onclick="deleteItem('${item.id}')" class="btn-delete">Delete</button>
            `;
            wardrobeGallery.appendChild(div);
        });

        // Generate outfit suggestion
        generateOutfitSuggestion();
    }

    function generateOutfitSuggestion() {
        if (wardrobe.length < 2) {
            outfitSuggestion.innerHTML = '<p style="text-align:center; color:#666;">Upload more items to get outfit suggestions!</p>';
            return;
        }

        // Randomly select 2-3 items for suggestion
        const numItems = Math.min(3, wardrobe.length);
        const shuffled = [...wardrobe].sort(() => 0.5 - Math.random());
        const suggested = shuffled.slice(0, numItems);

        outfitSuggestion.innerHTML = '<h3>Today\'s Outfit Suggestion</h3><div class="outfit-items"></div>';
        const outfitItems = outfitSuggestion.querySelector('.outfit-items');
        
        suggested.forEach(item => {
            const div = document.createElement('div');
            div.className = 'outfit-item';
            div.innerHTML = `<img src="${item.image}" alt="${item.name}"><p>${item.name}</p>`;
            outfitItems.appendChild(div);
        });
    }

    // Global delete function
    window.deleteItem = function(id) {
        if (confirm('Are you sure you want to delete this item?')) {
            wardrobe = wardrobe.filter(item => item.id != id);
            saveWardrobe();
            displayWardrobe();
        }
    };
});

// Add CSS styles dynamically
const style = document.createElement('style');
style.textContent = `
    #wardrobe-gallery {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 20px;
        margin-top: 20px;
    }
    .wardrobe-item {
        background: white;
        border-radius: 10px;
        padding: 15px;
        box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        text-align: center;
    }
    .wardrobe-item img {
        width: 100%;
        height: 200px;
        object-fit: cover;
        border-radius: 8px;
        margin-bottom: 10px;
    }
    .wardrobe-item p {
        font-weight: 600;
        color: #333;
        margin: 10px 0;
        font-size: 0.9em;
        word-break: break-word;
    }
    .btn-delete {
        background: #ff4444;
        color: white;
        border: none;
        padding: 8px 15px;
        border-radius: 5px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s;
    }
    .btn-delete:hover {
        background: #cc0000;
        transform: translateY(-2px);
    }
    .outfit-items {
        display: flex;
        gap: 20px;
        justify-content: center;
        flex-wrap: wrap;
        margin-top: 20px;
    }
    .outfit-item {
        background: white;
        border-radius: 10px;
        padding: 15px;
        box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        text-align: center;
        max-width: 200px;
    }
    .outfit-item img {
        width: 100%;
        height: 200px;
        object-fit: cover;
        border-radius: 8px;
        margin-bottom: 10px;
    }
    .outfit-item p {
        font-weight: 600;
        color: #333;
        font-size: 0.9em;
    }
`;
document.head.appendChild(style);
