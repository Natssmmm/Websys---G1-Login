<?php
    // create-user.php
    include("../config/connection.php");

    header('Content-Type: application/json');

    try {
        $first_name = $_POST["first_name"] ?? '';
        $middle_name = $_POST["middle_name"] ?? '';
        $last_name = $_POST["last_name"] ?? '';
        $username = $_POST["username"] ?? '';
        $password = $_POST["password"] ?? '';
        $email_address = $_POST["email_address"] ?? '';
        $mobile_no = $_POST["mobile_no"] ?? '';

        if (empty($first_name) || empty($last_name) || empty($email_address) || empty($password)) {
            echo json_encode(["success" => false, "message" => "Missing required fields", "debug" => $_POST]);
            exit;
        }

        $query = "INSERT INTO users (first_name, middle_name, last_name, username, password, email_address, mobile_no, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'A')";
        $statement = $connection->prepare($query);
        $statement->execute([
            $first_name,
            $middle_name,
            $last_name,
            $username,
            $password,
            $email_address,
            $mobile_no
        ]);

        $last_id = $connection->lastInsertId();
        echo json_encode(["success" => true, "last_id" => $last_id]);
    } catch (PDOException $err) {
        echo json_encode(["success" => false, "message" => $err->getMessage()]);
    }
?>