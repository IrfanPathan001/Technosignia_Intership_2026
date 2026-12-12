package com.example.BackendApplications.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.BackendApplications.entity.Student;
import com.example.BackendApplications.repository.StudentRepository;

@Service
public class StudentService {
    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }
    public List<Student> getAllStudents() { return repository.findAll(); }
    public Student getStudentById(Long id) {
        return repository.findById(id).orElseThrow(() -> new RuntimeException("Student not found: " + id));
    }
    public Student addStudent(Student student) { return repository.save(student); }
    public Student updateStudent(Long id, Student updated) {
        Student existing = getStudentById(id);
        existing.setName(updated.getName());
        existing.setEmail(updated.getEmail());
        existing.setCourse(updated.getCourse());
        return repository.save(existing);
    }
    public void deleteStudent(Long id) {
        Student existing = getStudentById(id);
        repository.delete(existing);
    }
}
