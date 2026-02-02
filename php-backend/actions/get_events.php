<?php

// Haetaan tapahtumien tiedot
$sql = "SELECT 
          tapahtuma_id AS id,
          ajankohta AS date,
          nimi AS title,
          kuvaus AS text
        FROM tapahtumat
        ORDER BY ajankohta ASC";

$result = mysqli_query($conn, $sql);

$events = [];

while ($row = mysqli_fetch_assoc($result)) {
    $events[] = $row;
}

// Palautetaan yhtenäinen JSON-rakenne
echo json_encode([
    "success" => true,
    "events" => $events
]);

mysqli_close($conn);
?>
