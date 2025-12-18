-- ===== StyleSphere Complete Database Schema =====
-- Created for full website functionality with MySQL
-- Includes users, body shapes, style preferences, recommendations, and more

-- Create database
CREATE DATABASE IF NOT EXISTS webtech_2025A_victoria_nyonator;
USE webtech_2025A_victoria_nyonator;

-- ===== Users Table =====
CREATE TABLE IF NOT EXISTS users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    profile_image VARCHAR(255),
    bio TEXT,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    INDEX idx_email (email),
    INDEX idx_username (username)
);

-- ===== Body Shapes Table =====
CREATE TABLE IF NOT EXISTS body_shapes (
    shape_id INT PRIMARY KEY AUTO_INCREMENT,
    shape_name VARCHAR(50) UNIQUE NOT NULL,
    shape_emoji VARCHAR(10),
    description TEXT,
    characteristics TEXT,
    flattering_styles TEXT,
    avoid_styles TEXT,
    icon_image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===== Style Personalities Table =====
CREATE TABLE IF NOT EXISTS style_personalities (
    personality_id INT PRIMARY KEY AUTO_INCREMENT,
    personality_name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    color_preferences TEXT,
    fabric_preferences TEXT,
    silhouette_preferences TEXT,
    icon_emoji VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===== User Profiles Table =====
CREATE TABLE IF NOT EXISTS user_profiles (
    profile_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    body_shape_id INT,
    style_personality_id INT,
    height_cm INT,
    weight_kg INT,
    skin_tone VARCHAR(50),
    hair_color VARCHAR(50),
    preferred_colors JSON,
    budget_range VARCHAR(50),
    size_chart JSON,
    preferences_completed BOOLEAN DEFAULT FALSE,
    completed_at TIMESTAMP NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (body_shape_id) REFERENCES body_shapes(shape_id),
    FOREIGN KEY (style_personality_id) REFERENCES style_personalities(personality_id),
    UNIQUE KEY unique_user (user_id)
);

-- ===== Measurements Table =====
CREATE TABLE IF NOT EXISTS measurements (
    measurement_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    bust_cm DECIMAL(5,2),
    waist_cm DECIMAL(5,2),
    hips_cm DECIMAL(5,2),
    inseam_cm DECIMAL(5,2),
    shoulder_width_cm DECIMAL(5,2),
    arm_length_cm DECIMAL(5,2),
    chest_cm DECIMAL(5,2),
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_user (user_id)
);

-- ===== Retailers Table =====
CREATE TABLE IF NOT EXISTS retailers (
    retailer_id INT PRIMARY KEY AUTO_INCREMENT,
    retailer_name VARCHAR(100) NOT NULL,
    retailer_type VARCHAR(50),
    email VARCHAR(100),
    phone VARCHAR(20),
    website VARCHAR(255),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(50),
    postal_code VARCHAR(20),
    country VARCHAR(100),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    specializes_in JSON,
    body_shapes_focused JSON,
    logo_image VARCHAR(255),
    rating DECIMAL(3,2),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_city (city),
    INDEX idx_body_shapes (specializes_in(50))
);

-- ===== Designer/Influencers Table =====
CREATE TABLE IF NOT EXISTS designers_influencers (
    designer_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    type ENUM('designer', 'influencer', 'stylist') NOT NULL,
    bio TEXT,
    specializes_in JSON,
    body_shapes_focus JSON,
    social_media JSON,
    email VARCHAR(100),
    phone VARCHAR(20),
    portfolio_url VARCHAR(255),
    profile_image VARCHAR(255),
    rating DECIMAL(3,2),
    followers_count INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_type (type)
);

-- ===== Outfit Recommendations Table =====
CREATE TABLE IF NOT EXISTS outfit_recommendations (
    recommendation_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    body_shape_id INT NOT NULL,
    style_personality_id INT NOT NULL,
    outfit_name VARCHAR(100),
    outfit_description TEXT,
    top_type VARCHAR(50),
    bottom_type VARCHAR(50),
    shoe_type VARCHAR(50),
    accessories JSON,
    colors_used JSON,
    occasion VARCHAR(100),
    season VARCHAR(50),
    confidence_score DECIMAL(3,2),
    user_rating INT,
    user_feedback TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (body_shape_id) REFERENCES body_shapes(shape_id),
    FOREIGN KEY (style_personality_id) REFERENCES style_personalities(personality_id),
    INDEX idx_user (user_id),
    INDEX idx_body_shape (body_shape_id)
);

-- ===== Style Gallery Table =====
CREATE TABLE IF NOT EXISTS style_gallery (
    gallery_id INT PRIMARY KEY AUTO_INCREMENT,
    body_shape_id INT NOT NULL,
    style_personality_id INT,
    image_url VARCHAR(255) NOT NULL,
    model_name VARCHAR(100),
    outfit_description TEXT,
    outfit_details JSON,
    featured BOOLEAN DEFAULT FALSE,
    rating DECIMAL(3,2),
    view_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (body_shape_id) REFERENCES body_shapes(shape_id),
    FOREIGN KEY (style_personality_id) REFERENCES style_personalities(personality_id),
    INDEX idx_body_shape (body_shape_id),
    INDEX idx_personality (style_personality_id)
);

-- ===== Cultural Styles Table =====
CREATE TABLE IF NOT EXISTS cultural_styles (
    cultural_style_id INT PRIMARY KEY AUTO_INCREMENT,
    culture_name VARCHAR(100) NOT NULL,
    region VARCHAR(100),
    description TEXT,
    traditional_garments JSON,
    modern_fusion_tips TEXT,
    color_significance JSON,
    fabric_preferences TEXT,
    occasion_wear JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_culture (culture_name)
);

-- ===== User Favorites Table =====
CREATE TABLE IF NOT EXISTS user_favorites (
    favorite_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    outfit_recommendation_id INT,
    gallery_image_id INT,
    retailer_id INT,
    designer_id INT,
    favorite_type ENUM('outfit', 'gallery', 'retailer', 'designer') NOT NULL,
    saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (outfit_recommendation_id) REFERENCES outfit_recommendations(recommendation_id) ON DELETE CASCADE,
    FOREIGN KEY (gallery_image_id) REFERENCES style_gallery(gallery_id) ON DELETE CASCADE,
    FOREIGN KEY (retailer_id) REFERENCES retailers(retailer_id) ON DELETE CASCADE,
    FOREIGN KEY (designer_id) REFERENCES designers_influencers(designer_id) ON DELETE CASCADE,
    INDEX idx_user_type (user_id, favorite_type)
);

-- ===== Quiz Responses Table =====
CREATE TABLE IF NOT EXISTS quiz_responses (
    quiz_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    question_id INT,
    question_text VARCHAR(255),
    answer_text TEXT,
    answer_score INT,
    quiz_type VARCHAR(50),
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_quiz_type (quiz_type)
);

-- ===== Contact Messages Table =====
CREATE TABLE IF NOT EXISTS contact_messages (
    message_id INT PRIMARY KEY AUTO_INCREMENT,
    sender_name VARCHAR(100),
    sender_email VARCHAR(100),
    subject VARCHAR(200),
    message TEXT NOT NULL,
    message_type VARCHAR(50),
    phone VARCHAR(20),
    status ENUM('unread', 'read', 'responded') DEFAULT 'unread',
    response_text TEXT,
    responded_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_email (sender_email)
);

-- ===== Newsletter Subscriptions Table =====
CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
    subscription_id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(100) UNIQUE NOT NULL,
    first_name VARCHAR(100),
    body_shape_preference VARCHAR(50),
    style_personality_preference VARCHAR(50),
    frequency VARCHAR(50) DEFAULT 'weekly',
    is_subscribed BOOLEAN DEFAULT TRUE,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    unsubscribed_at TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_subscribed (is_subscribed)
);

-- ===== Admin Users Table =====
CREATE TABLE IF NOT EXISTS admin_users (
    admin_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    admin_role VARCHAR(50),
    permissions JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    UNIQUE KEY unique_admin (user_id)
);

-- ===== Activity Log Table =====
CREATE TABLE IF NOT EXISTS activity_log (
    log_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    activity_type VARCHAR(100),
    activity_description TEXT,
    ip_address VARCHAR(45),
    user_agent VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL,
    INDEX idx_user (user_id),
    INDEX idx_activity_type (activity_type),
    INDEX idx_created_at (created_at)
);

-- ===== Insert Default Body Shapes =====
INSERT IGNORE INTO body_shapes (shape_name, shape_emoji, description, characteristics, flattering_styles, avoid_styles) VALUES
('Hourglass', '⌛', 'Balanced proportions with curvy features', 'Equal bust and hip width, defined waist', 'Fitted styles, wrap dresses, belted items, midi skirts', 'Oversized, shapeless, straight cuts'),
('Pear', '🍐', 'Wider hips and thighs with smaller bust', 'Narrower shoulders, fuller hips and thighs', 'A-line skirts, flared pants, darker bottoms, detailed tops', 'Tight bottoms, horizontal stripes on lower body'),
('Triangle', '△', 'Wider shoulders and smaller hips', 'Broad shoulders, narrow hips, athletic build', 'A-line bottoms, wide-leg pants, solid colors on top', 'Bulky tops, horizontal stripes on shoulders'),
('Rectangle', '▭', 'Straight silhouette with minimal curves', 'Even proportions, minimal definition', 'Peplum tops, ruffles, layers, belted styles', 'Tight fitting, simple styles'),
('Apple', '●', 'Fuller midsection with slimmer legs', 'Wider torso, fuller belly area, slimmer hips', 'Wrap dresses, A-line tops, long cardigans, dark colors on torso', 'Tight waists, horizontal stripes on chest'),
('Inverted Triangle', '▲', 'Broader shoulders with narrower hips', 'Wide shoulders, narrow waist and hips', 'Wide-leg pants, A-line skirts, detailed bottoms', 'Bulky shoulders, horizontal stripes on top');

-- ===== Insert Default Style Personalities =====
INSERT IGNORE INTO style_personalities (personality_name, description, color_preferences, fabric_preferences, silhouette_preferences) VALUES
('Bold', 'Confident, vibrant, loves attention-grabbing pieces', 'Bright colors, jewel tones, contrasts', 'Leather, silk, satin, metallic', 'Statement pieces, structured, eye-catching'),
('Classic', 'Timeless, elegant, prefers quality over trends', 'Neutral colors, black, white, navy, burgundy', 'Cotton, linen, wool, cashmere', 'Fitted, tailored, simple, elegant'),
('Minimal', 'Clean lines, simplicity, functional fashion', 'Neutral, earth tones, black, white, gray', 'Natural fibers, cotton, linen', 'Simple, sleek, uncluttered'),
('Boho', 'Free-spirited, eclectic, nature-inspired', 'Earth tones, warm colors, jewel tones', 'Linen, cotton, suede, leather', 'Flowy, layered, relaxed, asymmetrical'),
('Eclectic', 'Artistic, creative, mixes different styles', 'Any color combination, artistic', 'Mixed textures, varied fabrics', 'Layered, mixed patterns, unique, personalized');

-- ===== Insert Sample Retailers =====
INSERT IGNORE INTO retailers (retailer_name, retailer_type, email, phone, website, city, state, country, specializes_in, body_shapes_focused, rating, description) VALUES
('Curves & Co', 'Boutique', 'info@curvesco.com', '+1-555-0101', 'www.curvesco.com', 'New York', 'NY', 'USA', '["plus-size", "hourglass", "pear"]', '["Pear", "Apple", "Hourglass"]', 4.8, 'Specializes in flattering styles for curvy figures'),
('Petite Styles', 'Department Store', 'hello@petitestyles.com', '+1-555-0102', 'www.petitestyles.com', 'Los Angeles', 'CA', 'USA', '["petite", "sizes-0-4"]', '["Rectangle", "Triangle"]', 4.5, 'Perfect fits for petite women'),
('Tall & Graceful', 'Online', 'support@tallandgraceful.com', '+1-555-0103', 'www.tallandgraceful.com', 'Chicago', 'IL', 'USA', '["tall", "long-inseams"]', '["Triangle", "Inverted Triangle"]', 4.6, 'Lengths designed for tall frames'),
('Eco Fashion Hub', 'Sustainable', 'info@ecofashionhub.com', '+1-555-0104', 'www.ecofashionhub.com', 'Portland', 'OR', 'USA', '["sustainable", "eco-friendly", "ethical"]', '["Hourglass", "Pear", "Apple", "Rectangle", "Triangle", "Inverted Triangle"]', 4.7, 'Sustainable fashion for all body types');

-- ===== Insert Sample Designers/Influencers =====
INSERT IGNORE INTO designers_influencers (name, type, bio, specializes_in, body_shapes_focus, social_media, email, phone, rating, followers_count) VALUES
('Sarah Chen', 'stylist', 'Expert in styling for pear-shaped bodies', '["casual", "professional", "evening wear"]', '["Pear", "Apple"]', '{"instagram": "@sarahchenStylist", "tiktok": "@sarahstyles"}', 'sarah@styleexp.com', '+1-555-0201', 4.9, 250000),
('Marcus Williams', 'influencer', 'Fashion content creator focusing on body positivity', '["all-sizes", "sustainable-fashion"]', '["Hourglass", "Pear", "Apple"]', '{"instagram": "@marcusfashion", "youtube": "MarcusFashionTV"}', 'marcus@fashion.com', '+1-555-0202', 4.7, 180000),
('Elena Rodriguez', 'designer', 'Design custom pieces for all body shapes', '["custom-design", "ready-to-wear"]', '["Hourglass", "Rectangle", "Triangle", "Inverted Triangle", "Apple", "Pear"]', '{"instagram": "@elenadesigns", "website": "www.elenadesigns.com"}', 'elena@design.com', '+1-555-0203', 4.8, 95000);

-- ===== Insert Sample Cultural Styles =====
INSERT INTO cultural_styles (culture_name, region, description, traditional_garments, modern_fusion_tips, color_significance) VALUES
('Indian', 'South Asia', 'Rich fabrics, intricate embroidery, vibrant colors', '["sari", "lehenga", "salwar-kameez", "dupatta"]', 'Mix traditional embroidery with modern silhouettes, wear sarees over pants, modernize with contemporary fabrics', '{"red": "auspicious, wedding", "gold": "prosperity", "white": "purity"}'),
('African', 'Africa', 'Bold patterns, bright colors, cultural heritage', '["dashiki", "kente", "ankara-prints", "boubou"]', 'Combine traditional prints with western silhouettes, mix patterns confidently, layer modern pieces', '{"gold": "wealth", "red": "power", "blue": "harmony"}'),
('Latin', 'Latin America', 'Vibrant colors, flowing fabrics, celebration of curves', '["huipil", "rebozo", "pollera", "vestido-de-novia"]', 'Embrace bold colors and patterns, play with ruffles and volume, celebrate the body', '{"red": "passion", "turquoise": "protection", "gold": "celebration"}'),
('Asian', 'East/Southeast Asia', 'Elegant simplicity, structured silhouettes, minimalist approach', '["kimono", "hanbok", "ao-dai", "cheongsam"]', 'Mix traditional structured pieces with modern basics, maintain the elegant simplicity, elevate with quality fabrics', '{"red": "luck", "gold": "prosperity", "white": "purity"}'),
('Mediterranean', 'Southern Europe', 'Light fabrics, neutral palettes, timeless elegance', '["toga-inspired", "wrap-dresses", "linen-ensembles"]', 'Stick to natural fibers, embrace neutral tones, focus on quality and fit, add gold jewelry', '{"white": "elegance", "navy": "sophistication", "gold": "luxury"}');

-- ===== Create Indexes for Performance =====
CREATE INDEX idx_user_body_shape ON user_profiles(body_shape_id);
CREATE INDEX idx_user_style_personality ON user_profiles(style_personality_id);
CREATE INDEX idx_recommendation_user ON outfit_recommendations(user_id);
CREATE INDEX idx_gallery_body_shape ON style_gallery(body_shape_id);
CREATE INDEX idx_favorites_user ON user_favorites(user_id);
CREATE INDEX idx_activity_timestamp ON activity_log(created_at);

-- ===== Create Views for Common Queries =====
CREATE OR REPLACE VIEW user_complete_profiles AS
SELECT 
    u.user_id,
    u.username,
    u.email,
    u.first_name,
    u.last_name,
    up.body_shape_id,
    bs.shape_name,
    up.style_personality_id,
    sp.personality_name,
    up.height_cm,
    up.weight_kg,
    up.skin_tone,
    up.hair_color,
    u.created_at,
    up.preferences_completed
FROM users u
LEFT JOIN user_profiles up ON u.user_id = up.user_id
LEFT JOIN body_shapes bs ON up.body_shape_id = bs.shape_id
LEFT JOIN style_personalities sp ON up.style_personality_id = sp.personality_id;

CREATE OR REPLACE VIEW body_shape_statistics AS
SELECT 
    bs.shape_name,
    COUNT(DISTINCT up.user_id) as user_count,
    COUNT(DISTINCT sg.gallery_id) as gallery_images,
    AVG(sg.rating) as avg_gallery_rating
FROM body_shapes bs
LEFT JOIN user_profiles up ON bs.shape_id = up.body_shape_id
LEFT JOIN style_gallery sg ON bs.shape_id = sg.body_shape_id
GROUP BY bs.shape_id, bs.shape_name;

CREATE OR REPLACE VIEW retailer_body_shape_matches AS
SELECT 
    r.retailer_id,
    r.retailer_name,
    bs.shape_name,
    r.rating
FROM retailers r
CROSS JOIN body_shapes bs
WHERE JSON_SEARCH(r.body_shapes_focused, 'one', bs.shape_name) IS NOT NULL
ORDER BY r.retailer_id, bs.shape_name;

-- ===== Set Permissions =====
-- Note: Update 'stylesphere_user' and 'password' with your actual database user credentials
-- GRANT SELECT, INSERT, UPDATE, DELETE ON stylesphere_db.* TO 'stylesphere_user'@'localhost' IDENTIFIED BY 'secure_password';
-- FLUSH PRIVILEGES;
