
<?php
header("Content-Type: application/json");

require "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["message" => "POST method required"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$name = trim($data["name"] ?? "");
$city = trim($data["city"] ?? "");
$bloodGroup = $data["bloodGroup"] ?? "";
$phone = trim($data["phone"] ?? "");

$allowedGroups = [
    "A+", "A-", "B+", "B-",
    "AB+", "AB-", "O+", "O-"
];

if (
    $name === "" ||
    $city === "" ||
    $phone === "" ||
    !in_array($bloodGroup, $allowedGroups, true)
) {
    http_response_code(400);
    echo json_encode(["message" => "Please enter valid details."]);
    exit;
}

try {
    $sql = "INSERT INTO donors
            (name, city, blood_group, phone)
            VALUES (?, ?, ?, ?)";

    $stmt = $conn->prepare($sql);

    $stmt->execute([
        $name,
        $city,
        $bloodGroup,
        $phone
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Donor registered successfully!"
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "message" => "Could not register donor."
    ]);
}
?>
