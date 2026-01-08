<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

require __DIR__ . "/../config/db.php"; // ✅ FIXED PATH

$data = json_decode(file_get_contents("php://input"), true);

$name = trim($data["name"] ?? "");
$role = trim($data["role"] ?? "");
$message = trim($data["message"] ?? "");
$rating = intval($data["rating"] ?? 5);

if ($name === "" || $message === "") {
    echo json_encode([
        "success" => false,
        "message" => "All fields are required"
    ]);
    exit;
}

try {
    $stmt = $pdo->prepare(
        "INSERT INTO testimonials (name, role, message, rating)
         VALUES (:name, :role, :message, :rating)"
    );

    $stmt->execute([
        ":name" => $name,
        ":role" => $role,
        ":message" => $message,
        ":rating" => $rating
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Testimonial saved"
    ]);
} catch (PDOException $e) {
    echo json_encode([
        "success" => false,
        "error" => $e->getMessage()
    ]);
}
