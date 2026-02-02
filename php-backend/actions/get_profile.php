<?php

$data = json_decode(file_get_contents("php://input"), true);
if (!$data || !isset($data["userId"])) {
    echo json_encode([
        "success" => false,
        "error" => "Käyttäjän id puuttuu"
    ]);
    exit;
}

$userId = (int)$data["userId"];

//Haetaan kirjautuneen käyttäjän tiedot
$sql = "
    SELECT 
        kayttaja_id,
        etunimi,
        sukunimi,
        email,
        ktunnus,
        liittynyt
    FROM kayttajat
    WHERE kayttaja_id = $userId
    LIMIT 1
";

$result = mysqli_query($conn, $sql);

if (mysqli_num_rows($result) !== 1) {
    echo json_encode([
        "success" => false,
        "error" => "Käyttäjää ei löytynyt"
    ]);
    exit;
}

$user = mysqli_fetch_assoc($result);

echo json_encode([
    "success" => true,
    "user" => $user
]);

mysqli_close($conn);
