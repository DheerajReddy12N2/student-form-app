CREATE DATABASE student_db;

USE student_db;

CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  roll_number VARCHAR(50),
  age INT,
  gender VARCHAR(10)
);
