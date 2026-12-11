SELECT student_name, COUNT(*) AS Total
FROM Students
GROUP BY student_name
HAVING COUNT(*) > 1;

SELECT city, COUNT(*) AS Total
FROM Students
GROUP BY city
HAVING COUNT(*) > 1;

DESC Students;

DESC Courses;