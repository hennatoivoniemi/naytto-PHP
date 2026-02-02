<?php
$data = json_decode(file_get_contents("php://input"), true);

$userId = intval($data["userId"] ?? 0);
$oldPassword = $data["oldPassword"] ?? "";
$newPassword = $data["newPassword"] ?? "";

if (!$userId || !$oldPassword || !$newPassword) {
    echo json_encode(["success" => false, "error" => "Puuttuvat tiedot"]);
    exit;
}

// Haetaan vanha salasana tietokannasta
$sql = "SELECT ss FROM kayttajat WHERE kayttaja_id=$userId LIMIT 1";
$res = mysqli_query($conn, $sql);

if (!$res || mysqli_num_rows($res) !== 1) {
    echo json_encode(["success" => false, "error" => "Käyttäjää ei löydy"]);
    exit;
}

$user = mysqli_fetch_assoc($res);

// Tarkistetaan nykyinen salasana
if (!password_verify($oldPassword, $user["ss"])) {
    echo json_encode(["success" => false, "error" => "Nykyinen salasana on väärä"]);
    exit;
}

// Päivitetään uusi salasana
$newHash = password_hash($newPassword, PASSWORD_DEFAULT);
$update = "UPDATE kayttajat SET ss='$newHash' WHERE kayttaja_id=$userId";

if (mysqli_query($conn, $update)) {
    echo json_encode(["success" => true, "message" => "Salasana vaihdettu"]);
} else {
    echo json_encode(["success" => false, "error" => "Salasanan vaihto epäonnistui"]);
}

?>