<?php
/**
 * StyleSphere Gallery API Endpoint
 * GET /api/gallery.php
 * 
 * Returns gallery images filtered by body shape or featured status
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
    'data' => []
];

try {
    // Only accept GET requests
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        http_response_code(405);
        $response['message'] = 'Method Not Allowed. Use GET.';
        throw new Exception('Method Not Allowed');
    }

    // Get query parameters
    $bodyShapeId = intval($_GET['bodyShapeId'] ?? 0);
    $limit = intval($_GET['limit'] ?? 12);
    $offset = intval($_GET['offset'] ?? 0);
    $featured = isset($_GET['featured']) ? (bool)$_GET['featured'] : false;

    // Validate parameters
    if ($limit > 100) {
        $limit = 100; // Max limit
    }
    if ($limit < 1) {
        $limit = 12;
    }
    if ($offset < 0) {
        $offset = 0;
    }

    // Create database connection
    $pdo = getDBConnection();
    $db = new StyleSphereDB($pdo);

    // Get gallery images
    $galleryImages = [];
    
    if ($featured) {
        // Get featured gallery
        $galleryImages = $db->getFeaturedGallery($limit);
    } elseif ($bodyShapeId > 0) {
        // Get gallery by body shape
        $galleryImages = $db->getGalleryByBodyShape($bodyShapeId, $limit, $offset);
    } else {
        // Get all gallery images
        $query = "SELECT sg.*, bs.body_shape_name FROM style_gallery sg 
                  LEFT JOIN body_shapes bs ON sg.body_shape_id = bs.body_shape_id 
                  ORDER BY sg.created_at DESC 
                  LIMIT ? OFFSET ?";
        $stmt = $pdo->prepare($query);
        $stmt->execute([$limit, $offset]);
        $galleryImages = $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Prepare response data
    $response['success'] = true;
    $response['message'] = count($galleryImages) . ' images retrieved successfully';
    $response['data'] = array_map(function($image) {
        return [
            'galleryId' => intval($image['gallery_id']),
            'title' => $image['title'],
            'description' => $image['description'],
            'imageUrl' => $image['image_url'],
            'thumbnailUrl' => $image['thumbnail_url'] ?? $image['image_url'],
            'bodyShapeName' => $image['body_shape_name'] ?? 'Mixed',
            'bodyShapeId' => intval($image['body_shape_id'] ?? 0),
            'styleType' => $image['style_type'],
            'designerName' => $image['designer_name'],
            'rating' => floatval($image['rating'] ?? 0),
            'viewCount' => intval($image['view_count'] ?? 0),
            'featured' => (bool)$image['featured'],
            'createdAt' => $image['created_at']
        ];
    }, $galleryImages);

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
