<?php
/**
 * StyleSphere User Registration API Endpoint
 * POST /api/register.php
 * 
 * Registers a new user with validation and error handling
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

    // Extract and validate required fields
    $firstName = trim($data['firstName'] ?? '');
    $lastName = trim($data['lastName'] ?? '');
    $email = trim($data['email'] ?? '');
    $password = $data['password'] ?? '';
    $confirmPassword = $data['confirmPassword'] ?? '';
    $bodyShapeId = intval($data['bodyShapeId'] ?? 0);
    $stylePersonalityId = intval($data['stylePersonalityId'] ?? 0);

    // Validation checks
    $errors = [];

    if (empty($firstName)) {
        $errors['firstName'] = 'First name is required';
    } elseif (strlen($firstName) < 2) {
        $errors['firstName'] = 'First name must be at least 2 characters';
    }

    if (empty($lastName)) {
        $errors['lastName'] = 'Last name is required';
    } elseif (strlen($lastName) < 2) {
        $errors['lastName'] = 'Last name must be at least 2 characters';
    }

    if (empty($email)) {
        $errors['email'] = 'Email is required';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors['email'] = 'Invalid email format';
    }

    if (empty($password)) {
        $errors['password'] = 'Password is required';
    } elseif (strlen($password) < 8) {
        $errors['password'] = 'Password must be at least 8 characters';
    } elseif (!preg_match('/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/', $password)) {
        $errors['password'] = 'Password must contain uppercase, lowercase, and numbers';
    }

    if ($password !== $confirmPassword) {
        $errors['confirmPassword'] = 'Passwords do not match';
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

    // Check if email already exists
    try {
        $checkEmail = "SELECT user_id FROM users WHERE email = ?";
        $stmt = $pdo->prepare($checkEmail);
        $stmt->execute([$email]);
        
        if ($stmt->rowCount() > 0) {
            http_response_code(409);
            $response['message'] = 'Email already registered';
            $response['errors']['email'] = 'This email is already in use. Please use a different email or try logging in.';
            echo json_encode($response);
            exit();
        }
    } catch (PDOException $e) {
        // If table doesn't exist, log the error but continue
        error_log('Error checking email: ' . $e->getMessage());
        if (strpos($e->getMessage(), "doesn't exist") !== false) {
            http_response_code(500);
            $response['message'] = 'Database table not found. Please ensure the database is properly set up.';
            echo json_encode($response);
            exit();
        }
    }

    // Create user
    try {
        $userId = $db->createUser($firstName, $lastName, $email, $password);
        
        if (!$userId) {
            throw new Exception('Failed to create user');
        }

        // If body shape and style personality provided, update profile
        if ($bodyShapeId > 0 && $stylePersonalityId > 0) {
            $measurements = [
                'bust' => floatval($data['bust'] ?? 0),
                'waist' => floatval($data['waist'] ?? 0),
                'hips' => floatval($data['hips'] ?? 0),
                'inseam' => floatval($data['inseam'] ?? 0)
            ];
            
            $db->updateUserProfile($userId, $bodyShapeId, $stylePersonalityId, $measurements);
        }

        // Log user creation activity (commented out - table doesn't exist yet)
        // $db->logActivity($userId, 'registration', 'User registered via API', $_SERVER['REMOTE_ADDR'] ?? 'unknown');

        // Prepare response data
        http_response_code(201);
        $response['success'] = true;
        $response['message'] = 'User registered successfully';
        $response['data'] = [
            'userId' => $userId,
            'firstName' => $firstName,
            'lastName' => $lastName,
            'email' => $email
        ];

        // Log the successful registration
        error_log("New user registered: $email (ID: $userId)");

    } catch (PDOException $e) {
        http_response_code(500);
        $response['message'] = 'Database error during registration';
        error_log('Database error during registration: ' . $e->getMessage());
        
        // Don't expose database errors to client
        if (strpos($e->getMessage(), 'SQLSTATE[23000]') !== false) {
            $response['message'] = 'Email already registered';
            http_response_code(409);
        }
    }

} catch (Exception $e) {
    if (empty($response['message'])) {
        http_response_code(400);
        $response['message'] = $e->getMessage();
    }
    error_log('Registration error: ' . $e->getMessage());
}

// Return JSON response
echo json_encode($response);
exit();
?>
