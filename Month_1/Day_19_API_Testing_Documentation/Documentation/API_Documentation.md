
# Student Management API Documentation

## 1. Introduction

This API is developed using Spring Boot to perform CRUD operations on student records.

## 2. Base URL

http://localhost:8080/api/students

## 3. Technologies Used

- Java
- Spring Boot
- MySQL
- Postman
- Swagger/OpenAPI

## 4. API Endpoints

### 1. Create Student

- Method: POST
- URL: /api/students
- Description: Creates a new student.

Request Body:

{
  "name": "Irfan Pathan",
  "email": "irfan@gmail.com",
  "course": "Full Stack Java Development"
}

### 2. Get All Students

- Method: GET
- URL: /api/students
- Description: Retrieves all students.

### 3. Get Student By ID

- Method: GET
- URL: /api/students/{id}
- Description: Retrieves a student using ID.

### 4. Update Student

- Method: PUT
- URL: /api/students/{id}
- Description: Updates existing student details.

Request Body:

{
  "name": "Irfan Tayyab",
  "email": "irfan.tayyab@gmail.com",
  "course": "Java Full Stack"
}

### 5. Delete Student

- Method: DELETE
- URL: /api/students/{id}
- Description: Deletes a student using ID.

## 5. HTTP Status Codes

| Code | Description |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Internal Server Error |

## 6. API Testing

All endpoints can be tested using Postman.

Testing includes:
- Successful API requests
- Invalid input testing
- Missing student ID testing
- Response validation

## 7. Swagger Documentation

Swagger UI URL:

http://localhost:8080/swagger-ui/index.html

## 8. Database

Database: MySQL

Database Name: student_db
