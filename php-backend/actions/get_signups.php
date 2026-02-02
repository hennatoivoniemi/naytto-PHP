<?php

$data = json_decode(file_get_contents("php://input"), true);
$kayttaja_id = intval($data["userId"] ?? 0);

//Haetaan kaikki ilmoittautumiset
$sql = "
SELECT 
    i.signup_id,
    t.nimi,
    t.ajankohta
FROM ilmoittautumiset i
JOIN tapahtumat t ON i.tapahtuma_id = t.tapahtuma_id
WHERE i.kayttaja_id = $kayttaja_id
ORDER BY t.ajankohta
";

$result = mysqli_query($conn, $sql);
$signups = [];

while ($row = mysqli_fetch_assoc($result)) {
    $signups[] = $row;
}

echo json_encode([
    "success" => true,
    "signups" => $signups
]);

mysqli_close($conn);
?>