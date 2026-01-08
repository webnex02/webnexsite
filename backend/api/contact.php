<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["error" => "No JSON received"]);
    exit;
}

$name = trim($data["name"] ?? "");
$email = trim($data["email"] ?? "");
$message = trim($data["message"] ?? "");

if ($name === "" || $email === "" || $message === "") {
    echo json_encode(["error" => "All fields are required"]);
    exit;
}

try {
    $stmt = $pdo->prepare(
        "INSERT INTO leads (name, email, message) VALUES (?, ?, ?)"
    );
    $stmt->execute([$name, $email, $message]);

    echo json_encode([
        "success" => true,
        "message" => "Lead saved successfully"
    ]);
} catch (Exception $e) {
    echo json_encode([
        "error" => "Insert failed",
        "details" => $e->getMessage()
    ]);
}
