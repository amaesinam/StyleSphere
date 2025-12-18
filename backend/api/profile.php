<?php
/**
 * StyleSphere User Profile & Recommendations API Endpoint
 * GET /api/profile.php
 * PUT /api/profile.php
 * 
 * Get or update user profile and retrieve outfit recommendations
 */

// Set JSON response header
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, PUT, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Start session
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
    // Get user ID from query parameters or session
    $userId = intval($_GET['userId'] ?? ($_SESSION['user_id'] ?? 0));

    if (!$userId) {
        http_response_code(400);
        $response['message'] = 'User ID is required';
        throw new Exception('Missing user ID');
    }

    // Create database connection
    $pdo = getDBConnection();
    $db = new StyleSphereDB($pdo);

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        // Get user profile
        $profile = $db->getUserProfile($userId);

        if (!$profile) {
            http_response_code(404);
            $response['message'] = 'User profile not found';
            throw new Exception('Profile not found');
        }

        // Get user recommendations
        $recommendations = $db->getUserRecommendations($userId, 10);

        $response['success'] = true;
        $response['message'] = 'Profile retrieved successfully';
        $response['data'] = [
            'userId' => $profile['user_id'],
            'firstName' => $profile['first_name'],
            'lastName' => $profile['last_name'],
            'email' => $profile['email'],
            'bodyShape' => [
                'id' => intval($profile['body_shape_id']),
                'name' => $profile['body_shape_name'],
                'description' => $profile['description'],
                'characteristics' => $profile['characteristics']
            ],
            'stylePersonality' => [
                'id' => intval($profile['style_personality_id']),
                'name' => $profile['personality_name'],
                'preferredColors' => json_decode($profile['preferred_colors'], true) ?? []
            ],
            'measurements' => [
                'bust' => floatval($profile['bust'] ?? 0),
                'waist' => floatval($profile['waist'] ?? 0),
                'hips' => floatval($profile['hips'] ?? 0),
                'inseam' => floatval($profile['inseam'] ?? 0)
            ],
            'recommendations' => array_map(function($rec) {
                return [
                    'recommendationId' => intval($rec['outfit_recommendation_id']),
                    'title' => $rec['title'],
                    'description' => $rec['description'],
                    'outfit' => $rec['outfit'],
                    'rating' => floatval($rec['rating'] ?? 0),
                    'createdAt' => $rec['created_at']
                ];
            }, $recommendations ?? [])
        ];

        http_response_code(200);

    } elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
        // Update user profile
        $input = file_get_contents('php://input');
        $data = json_decode($input, true);

        if ($data === null) {
            http_response_code(400);
            $response['message'] = 'Invalid JSON input';
            throw new Exception('Invalid JSON');
        }

        // Extract update fields
        $bodyShapeId = intval($data['bodyShapeId'] ?? 0);
        $stylePersonalityId = intval($data['stylePersonalityId'] ?? 0);
        $measurements = [
            'bust' => floatval($data['bust'] ?? 0),
            'waist' => floatval($data['waist'] ?? 0),
            'hips' => floatval($data['hips'] ?? 0),
            'inseam' => floatval($data['inseam'] ?? 0),
            'shoulderWidth' => floatval($data['shoulderWidth'] ?? 0),
            'armLength' => floatval($data['armLength'] ?? 0)
        ];

        // Validate required fields
        $errors = [];
        if ($bodyShapeId <= 0) {
            $errors['bodyShapeId'] = 'Valid body shape ID is required';
        }
        if ($stylePersonalityId <= 0) {
            $errors['stylePersonalityId'] = 'Valid style personality ID is required';
        }

        if (!empty($errors)) {
            http_response_code(422);
            $response['message'] = 'Validation failed';
            $response['errors'] = $errors;
            echo json_encode($response);
            exit();
        }

        // Update profile
        $db->updateUserProfile($userId, $bodyShapeId, $stylePersonalityId, $measurements);

        // Log the profile update
        $db->logActivity($userId, 'profile_update', 'User updated profile via API', $_SERVER['REMOTE_ADDR'] ?? 'unknown');

        // Get updated profile
        $profile = $db->getUserProfile($userId);

        $response['success'] = true;
        $response['message'] = 'Profile updated successfully';
        $response['data'] = [
            'userId' => $profile['user_id'],
            'bodyShape' => [
                'id' => intval($profile['body_shape_id']),
                'name' => $profile['body_shape_name']
            ],
            'stylePersonality' => [
                'id' => intval($profile['style_personality_id']),
                'name' => $profile['personality_name']
            ],
            'measurements' => [
                'bust' => floatval($profile['bust'] ?? 0),
                'waist' => floatval($profile['waist'] ?? 0),
                'hips' => floatval($profile['hips'] ?? 0),
                'inseam' => floatval($profile['inseam'] ?? 0)
            ]
        ];

        http_response_code(200);
    } else {
        http_response_code(405);
        $response['message'] = 'Method Not Allowed';
    }

} catch (PDOException $e) {
    http_response_code(500);
    $response['message'] = 'Database error occurred';
    error_log('Database error: ' . $e->getMessage());
} catch (Exception $e) {
    if (empty($response['message'])) {
        http_response_code(500);
        $response['message'] = $e->getMessage();
    }
    error_log('Error: ' . $e->getMessage());
}

// Return JSON response
echo json_encode($response);
exit();
?>
