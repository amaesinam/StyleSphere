<?php
/**
 * StyleSphere Database Helper Class
 * Handles all database operations with prepared statements
 */

require_once 'db_config.php';

class StyleSphereDB {
    private $pdo;
    
    public function __construct() {
        $this->pdo = getDBConnection();
    }
    
    // ===== USER OPERATIONS =====
    
    /**
     * Create new user account
     */
    public function createUser($firstName, $lastName, $email, $password) {
        $passwordHash = password_hash($password, PASSWORD_BCRYPT);
        
        // Generate unique username from email (part before @)
        $emailParts = explode('@', $email);
        $baseUsername = strtolower(preg_replace('/[^a-z0-9]/', '', $emailParts[0]));
        $username = $baseUsername;
        
        // Check if username exists and add number if needed
        $counter = 1;
        while ($this->usernameExists($username)) {
            $username = $baseUsername . $counter;
            $counter++;
        }
        
        $query = "INSERT INTO users (username, email, password_hash, first_name, last_name) 
                  VALUES (?, ?, ?, ?, ?)";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$username, $email, $passwordHash, $firstName, $lastName]);
        return $this->pdo->lastInsertId();
    }
    
    /**
     * Check if username exists
     */
    private function usernameExists($username) {
        $query = "SELECT COUNT(*) FROM users WHERE username = ?";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$username]);
        return $stmt->fetchColumn() > 0;
    }
    
    /**
     * Authenticate user login
     */
    public function authenticateUser($email, $password) {
        $query = "SELECT user_id, username, email, password_hash FROM users WHERE email = ? AND is_active = TRUE";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$email]);
        $user = $stmt->fetch();
        
        if ($user && password_verify($password, $user['password_hash'])) {
            return $user;
        }
        return null;
    }
    
    /**
     * Get user profile by ID
     */
    public function getUserProfile($userId) {
        $query = "SELECT * FROM user_complete_profiles WHERE user_id = ?";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$userId]);
        return $stmt->fetch();
    }
    
    /**
     * Update user profile
     */
    public function updateUserProfile($userId, $bodyShapeId, $stylePersonalityId, $measurements) {
        $query = "INSERT INTO user_profiles (user_id, body_shape_id, style_personality_id, height_cm, weight_kg, preferences_completed, completed_at)
                  VALUES (?, ?, ?, ?, ?, TRUE, NOW())
                  ON DUPLICATE KEY UPDATE 
                  body_shape_id = VALUES(body_shape_id),
                  style_personality_id = VALUES(style_personality_id),
                  height_cm = VALUES(height_cm),
                  weight_kg = VALUES(weight_kg),
                  updated_at = NOW()";
        
        $stmt = $this->pdo->prepare($query);
        return $stmt->execute([
            $userId, 
            $bodyShapeId, 
            $stylePersonalityId, 
            $measurements['height'] ?? null,
            $measurements['weight'] ?? null
        ]);
    }
    
    // ===== BODY SHAPE OPERATIONS =====
    
    /**
     * Get all body shapes
     */
    public function getAllBodyShapes() {
        $query = "SELECT * FROM body_shapes ORDER BY shape_name";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll();
    }
    
    /**
     * Get body shape by ID
     */
    public function getBodyShape($shapeId) {
        $query = "SELECT * FROM body_shapes WHERE shape_id = ?";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$shapeId]);
        return $stmt->fetch();
    }
    
    // ===== STYLE PERSONALITY OPERATIONS =====
    
    /**
     * Get all style personalities
     */
    public function getAllStylePersonalities() {
        $query = "SELECT * FROM style_personalities ORDER BY personality_name";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll();
    }
    
    /**
     * Get style personality by ID
     */
    public function getStylePersonality($personalityId) {
        $query = "SELECT * FROM style_personalities WHERE personality_id = ?";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$personalityId]);
        return $stmt->fetch();
    }
    
    // ===== RECOMMENDATIONS OPERATIONS =====
    
    /**
     * Save outfit recommendation
     */
    public function saveRecommendation($userId, $bodyShapeId, $personalityId, $recommendation) {
        $query = "INSERT INTO outfit_recommendations 
                  (user_id, body_shape_id, style_personality_id, outfit_name, outfit_description, 
                   top_type, bottom_type, shoe_type, accessories, colors_used, occasion, season)
                  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        
        $stmt = $this->pdo->prepare($query);
        return $stmt->execute([
            $userId,
            $bodyShapeId,
            $personalityId,
            $recommendation['outfit_name'] ?? null,
            $recommendation['description'] ?? null,
            $recommendation['top_type'] ?? null,
            $recommendation['bottom_type'] ?? null,
            $recommendation['shoe_type'] ?? null,
            json_encode($recommendation['accessories'] ?? []),
            json_encode($recommendation['colors'] ?? []),
            $recommendation['occasion'] ?? null,
            $recommendation['season'] ?? null
        ]);
    }
    
    /**
     * Get user recommendations
     */
    public function getUserRecommendations($userId, $limit = 10) {
        $query = "SELECT * FROM outfit_recommendations 
                  WHERE user_id = ? 
                  ORDER BY created_at DESC 
                  LIMIT ?";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$userId, $limit]);
        return $stmt->fetchAll();
    }
    
    // ===== STYLE GALLERY OPERATIONS =====
    
    /**
     * Get gallery images by body shape
     */
    public function getGalleryByBodyShape($bodyShapeId, $limit = 20, $offset = 0) {
        $query = "SELECT * FROM style_gallery 
                  WHERE body_shape_id = ? 
                  ORDER BY featured DESC, rating DESC, view_count DESC
                  LIMIT ? OFFSET ?";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$bodyShapeId, $limit, $offset]);
        return $stmt->fetchAll();
    }
    
    /**
     * Get featured gallery images
     */
    public function getFeaturedGallery($limit = 12) {
        $query = "SELECT * FROM style_gallery 
                  WHERE featured = TRUE 
                  ORDER BY rating DESC, view_count DESC
                  LIMIT ?";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$limit]);
        return $stmt->fetchAll();
    }
    
    /**
     * Increment gallery view count
     */
    public function incrementGalleryViews($galleryId) {
        $query = "UPDATE style_gallery SET view_count = view_count + 1 WHERE gallery_id = ?";
        $stmt = $this->pdo->prepare($query);
        return $stmt->execute([$galleryId]);
    }
    
    // ===== RETAILERS OPERATIONS =====
    
    /**
     * Get retailers near location
     */
    public function getRetailersNearby($latitude, $longitude, $radiusKm = 50) {
        $query = "SELECT *, 
                  (6371 * acos(cos(radians(?)) * cos(radians(latitude)) * cos(radians(longitude) - radians(?)) + sin(radians(?)) * sin(radians(latitude)))) AS distance
                  FROM retailers
                  HAVING distance < ?
                  ORDER BY distance, rating DESC";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$latitude, $longitude, $latitude, $radiusKm]);
        return $stmt->fetchAll();
    }
    
    /**
     * Get retailers for body shape
     */
    public function getRetailersForBodyShape($bodyShapeName, $limit = 10) {
        $query = "SELECT * FROM retailer_body_shape_matches 
                  WHERE shape_name = ? 
                  ORDER BY rating DESC 
                  LIMIT ?";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$bodyShapeName, $limit]);
        return $stmt->fetchAll();
    }
    
    /**
     * Get all retailers
     */
    public function getAllRetailers($limit = 20, $offset = 0) {
        $query = "SELECT * FROM retailers ORDER BY rating DESC LIMIT ? OFFSET ?";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$limit, $offset]);
        return $stmt->fetchAll();
    }
    
    // ===== CULTURAL STYLES OPERATIONS =====
    
    /**
     * Get all cultural styles
     */
    public function getAllCulturalStyles() {
        $query = "SELECT * FROM cultural_styles ORDER BY culture_name";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll();
    }
    
    /**
     * Get cultural style by ID
     */
    public function getCulturalStyle($styleId) {
        $query = "SELECT * FROM cultural_styles WHERE cultural_style_id = ?";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute([$styleId]);
        return $stmt->fetch();
    }
    
    // ===== FAVORITES OPERATIONS =====
    
    /**
     * Add favorite
     */
    public function addFavorite($userId, $type, $itemId) {
        $columnName = $type . '_id';
        $query = "INSERT INTO user_favorites (user_id, {$columnName}, favorite_type) 
                  VALUES (?, ?, ?)
                  ON DUPLICATE KEY UPDATE saved_at = NOW()";
        
        $stmt = $this->pdo->prepare($query);
        return $stmt->execute([$userId, $itemId, $type]);
    }
    
    /**
     * Get user favorites
     */
    public function getUserFavorites($userId, $type = null) {
        $query = "SELECT * FROM user_favorites WHERE user_id = ?";
        if ($type) {
            $query .= " AND favorite_type = ?";
        }
        $query .= " ORDER BY saved_at DESC";
        
        $stmt = $this->pdo->prepare($query);
        if ($type) {
            $stmt->execute([$userId, $type]);
        } else {
            $stmt->execute([$userId]);
        }
        return $stmt->fetchAll();
    }
    
    // ===== CONTACT OPERATIONS =====
    
    /**
     * Save contact message
     */
    public function saveContactMessage($name, $email, $subject, $message, $type = 'general') {
        $query = "INSERT INTO contact_messages (sender_name, sender_email, subject, message, message_type) 
                  VALUES (?, ?, ?, ?, ?)";
        $stmt = $this->pdo->prepare($query);
        return $stmt->execute([$name, $email, $subject, $message, $type]);
    }
    
    // ===== NEWSLETTER OPERATIONS =====
    
    /**
     * Subscribe to newsletter
     */
    public function subscribeNewsletter($email, $firstName = null, $bodyShape = null, $personality = null) {
        $query = "INSERT INTO newsletter_subscriptions (email, first_name, body_shape_preference, style_personality_preference, is_subscribed)
                  VALUES (?, ?, ?, ?, TRUE)
                  ON DUPLICATE KEY UPDATE is_subscribed = TRUE, unsubscribed_at = NULL";
        $stmt = $this->pdo->prepare($query);
        return $stmt->execute([$email, $firstName, $bodyShape, $personality]);
    }
    
    /**
     * Unsubscribe from newsletter
     */
    public function unsubscribeNewsletter($email) {
        $query = "UPDATE newsletter_subscriptions SET is_subscribed = FALSE, unsubscribed_at = NOW() WHERE email = ?";
        $stmt = $this->pdo->prepare($query);
        return $stmt->execute([$email]);
    }
    
    // ===== ACTIVITY LOG OPERATIONS =====
    
    /**
     * Log user activity
     */
    public function logActivity($userId, $activityType, $description, $ipAddress = null) {
        $query = "INSERT INTO activity_log (user_id, activity_type, activity_description, ip_address) 
                  VALUES (?, ?, ?, ?)";
        $stmt = $this->pdo->prepare($query);
        return $stmt->execute([$userId, $activityType, $description, $ipAddress ?? $_SERVER['REMOTE_ADDR'] ?? null]);
    }
    
    // ===== STATISTICS OPERATIONS =====
    
    /**
     * Get body shape statistics
     */
    public function getBodyShapeStatistics() {
        $query = "SELECT * FROM body_shape_statistics";
        $stmt = $this->pdo->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll();
    }
    
    /**
     * Get database statistics
     */
    public function getDatabaseStats() {
        $stats = [];
        
        $queries = [
            'total_users' => 'SELECT COUNT(*) as count FROM users',
            'active_users' => 'SELECT COUNT(*) as count FROM users WHERE is_active = TRUE',
            'completed_profiles' => 'SELECT COUNT(*) as count FROM user_profiles WHERE preferences_completed = TRUE',
            'total_recommendations' => 'SELECT COUNT(*) as count FROM outfit_recommendations',
            'total_gallery_images' => 'SELECT COUNT(*) as count FROM style_gallery',
            'total_retailers' => 'SELECT COUNT(*) as count FROM retailers',
            'newsletter_subscribers' => 'SELECT COUNT(*) as count FROM newsletter_subscriptions WHERE is_subscribed = TRUE',
        ];
        
        foreach ($queries as $key => $query) {
            $stmt = $this->pdo->prepare($query);
            $stmt->execute();
            $result = $stmt->fetch();
            $stats[$key] = $result['count'] ?? 0;
        }
        
        return $stats;
    }
    
    // ===== UTILITY OPERATIONS =====
    
    /**
     * Begin transaction
     */
    public function beginTransaction() {
        return $this->pdo->beginTransaction();
    }
    
    /**
     * Commit transaction
     */
    public function commit() {
        return $this->pdo->commit();
    }
    
    /**
     * Rollback transaction
     */
    public function rollback() {
        return $this->pdo->rollBack();
    }
    
    /**
     * Get database connection
     */
    public function getConnection() {
        return $this->pdo;
    }
}
?>
