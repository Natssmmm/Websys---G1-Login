<?php
    // login.php
    include("../config/connection.php");

    header('Content-Type: application/json');

    try {
        $email = $_POST["email"];
        $password = $_POST["password"];

        if (empty($email) || empty($password)) {
            echo json_encode(["success" => false, "message" => "Email and password are required"]);
            exit;
        }

        $query = "SELECT * FROM users WHERE email_address = ? AND password = ? AND status = 'A'";
        $statement = $connection->prepare($query);
        $statement->execute([$email, $password]);

        $user = $statement->fetch(PDO::FETCH_ASSOC);

        if ($user) {
            echo json_encode(["success" => true, "user" => $user]);
        } else {
            echo json_encode(["success" => false, "message" => "Invalid email or password"]);
        }
    } catch (PDOException $err) {
        echo json_encode(["success" => false, "message" => $err->getMessage()]);
    }
?>