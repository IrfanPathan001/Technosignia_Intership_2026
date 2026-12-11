SELECT city, COUNT(*) AS Total_Students
FROM Students
GROUP BY city;

SELECT city, AVG(marks) AS Average_Marks
FROM Students
GROUP BY city;

SELECT city, COUNT(*) AS Total_Students
FROM Students
GROUP BY city
HAVING COUNT(*) > 2;

SELECT course_id, AVG(marks) AS Average_Marks
FROM Students
GROUP BY course_id
HAVING AVG(marks) > 80;

