<?php

$data = json_decode(file_get_contents("php://input"), true);

$tapahtuma_id = (int)($data["tapahtuma_id"] ?? 0);
$kayttaja_id = (int)($data["kayttaja_id"] ?? 0);

if (!$tapahtuma_id || !$kayttaja_id) {
    echo json_encode(["success" => false, "error" => "Puuttuvat tiedot"]);
    exit;
}

/* Tarkistus onko käyttäjä jo ilmoittautunut kyseiseen tapahtumaan*/
$checkSql = "
    SELECT signup_id 
    FROM ilmoittautumiset 
    WHERE tapahtuma_id = $tapahtuma_id 
    AND kayttaja_id = $kayttaja_id
    LIMIT 1
";
$checkResult = mysqli_query($conn, $checkSql);

if (mysqli_num_rows($checkResult) > 0) {
    echo json_encode([
        "success" => false,
        "error" => "Olet jo ilmoittautunut tähän tapahtumaan"
    ]);
    exit;
}

/* Lisätään ilmoittautuminen */
$insertSql = "
    INSERT INTO ilmoittautumiset (tapahtuma_id, kayttaja_id)
    VALUES ($tapahtuma_id, $kayttaja_id)
";

if (mysqli_query($conn, $insertSql)) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode([
        "success" => false,
        "error" => mysqli_error($conn)
    ]);
}

mysqli_close($conn);
?>