<?php
// Handles user registration securely
include 'config.php';

$username = $_POST['username'];
$password = password_hash($_POST['password'], PASSWORD_BCRYPT);

$sql = "INSERT INTO users (username, password) VALUES (?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param('ss', $username, $password);

if ($stmt->execute()) {
    echo 'Registration successful!';
} else {
    echo 'Error: ' . $conn->error;
}
?>
