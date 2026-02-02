<?php

$data = json_decode(file_get_contents("php://input"), true);

$userId = intval($data["userId"]);
$field = $data["field"];
$value = mysqli_real_escape_string($conn, $data["value"]);

$allowed = ["etunimi", "sukunimi", "email"];

if (!in_array($field, $allowed)) {
  echo json_encode(["success" => false, "error" => "Virheellinen kenttä"]);
  exit;
}
//Päivitetään käyttäjän tiedot
$sql = "UPDATE kayttajat SET $field='$value' WHERE kayttaja_id=$userId";

if (mysqli_query($conn, $sql)) {
  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false, "error" => "Tallennus epäonnistui"]);
}
?>