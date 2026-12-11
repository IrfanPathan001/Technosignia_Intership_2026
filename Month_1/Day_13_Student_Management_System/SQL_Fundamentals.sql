CREATE DATABASE IF NOT EXISTS school_db;
show databases;
USE school_db;
s
CREATE TABLE courses (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_name VARCHAR(100) NOT NULL,
    department VARCHAR(50) NOT NULL,
    credits INT NOT NULL CHECK (credits > 0)
);

CREATE TABLE students (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    age INT CHECK (age >= 16),
    gpa DECIMAL(3, 2) DEFAULT 0.00,
    enrollment_date DATE NOT NULL,
    course_id INT,
    CONSTRAINT fk_student_course
        FOREIGN KEY (course_id) REFERENCES courses(course_id)
        ON UPDATE CASCADE
        ON DELETE SET NULL
);


INSERT INTO courses (course_name, department, credits) VALUES
('Database Management Systems', 'Computer Science', 4),
('Data Structures & Algorithms', 'Computer Science', 4),
('Linear Algebra', 'Mathematics', 3),
('Digital Electronics', 'Electronics', 3);

INSERT INTO students (full_name, email, age, gpa, enrollment_date, course_id) VALUES
('Aarav Sharma', 'aarav.sharma@example.com', 20, 8.75, '2025-07-15', 1),
('Priya Nair', 'priya.nair@example.com', 21, 9.20, '2025-07-15', 1),
('Rohan Kulkarni', 'rohan.k@example.com', 19, 7.80, '2025-08-01', 2),
('Sneha Patil', 'sneha.patil@example.com', 22, 8.40, '2024-07-20', 3),
('Vikram Joshi', 'vikram.joshi@example.com', 20, 6.95, '2025-08-05', 4),
('Ananya Verma', 'ananya.verma@example.com', 21, 9.45, '2024-07-20', 2);

Select * from courses;
select * from students;


SELECT full_name, email
FROM students
WHERE full_name LIKE '%a%';

SELECT student_id, full_name, gpa
FROM students
ORDER BY gpa DESC, full_name ASC
LIMIT 3;

ALTER TABLE students
ADD COLUMN phone_number VARCHAR(15);

ALTER TABLE students
MODIFY COLUMN phone_number VARCHAR(20);

ALTER TABLE students
DROP COLUMN phone_number;

UPDATE students
SET gpa = 8.90, course_id = 1
WHERE student_id = 3;

select * from students;