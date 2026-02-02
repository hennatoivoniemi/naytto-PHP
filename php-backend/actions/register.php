<?php

$errmsg_arr = array();
$errflag = false;

ini_set('display_errors', 1);
error_reporting(E_ALL);

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode([
        "success" => false,
        "error" => "Ei saatu JSON-dataa"
    ]);
    exit;
}

$etunimi   = mysqli_real_escape_string($conn, $data["etunimi"] ?? "");
$sukunimi   = mysqli_real_escape_string($conn, $data["sukunimi"] ?? "");
$email  = mysqli_real_escape_string($conn, $data["email"] ?? "");
$ktunnus = mysqli_real_escape_string($conn, $data["ktunnus"] ?? "");
$salasana= mysqli_real_escape_string($conn, $data["salasana"] ?? "");
$salasana2 = mysqli_real_escape_string($conn, $data["salasana2"] ?? "");

// Tarkistetaan onko tiedot täytetty ja täsmääkö salasanat:
if ($etunimi == '') { $errmsg_arr[] = 'First name missing'; $errflag = true; }
if ($sukunimi == '') { $errmsg_arr[] = 'Last name missing'; $errflag = true; }
if ($email == '') { $errmsg_arr[] = 'Email address missing'; $errflag = true; }
if ($ktunnus == '') { $errmsg_arr[] = 'Login missing'; $errflag = true; }
if ($salasana == '') { $errmsg_arr[] = 'Password missing'; $errflag = true; }
if ($salasana2 == '') { $errmsg_arr[] = 'Confirm password missing'; $errflag = true; }
if ($salasana !== $salasana2) { $errmsg_arr[] = 'Passwords do not match'; $errflag = true; }

// Tarkista onko käyttäjätunnus vapaana:
$qry = "SELECT ktunnus FROM kayttajat WHERE ktunnus='$ktunnus' LIMIT 1";
$result = mysqli_query($conn, $qry);
if (mysqli_num_rows($result) > 0) {
    $errmsg_arr[] = 'Login already in use';
    $errflag = true;
}
mysqli_free_result($result);

if ($errflag) {
    echo json_encode([
        "success" => false,
        "error" => implode(", ", $errmsg_arr)
    ]);
    exit;
}

// Muuta salasanan hashiksi
$hash = password_hash($salasana, PASSWORD_DEFAULT);

//Lisätään uuden käyttäjän tiedot tietokantaan
$sql = "INSERT INTO kayttajat (etunimi, sukunimi, email, ktunnus, ss, liittynyt)
        VALUES ('$etunimi', '$sukunimi',  '$email', '$ktunnus', '$hash', NOW())";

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