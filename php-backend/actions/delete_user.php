<?php

$data = json_decode(file_get_contents("php://input"), true);
$userId = $data['userId'] ?? null;

if (!$userId) {
    echo json_encode(["success" => false, "error" => "Puuttuva käyttäjä-id"]);
    exit;
}

// Poistetaan ensin käyttäjän ilmoittautumiset tapahtumiin
mysqli_query($conn, "DELETE FROM ilmoittautumiset WHERE kayttaja_id = $userId");

// Poistetaan käyttäjä
if (mysqli_query($conn, "DELETE FROM kayttajat WHERE kayttaja_id = $userId")) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "error" => mysqli_error($conn)]);
}

mysqli_close($conn);
?>
