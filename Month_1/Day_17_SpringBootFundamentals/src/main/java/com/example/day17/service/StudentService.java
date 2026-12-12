
package com.example.day17.service;

import java.util.Arrays;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.day17.model.Student;

@Service
public class StudentService {

    public List<Student> getAllStudents() {

        return Arrays.asList(
            new Student(1, "Irfan Pathan", "irfan@gmail.com", "Java Full Stack"),
            new Student(2, "Rahul Sharma", "rahul@gmail.com", "Python"),
            new Student(3, "Amit Patil", "amit@gmail.com", "Java")
        );
    }
}
