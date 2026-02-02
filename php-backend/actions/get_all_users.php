<?php

//Haetaan kaikki käyttäjät paitsi admin-tili
$sql = "SELECT kayttaja_id, etunimi, sukunimi, email, ktunnus, liittynyt 
        FROM kayttajat 
        WHERE ktunnus != 'admin' 
        ORDER BY liittynyt DESC";
$result = mysqli_query($conn, $sql);

$users = [];
while ($row = mysqli_fetch_assoc($result)) {
    $users[] = $row;
}

echo json_encode(["success" => true, "users" => $users]);

mysqli_close($conn);
?>
