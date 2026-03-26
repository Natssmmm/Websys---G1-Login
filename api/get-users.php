<?php
    // get-users.php
    include("../config/connection.php");

    $query = "SELECT * FROM users";
    $statement = $connection->prepare($query);
    $statement->execute(); // page run ng query

    $result = $statement->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($result);
?>