ALTER TABLE Students
ADD CONSTRAINT fk_student_course
FOREIGN KEY (course_id)
REFERENCES Courses(course_id);

CREATE TABLE Enrollment (
    enrollment_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT,
    course_id INT,

    FOREIGN KEY (student_id)
    REFERENCES Students(student_id),

    FOREIGN KEY (course_id)
    REFERENCES Courses(course_id)
);