CREATE INDEX idx_student_name
ON Students(student_name);

CREATE INDEX idx_student_city
ON Students(city);

SELECT *
FROM Students
WHERE city = 'Solapur';

SHOW INDEX FROM Students;

DROP INDEX idx_student_city
ON Students;

