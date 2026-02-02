<?php

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data["signup_id"])) {
    echo json_encode([
        "success" => false,
        "error" => "signup_id puuttuu"
    ]);
    exit;
}

$signup_id = intval($data["signup_id"]);

//Poistetaan tietty käyttäjä tietyn tapahtuman ilmoittautuneista
$sql = "DELETE FROM ilmoittautumiset WHERE signup_id = $signup_id";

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
