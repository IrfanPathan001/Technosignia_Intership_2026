
SELECT * FROM students;


SELECT 
    s.student_id,
    s.full_name,
    s.gpa,
    c.course_name,
    c.department
FROM students s
LEFT JOIN courses c ON s.course_id = c.course_id;


SELECT full_name, email, gpa
FROM students
WHERE gpa >= 8.50
ORDER BY gpa DESC;


SELECT full_name, age, gpa, course_id
FROM students
WHERE age >= 20 AND course_id IN (1, 2);


SELECT full_name, email
FROM students
WHERE full_name LIKE '%a%';


SELECT student_id, full_name, gpa
FROM students
ORDER BY gpa DESC, full_name ASC
LIMIT 3;