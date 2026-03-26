CREATE TABLE users (
    code INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    middle_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    username VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    email_address VARCHAR(150) NOT NULL,
    mobile_no VARCHAR(11) NOT NULL,
    status VARCHAR(1) NOT NULL,
    create_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 

INSERT INTO users (first_name, middle_name, last_name, username, password, email_address, mobile_no, status, create_date) 
VALUES ('Nathaniel Aron', 'S', 'Ababat', 'admin', 'admin123', 'admin@gmail.com', '0999-999-9999', 'A', '3-12-2026');