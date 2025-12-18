<?php
/**
 * StyleSphere Contact Form API Endpoint
 * POST /api/contact.php
 * 
 * Handles contact form submissions and stores them in database
 */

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

    // Extract and trim fields
    $name = trim($data['name'] ?? '');
    $email = trim($data['email'] ?? '');
    $subject = trim($data['subject'] ?? '');
    $message = trim($data['message'] ?? '');
    $type = trim($data['type'] ?? 'general'); // general, feedback, partnership, support

    // Validation checks
    $errors = [];

    if (empty($name)) {
        $errors['name'] = 'Name is required';
    } elseif (strlen($name) < 2) {
        $errors['name'] = 'Name must be at least 2 characters';
    } elseif (strlen($name) > 100) {
        $errors['name'] = 'Name must not exceed 100 characters';
    }

    if (empty($email)) {
        $errors['email'] = 'Email is required';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors['email'] = 'Invalid email format';
    }

    if (empty($subject)) {
        $errors['subject'] = 'Subject is required';
    } elseif (strlen($subject) < 5) {
        $errors['subject'] = 'Subject must be at least 5 characters';
    } elseif (strlen($subject) > 200) {
        $errors['subject'] = 'Subject must not exceed 200 characters';
    }

    if (empty($message)) {
        $errors['message'] = 'Message is required';
    } elseif (strlen($message) < 10) {
        $errors['message'] = 'Message must be at least 10 characters';
    } elseif (strlen($message) > 5000) {
        $errors['message'] = 'Message must not exceed 5000 characters';
    }

    // Validate type
    $validTypes = ['general', 'feedback', 'partnership', 'support'];
    if (!in_array($type, $validTypes)) {
        $type = 'general';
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

    // Save contact message
    $result = $db->saveContactMessage($name, $email, $subject, $message, $type);

    if (!$result) {
        throw new Exception('Failed to save contact message');
    }

    // Send email notification (optional)
    // This would require email configuration
    // For now, we'll just log it
    error_log("New contact message from: $name ($email) - Type: $type - Subject: $subject");

    // Prepare response data
    http_response_code(201);
    $response['success'] = true;
    $response['message'] = 'Thank you for your message. We will get back to you soon!';
    $response['data'] = [
        'name' => $name,
        'email' => $email,
        'type' => $type,
        'submittedAt' => date('Y-m-d H:i:s')
    ];

} catch (PDOException $e) {
    http_response_code(500);
    $response['message'] = 'Database error occurred';
    error_log('Database error: ' . $e->getMessage());
} catch (Exception $e) {
    if (empty($response['message'])) {
        http_response_code(500);
        $response['message'] = $e->getMessage();
    }
    error_log('Contact form error: ' . $e->getMessage());
}

// Return JSON response
echo json_encode($response);
exit();
?>
