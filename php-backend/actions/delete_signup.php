<?php

$data = json_decode(file_get_contents("php://input"), true);
$signup_id = intval($data["signup_id"] ?? 0);

//Poistetaan ilmoittautuminen tapahtumaan
$sql = "DELETE FROM ilmoittautumiset WHERE signup_id = $signup_id";

if (mysqli_query($conn, $sql)) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false]);
}

mysqli_close($conn);
?>