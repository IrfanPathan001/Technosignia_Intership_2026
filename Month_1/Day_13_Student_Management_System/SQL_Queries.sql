USE student_management;

SELECT * FROM Students;

SELECT * FROM Students
WHERE age > 22;

SELECT * FROM Students
ORDER BY first_name ASC;

UPDATE Students
SET age = 25
WHERE student_id = 1;


SELECT
    Students.first_name,
    Students.last_name,
    Courses.course_name,
    Enrollments.enrollment_date
FROM Enrollments
INNER JOIN Students
ON Enrollments.student_id = Students.student_id
INNER JOIN Courses
ON Enrollments.course_id = Courses.course_id;