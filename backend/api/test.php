<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

echo json_encode([
    "method" => $_SERVER["REQUEST_METHOD"],
    "received_data" => $data
]);
