<?php
// Admin Dashboard - manage users and style recommendations
include '../backend/config.php';
$result = $conn->query('SELECT * FROM users');
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Admin Dashboard</title>
</head>
<body>
<h1>Admin Dashboard</h1>
<table border="1">
<tr><th>ID</th><th>Username</th></tr>
<?php while($row = $result->fetch_assoc()): ?>
<tr><td><?= $row['id'] ?></td><td><?= $row['username'] ?></td></tr>
<?php endwhile; ?>
</table>
</body>
</html>
