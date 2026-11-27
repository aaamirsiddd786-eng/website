
<?php
header("Content-Type: application/json");
require "db.php";

$group = $_GET["group"] ?? "";

if ($group !== "") {
    $stmt = $conn->prepare(
        "SELECT id, name, city, blood_group, phone
         FROM donors WHERE blood_group = ?
         ORDER BY id DESC"
    );
    $stmt->execute([$group]);
} else {
    $stmt = $conn->query(
        "SELECT id, name, city, blood_group, phone
         FROM donors ORDER BY id DESC"
    );
}

echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
?>
