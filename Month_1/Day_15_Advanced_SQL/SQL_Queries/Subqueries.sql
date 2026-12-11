SELECT *
FROM Students
WHERE marks > (
    SELECT AVG(marks)
    FROM Students
);


SELECT *
FROM Students
WHERE marks = (
    SELECT MAX(marks)
    FROM Students
);

SELECT *
FROM Students
WHERE course_id = (
    SELECT course_id
    FROM Courses
    WHERE course_name = 'Java Full Stack'
);

SELECT student_name, marks
FROM Students
WHERE marks < (
    SELECT AVG(marks)
    FROM Students
);

SELECT *
FROM Courses
WHERE fees > (
    SELECT AVG(fees)
    FROM Courses
);