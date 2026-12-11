SELECT
    Students.student_id,
    Students.student_name,
    Courses.course_name
FROM Students
INNER JOIN Courses
ON Students.course_id = Courses.course_id;

SELECT
    Students.student_name,
    Courses.course_name
FROM Students
LEFT JOIN Courses
ON Students.course_id = Courses.course_id;

SELECT
    Students.student_name,
    Courses.course_name
FROM Students
RIGHT JOIN Courses
ON Students.course_id = Courses.course_id;

SELECT
    s.student_name,
    c.course_name,
    c.fees
FROM Students s
INNER JOIN Courses c
ON s.course_id = c.course_id;

