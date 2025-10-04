package com.arunraj.sm_system.controller;

import com.arunraj.sm_system.exception.StudentNotFoundException;
import com.arunraj.sm_system.model.Student;
import com.arunraj.sm_system.response.ApiResponse;
import com.arunraj.sm_system.service.IStudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("http://localhost:3000")
@RestController
@RequiredArgsConstructor
@RequestMapping("/students")
public class StudentController {

    private final IStudentService studentService;

    @GetMapping
    public ResponseEntity<List<Student>> getStudents() {
        return new ResponseEntity<>(studentService.getStudents(), HttpStatus.FOUND);
    }

    @PostMapping
    public Student addStudent(@RequestBody Student student) {
        return studentService.addStudent(student);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<ApiResponse> updateStudent(@RequestBody Student student, @PathVariable Long id) {
        try{
            Student st = studentService.updateStudent(student, id);
            return ResponseEntity.ok(new ApiResponse("Update Student Success!", st));
        }
        catch (StudentNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE).body(new ApiResponse(e.getMessage(), null));
        }

    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<ApiResponse> deleteStudent(@PathVariable Long id) {
        try {
            studentService.deleteStudent(id);
            return ResponseEntity.ok(new ApiResponse("Delete Student Success!", null));
        } catch (StudentNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE).body(new ApiResponse(e.getMessage(), null));
        }
    }

    @GetMapping("/student/{id}")
    public ResponseEntity<ApiResponse> getStudentById(@PathVariable Long id) {
        try {
            Student st = studentService.getStudentById(id);
            return ResponseEntity.ok(new ApiResponse("Success!", st));
        } catch (StudentNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE).body(new ApiResponse(e.getMessage(), null));
        }
    }
}
