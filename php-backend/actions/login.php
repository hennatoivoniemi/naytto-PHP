<?php

$data = json_decode(file_get_contents("php://input"), true);
if (!$data) {
    echo json_encode(["success" => false, "error" => "Virheellinen data"]);
    exit;
}

$ktunnus = mysqli_real_escape_string($conn, $data["ktunnus"] ?? "");
$salasana = $data["salasana"] ?? "";

//Haetaan tietokannasta käyttäjän syöttämiä tietoja vastaavan käyttäjän tiedot
$sql = "SELECT kayttaja_id, ktunnus, ss FROM kayttajat WHERE ktunnus='$ktunnus' LIMIT 1";
$result = mysqli_query($conn, $sql);

//Varoitus jos käyttäjätunnus tai salasana on väärin
if (mysqli_num_rows($result) !== 1) {
    echo json_encode(["success" => false, "error" => "Väärä käyttäjätunnus tai salasana"]);
    exit;
}

$user = mysqli_fetch_assoc($result);

if (!password_verify($salasana, $user["ss"])) {
    echo json_encode(["success" => false, "error" => "Väärä käyttäjätunnus tai salasana"]);
    exit;
}

echo json_encode([
    "success" => true,
    "user" => [
        "id" => $user["kayttaja_id"],
        "ktunnus" => $user["ktunnus"]
    ]
]);

mysqli_close($conn);
?>