<?php
/**
 * StyleSphere Body Shapes & Styles API Endpoint
 * GET /api/body-shapes-styles.php
 * 
 * Returns all available body shapes and style personalities
 */

// Set JSON response header
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');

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
    'data' => [
        'bodyShapes' => [],
        'stylePersonalities' => []
    ]
];

try {
    // Only accept GET requests
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        http_response_code(405);
        $response['message'] = 'Method Not Allowed. Use GET.';
        throw new Exception('Method Not Allowed');
    }

    // Create database connection
    $pdo = getDBConnection();
    $db = new StyleSphereDB($pdo);

    // Get all body shapes
    $bodyShapes = $db->getAllBodyShapes();
    
    // Get all style personalities
    $stylePersonalities = $db->getAllStylePersonalities();

    // Prepare response data
    $response['success'] = true;
    $response['message'] = 'Data retrieved successfully';
    
    // Format body shapes
    $response['data']['bodyShapes'] = array_map(function($shape) {
        return [
            'id' => intval($shape['body_shape_id']),
            'name' => $shape['body_shape_name'],
            'description' => $shape['description'],
            'characteristics' => $shape['characteristics'],
            'styleGuide' => $shape['style_guide'],
            'emoji' => $shape['emoji'] ?? ''
        ];
    }, $bodyShapes ?? []);

    // Format style personalities
    $response['data']['stylePersonalities'] = array_map(function($style) {
        return [
            'id' => intval($style['style_personality_id']),
            'name' => $style['personality_name'],
            'description' => $style['description'],
            'preferredColors' => json_decode($style['preferred_colors'], true) ?? [],
            'preferredFabrics' => json_decode($style['preferred_fabrics'], true) ?? [],
            'accessories' => json_decode($style['accessories'], true) ?? []
        ];
    }, $stylePersonalities ?? []);

    http_response_code(200);

} catch (PDOException $e) {
    http_response_code(500);
    $response['message'] = 'Database error occurred';
    error_log('Database error: ' . $e->getMessage());
} catch (Exception $e) {
    http_response_code(500);
    $response['message'] = $e->getMessage();
    error_log('Error: ' . $e->getMessage());
}

// Return JSON response
echo json_encode($response);
exit();
?>
