<?php
/**
 * StyleSphere User Login API Endpoint
 * POST /api/login.php
 * 
 * Authenticates user and returns session/user information
 */

// Enable error reporting for development
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Set JSON response header
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Start session for user tracking
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Include database configuration and class
require_once __DIR__ . '/../db_config.php';
require_once __DIR__ . '/../StyleSphereDB.php';

// Initialize response array
$response = [
    'success' => false,
    'message' => '',
    'data' => null,
    'errors' => []
];

try {
    // Only accept POST requests
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        $response['message'] = 'Method Not Allowed. Use POST.';
        throw new Exception('Method Not Allowed');
    }

    // Get and decode JSON input
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);

    // Validate input data
    if ($data === null) {
        http_response_code(400);
        $response['message'] = 'Invalid JSON input';
        throw new Exception('Invalid JSON');
    }

    // Extract and validate fields
    $email = trim($data['email'] ?? '');
    $password = $data['password'] ?? '';

    // Validation checks
    $errors = [];

    if (empty($email)) {
        $errors['email'] = 'Email is required';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors['email'] = 'Invalid email format';
    }

    if (empty($password)) {
        $errors['password'] = 'Password is required';
    }

    if (!empty($errors)) {
        http_response_code(422);
        $response['message'] = 'Validation failed';
        $response['errors'] = $errors;
        echo json_encode($response);
        exit();
    }

    // Create database connection
    $pdo = getDBConnection();
    $db = new StyleSphereDB($pdo);

    // Authenticate user
    $user = $db->authenticateUser($email, $password);

    if (!$user) {
        http_response_code(401);
        $response['message'] = 'Invalid email or password';
        $response['errors']['login'] = 'Authentication failed. Please check your credentials.';
        
        // Log failed login attempt
        error_log("Failed login attempt for email: $email from IP: " . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
        
        echo json_encode($response);
        exit();
    }

    // Check if user account is active
    if ($user['active'] == 0) {
        http_response_code(403);
        $response['message'] = 'Account is disabled';
        $response['errors']['account'] = 'Your account has been disabled. Please contact support.';
        echo json_encode($response);
        exit();
    }

    // Set session variables
    $_SESSION['user_id'] = $user['user_id'];
    $_SESSION['user_email'] = $user['email'];
    $_SESSION['user_name'] = $user['first_name'] . ' ' . $user['last_name'];
    $_SESSION['logged_in'] = true;
    $_SESSION['login_time'] = time();

    // Log successful login
    $db->logActivity($user['user_id'], 'login', 'User logged in via API', $_SERVER['REMOTE_ADDR'] ?? 'unknown');

    // Get complete user profile for response
    $profile = $db->getUserProfile($user['user_id']);

    // Prepare response data
    http_response_code(200);
    $response['success'] = true;
    $response['message'] = 'Login successful';
    $response['data'] = [
        'userId' => $user['user_id'],
        'firstName' => $user['first_name'],
        'lastName' => $user['last_name'],
        'email' => $user['email'],
        'bodyShapeName' => $profile['body_shape_name'] ?? null,
        'stylePersonality' => $profile['personality_name'] ?? null,
        'profileComplete' => $profile !== null,
        'sessionToken' => session_id()
    ];

    error_log("User logged in: {$user['email']} (ID: {$user['user_id']})");

} catch (Exception $e) {
    http_response_code(500);
    $response['message'] = 'An error occurred during login';
    error_log('Login error: ' . $e->getMessage());
}

// Return JSON response
echo json_encode($response);
exit();
?>
