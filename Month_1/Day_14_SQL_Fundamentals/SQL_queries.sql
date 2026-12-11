
ALTER TABLE students
ADD COLUMN phone_number VARCHAR(15);

ALTER TABLE students
MODIFY COLUMN phone_number VARCHAR(20);

ALTER TABLE students
DROP COLUMN phone_number;

