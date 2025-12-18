<?php
// Database configuration file for StyleSphere - PRODUCTION SERVER
// Update these values with your actual MySQL credentials after first login

$host = 'localhost';  // Keep as localhost
$user = 'victoria.nyonator';  // Your MySQL username
$pass = 'Vicky1234@#..';  // Your MySQL password (change if different)
$db = 'stylesphere_db';  // Database name (verify in phpMyAdmin after import)

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}
?>
