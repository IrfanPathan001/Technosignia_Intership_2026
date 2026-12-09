
USE student_management;

INSERT INTO Students
(first_name, last_name, email, phone, age)
VALUES
('Irfan', 'Pathan', 'irfan@gmail.com', '9876543210', 23),
('Rahul', 'Sharma', 'rahul@gmail.com', '9876543211', 22),
('Amit', 'Patil', 'amit@gmail.com', '9876543212', 24),
('Priya', 'Deshmukh', 'priya@gmail.com', '9876543213', 21),
('Sneha', 'Khan', 'sneha@gmail.com', '9876543214', 22);



INSERT INTO Courses
(course_name, duration, fees)
VALUES
('Java Full Stack', '6 Months', 25000.00),
('Python Programming', '3 Months', 15000.00),
('Web Development', '4 Months', 18000.00),
('Data Analytics', '5 Months', 22000.00),
('React Development', '3 Months', 12000.00);



INSERT INTO Enrollments
(student_id, course_id, enrollment_date)
VALUES
(1, 1, '2026-12-01'),
(2, 2, '2026-12-02'),
(3, 3, '2026-12-03'),
(4, 4, '2026-12-04'),
(5, 5, '2026-12-05');

