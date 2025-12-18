<?php
/**
 * StyleSphere Newsletter API Endpoint
 * POST /api/newsletter.php
 * DELETE /api/newsletter.php
 * 
 * Handles newsletter subscriptions and unsubscriptions
 */

// Set JSON response header
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, DELETE, OPTIONS');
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
    // Create database connection
    $pdo = getDBConnection();
    $db = new StyleSphereDB($pdo);

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        // Subscribe to newsletter
        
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
        $email = trim($data['email'] ?? '');
        $firstName = trim($data['firstName'] ?? '');
        $bodyShape = trim($data['bodyShape'] ?? '');
        $stylePersonality = trim($data['stylePersonality'] ?? '');
        $preferences = $data['preferences'] ?? [];

        // Validation checks
        $errors = [];

        if (empty($email)) {
            $errors['email'] = 'Email is required';
        } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors['email'] = 'Invalid email format';
        }

        if (!empty($errors)) {
            http_response_code(422);
            $response['message'] = 'Validation failed';
            $response['errors'] = $errors;
            echo json_encode($response);
            exit();
        }

        // Check if already subscribed
        $checkQuery = "SELECT subscription_id FROM newsletter_subscriptions WHERE email = ? AND unsubscribed_at IS NULL";
        $stmt = $pdo->prepare($checkQuery);
        $stmt->execute([$email]);

        if ($stmt->rowCount() > 0) {
            http_response_code(409);
            $response['message'] = 'Email is already subscribed to newsletter';
            echo json_encode($response);
            exit();
        }

        // Subscribe to newsletter
        $result = $db->subscribeNewsletter($email, $firstName, $bodyShape, $stylePersonality);

        if (!$result) {
            throw new Exception('Failed to subscribe to newsletter');
        }

        // Log activity
        error_log("New newsletter subscription: $email");

        // Prepare response data
        http_response_code(201);
        $response['success'] = true;
        $response['message'] = 'Successfully subscribed to our newsletter!';
        $response['data'] = [
            'email' => $email,
            'subscribedAt' => date('Y-m-d H:i:s')
        ];

    } elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
        // Unsubscribe from newsletter
        
        // Get email from query parameters or JSON body
        $email = null;

        if (isset($_GET['email'])) {
            $email = trim($_GET['email']);
        } else {
            $input = file_get_contents('php://input');
            $data = json_decode($input, true);
            $email = trim($data['email'] ?? '');
        }

        if (empty($email)) {
            http_response_code(400);
            $response['message'] = 'Email is required';
            echo json_encode($response);
            exit();
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            http_response_code(422);
            $response['message'] = 'Invalid email format';
            echo json_encode($response);
            exit();
        }

        // Unsubscribe
        $result = $db->unsubscribeNewsletter($email);

        if (!$result) {
            http_response_code(404);
            $response['message'] = 'Email not found in newsletter list';
            echo json_encode($response);
            exit();
        }

        // Log activity
        error_log("Newsletter unsubscription: $email");

        // Prepare response data
        http_response_code(200);
        $response['success'] = true;
        $response['message'] = 'You have been unsubscribed from our newsletter';
        $response['data'] = [
            'email' => $email,
            'unsubscribedAt' => date('Y-m-d H:i:s')
        ];

    } else {
        http_response_code(405);
        $response['message'] = 'Method Not Allowed. Use POST or DELETE.';
        throw new Exception('Method Not Allowed');
    }

} catch (PDOException $e) {
    if (empty($response['message'])) {
        http_response_code(500);
        $response['message'] = 'Database error occurred';
    }
    error_log('Database error: ' . $e->getMessage());
} catch (Exception $e) {
    if (empty($response['message'])) {
        http_response_code(500);
        $response['message'] = $e->getMessage();
    }
    error_log('Newsletter error: ' . $e->getMessage());
}

// Return JSON response
echo json_encode($response);
exit();
?>
