<?php

$sql = "
SELECT
  t.tapahtuma_id,
  t.nimi,
  t.ajankohta,
  i.signup_id,
  k.kayttaja_id,
  k.etunimi,
  k.sukunimi
FROM tapahtumat t
LEFT JOIN ilmoittautumiset i ON t.tapahtuma_id = i.tapahtuma_id
LEFT JOIN kayttajat k ON i.kayttaja_id = k.kayttaja_id
ORDER BY t.ajankohta
";

$result = mysqli_query($conn, $sql);

$events = [];

while ($row = mysqli_fetch_assoc($result)) {
    $id = $row["tapahtuma_id"];

    if (!isset($events[$id])) {
        $events[$id] = [
            // 🔥 NÄMÄ VASTAAVAT FRONTIA
            "id" => $id,
            "title" => $row["nimi"],
            "date" => $row["ajankohta"],
            "signups" => []
        ];
    }

    if ($row["signup_id"]) {
        $events[$id]["signups"][] = [
            "signup_id" => $row["signup_id"],
            "kayttaja_id" => $row["kayttaja_id"],
            "etunimi" => $row["etunimi"],
            "sukunimi" => $row["sukunimi"]
        ];
    }
}

echo json_encode([
    "success" => true,
    "events" => array_values($events)
]);

mysqli_close($conn);
?>