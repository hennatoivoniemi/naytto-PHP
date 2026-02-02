<?php
require_once dirname(__DIR__, 3) . '/config/settings.php';

$conn = mysqli_connect(
    $servername,
    $username,
    $password,
    $dbname
);

if (!$conn) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "error" => "Tietokantayhteys epäonnistui"
    ]);
    exit;
}
?>