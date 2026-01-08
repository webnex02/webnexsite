<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require __DIR__ . "/../config/db.php";

try {
    $stmt = $pdo->query(
        "SELECT * FROM testimonials ORDER BY id DESC"
    );
    $testimonials = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($testimonials);
} catch (PDOException $e) {
    echo json_encode([
        "error" => $e->getMessage()
    ]);
}
