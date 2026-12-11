
UPDATE students
SET gpa = 8.90, course_id = 1
WHERE student_id = 3;


UPDATE students
SET gpa = LEAST(10.00, gpa + 0.10)
WHERE enrollment_date < '2025-01-01';