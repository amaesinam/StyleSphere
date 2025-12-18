<?php
/**
 * StyleSphere Retailers API Endpoint
 * GET /api/retailers.php
 * 
 * Returns retailers filtered by location, body shape specialization, or all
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
    $latitude = floatval($_GET['latitude'] ?? 0);
    $longitude = floatval($_GET['longitude'] ?? 0);
    $radius = floatval($_GET['radius'] ?? 10); // Default 10 km
    $bodyShapeName = trim($_GET['bodyShape'] ?? '');
    $limit = intval($_GET['limit'] ?? 20);
    $offset = intval($_GET['offset'] ?? 0);

    // Validate parameters
    if ($limit > 100) {
        $limit = 100; // Max limit
    }
    if ($limit < 1) {
        $limit = 20;
    }
    if ($offset < 0) {
        $offset = 0;
    }
    if ($radius > 100) {
        $radius = 100; // Max 100 km
    }

    // Create database connection
    $pdo = getDBConnection();
    $db = new StyleSphereDB($pdo);

    // Get retailers based on parameters
    $retailers = [];

    if ($latitude && $longitude) {
        // Get retailers by location (geolocation search)
        $retailers = $db->getRetailersNearby($latitude, $longitude, $radius);
    } elseif (!empty($bodyShapeName)) {
        // Get retailers by body shape specialization
        $retailers = $db->getRetailersForBodyShape($bodyShapeName, $limit);
    } else {
        // Get all retailers
        $retailers = $db->getAllRetailers($limit, $offset);
    }

    // Format response data
    $formattedRetailers = array_map(function($retailer) {
        return [
            'retailerId' => intval($retailer['retailer_id']),
            'storeName' => $retailer['store_name'],
            'address' => $retailer['address'],
            'city' => $retailer['city'],
            'state' => $retailer['state'],
            'zipCode' => $retailer['zip_code'],
            'latitude' => floatval($retailer['latitude']),
            'longitude' => floatval($retailer['longitude']),
            'phone' => $retailer['phone'],
            'website' => $retailer['website'],
            'email' => $retailer['email'],
            'specializations' => array_filter(explode(',', $retailer['specializations'] ?? '')),
            'rating' => floatval($retailer['rating'] ?? 0),
            'description' => $retailer['description'],
            'distance' => floatval($retailer['distance'] ?? 0) // If calculated by nearby query
        ];
    }, $retailers);

    $response['success'] = true;
    $response['message'] = count($formattedRetailers) . ' retailers retrieved successfully';
    $response['data'] = $formattedRetailers;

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
