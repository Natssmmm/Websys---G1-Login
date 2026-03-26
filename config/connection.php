<?php
    // connection.php
    $host       = "localhost";
    $db         = "G1";
    $user       = "root";
    $password   = "";

    try {
        $connection = new PDO("mysql:host=$host;dbname=$db", $user, $password);
        //echo "Connection Successful!";
    } catch(PDOException $err) {
        echo "Error: " . $err->getMessage();
    }
?>