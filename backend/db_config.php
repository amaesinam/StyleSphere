<?php
/**
 * StyleSphere Database Configuration
 * Secure database connection setup for MySQL
 */

// Database credentials
define('DB_HOST', 'localhost');           // Database host
define('DB_USER', 'victoria.nyonator');    // Database username
define('DB_PASS', 'Vicky1234@#..,');     // Database password
define('DB_NAME', 'webtech_2025A_victoria_nyonator');      // Database name

// Port (default is 3306)
define('DB_PORT', 3306);

// Connection settings
define('CHARSET', 'utf8mb4');

// PDO options
define('PDO_OPTIONS', [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
]);

// Create database connection
function getDBConnection() {
    try {
        $dsn = "mysql:host=" . DB_HOST . ";port=" . DB_PORT . ";dbname=" . DB_NAME . ";charset=" . CHARSET;
        $pdo = new PDO($dsn, DB_USER, DB_PASS, PDO_OPTIONS);
        return $pdo;
    } catch (PDOException $e) {
        error_log("Database Connection Error: " . $e->getMessage());
        die(json_encode(['success' => false, 'message' => 'Database connection failed']));
    }
}

// Test database connection
function testConnection() {
    try {
        $pdo = getDBConnection();
        $pdo->query('SELECT 1');
        return true;
    } catch (Exception $e) {
        error_log("Connection Test Failed: " . $e->getMessage());
        return false;
    }
}
?>
