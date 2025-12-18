<?php
/**
 * StyleSphere Database Connection Test
 * 
 * This file tests your database connection and shows debugging information
 * Access: http://localhost/stylesphere_project/backend/test-db-connection.php
 */

// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Set JSON response
header('Content-Type: application/json; charset=utf-8');

$result = [
    'success' => false,
    'tests' => [],
    'errors' => [],
    'debug_info' => []
];

// Test 1: Check if db_config.php exists
$result['debug_info'][] = "Test 1: Checking db_config.php...";
if (file_exists(__DIR__ . '/db_config.php')) {
    $result['debug_info'][] = "✓ db_config.php found";
} else {
    $result['debug_info'][] = "✗ db_config.php NOT found";
    $result['errors'][] = "Missing db_config.php file";
}

// Test 2: Include db_config.php
$result['debug_info'][] = "Test 2: Including db_config.php...";
try {
    require_once __DIR__ . '/db_config.php';
    $result['debug_info'][] = "✓ db_config.php included successfully";
} catch (Exception $e) {
    $result['debug_info'][] = "✗ Error including db_config.php: " . $e->getMessage();
    $result['errors'][] = "Failed to include db_config.php";
}

// Test 3: Check defined constants
$result['debug_info'][] = "Test 3: Checking database constants...";
if (defined('DB_HOST')) {
    $result['debug_info'][] = "✓ DB_HOST: " . DB_HOST;
} else {
    $result['errors'][] = "DB_HOST not defined";
}
if (defined('DB_USER')) {
    $result['debug_info'][] = "✓ DB_USER: " . DB_USER;
} else {
    $result['errors'][] = "DB_USER not defined";
}
if (defined('DB_NAME')) {
    $result['debug_info'][] = "✓ DB_NAME: " . DB_NAME;
} else {
    $result['errors'][] = "DB_NAME not defined";
}

// Test 4: Attempt database connection
$result['debug_info'][] = "Test 4: Attempting MySQL connection...";
try {
    $pdo = getDBConnection();
    $result['debug_info'][] = "✓ PDO connection established";
    $result['tests']['database_connection'] = true;
} catch (PDOException $e) {
    $result['debug_info'][] = "✗ Connection failed: " . $e->getMessage();
    $result['errors'][] = "MySQL connection failed: " . $e->getMessage();
    $result['tests']['database_connection'] = false;
    echo json_encode($result, JSON_PRETTY_PRINT);
    exit();
}

// Test 5: Check if database exists
$result['debug_info'][] = "Test 5: Checking database...";
try {
    $databases = $pdo->query("SHOW DATABASES LIKE '" . DB_NAME . "'")->fetchAll();
    if (!empty($databases)) {
        $result['debug_info'][] = "✓ Database '" . DB_NAME . "' exists";
        $result['tests']['database_exists'] = true;
    } else {
        $result['debug_info'][] = "✗ Database '" . DB_NAME . "' does NOT exist";
        $result['tests']['database_exists'] = false;
        $result['errors'][] = "Database '" . DB_NAME . "' not found. Please create it using: CREATE DATABASE " . DB_NAME . ";";
    }
} catch (Exception $e) {
    $result['debug_info'][] = "✗ Error checking database: " . $e->getMessage();
    $result['errors'][] = $e->getMessage();
}

// Test 6: List tables in database
$result['debug_info'][] = "Test 6: Checking tables...";
try {
    $tables = $pdo->query("SHOW TABLES")->fetchAll(PDO::FETCH_COLUMN);
    if (!empty($tables)) {
        $result['debug_info'][] = "✓ Found " . count($tables) . " tables: " . implode(', ', $tables);
        $result['tests']['tables_exist'] = true;
        $result['debug_info'][] = "Tables: " . json_encode($tables);
    } else {
        $result['debug_info'][] = "✗ No tables found in database";
        $result['tests']['tables_exist'] = false;
        $result['errors'][] = "No tables in database. Please import stylesphere.sql";
    }
} catch (Exception $e) {
    $result['debug_info'][] = "✗ Error listing tables: " . $e->getMessage();
    $result['errors'][] = $e->getMessage();
}

// Test 7: Check users table structure
$result['debug_info'][] = "Test 7: Checking users table structure...";
try {
    $columns = $pdo->query("DESCRIBE users")->fetchAll(PDO::FETCH_COLUMN);
    if (!empty($columns)) {
        $result['debug_info'][] = "✓ Users table found with columns: " . implode(', ', $columns);
        $result['tests']['users_table'] = true;
    } else {
        $result['debug_info'][] = "✗ Users table is empty or missing";
        $result['tests']['users_table'] = false;
    }
} catch (Exception $e) {
    $result['debug_info'][] = "✗ Error checking users table: " . $e->getMessage();
    $result['tests']['users_table'] = false;
}

// Test 8: Check if StyleSphereDB class exists
$result['debug_info'][] = "Test 8: Checking StyleSphereDB class...";
if (file_exists(__DIR__ . '/StyleSphereDB.php')) {
    require_once __DIR__ . '/StyleSphereDB.php';
    if (class_exists('StyleSphereDB')) {
        $result['debug_info'][] = "✓ StyleSphereDB class found and loaded";
        $result['tests']['stylesphere_db_class'] = true;
    } else {
        $result['debug_info'][] = "✗ StyleSphereDB class not found in file";
        $result['tests']['stylesphere_db_class'] = false;
    }
} else {
    $result['debug_info'][] = "✗ StyleSphereDB.php file not found";
    $result['tests']['stylesphere_db_class'] = false;
}

// Final result
$all_tests_pass = empty($result['errors']);
$result['success'] = $all_tests_pass;
$result['summary'] = $all_tests_pass ? 
    "✓ All tests passed! Your database is properly configured." : 
    "✗ Some tests failed. See errors above.";

echo json_encode($result, JSON_PRETTY_PRINT);
?>
