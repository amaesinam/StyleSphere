<?php
// Database configuration file for StyleSphere - PRODUCTION SERVER
$host = 'localhost';
$user = 'victoria.nyonator';  // Your MySQL username
$pass = 'Vicky1234@#..,';  // Your MySQL password (with comma)
$db = 'webtech_2025A_victoria_nyonator';  // Your school database name

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}
?>
