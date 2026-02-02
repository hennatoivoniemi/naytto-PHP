<?php

ini_set('display_errors', 1);
error_reporting(E_ALL);


$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode([
        "success" => false,
        "error" => "Ei saatu JSON-dataa"
    ]);
    exit;
}

$nimi   = mysqli_real_escape_string($conn, $data["nimi"] ?? "");
$email  = mysqli_real_escape_string($conn, $data["email"] ?? "");
$tyyppi = mysqli_real_escape_string($conn, $data["tyyppi"] ?? "");
$viesti = mysqli_real_escape_string($conn, $data["viesti"] ?? "");

//Tallennetaan yhteydenotto tietokantaan
$sql = "INSERT INTO palautteet (nimi, email, tyyppi, viesti, date)
        VALUES ('$nimi', '$email', '$tyyppi', '$viesti', NOW())";

if (mysqli_query($conn, $sql)) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode([
        "success" => false,
        "error" => mysqli_error($conn)
    ]);
}

mysqli_close($conn);
?>