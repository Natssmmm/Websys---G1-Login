<?php
    $password = 'admin123';
    $hassped_pass = password_hash($password, PASSWORD_DEFAULT);
    echo $hassped_pass;
?>