CREATE DATABASE StudentDB;
use StudentDB;

create table Students (
student_id int primary key auto_increment,
student_name varchar(100),
age int,
city varchar(50),
course_id int,
marks decimal(5,2)
);

CREATE TABLE Courses (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_name VARCHAR(100),
    fees DECIMAL(10,2)
);

INSERT INTO Courses (course_name, fees)
VALUES
('Java Full Stack', 25000),
('Python Development', 20000),
('React JS', 15000),
('SQL Database', 12000);

INSERT INTO Students
(student_name, age, city, course_id, marks)
VALUES
('Irfan', 22, 'Solapur', 1, 85),
('Rahul', 23, 'Pune', 2, 75),
('Amit', 21, 'Mumbai', 1, 90),
('Sneha', 22, 'Solapur', 3, 88),
('Priya', 24, 'Pune', 2, 65),
('Akash', 21, 'Mumbai', 4, 95),
('Neha', 23, 'Solapur', 1, 78);
