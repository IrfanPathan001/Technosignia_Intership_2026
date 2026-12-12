# Day 16 - Backend Applications Project

A basic Spring Boot Student Management REST API using Spring Web, Spring Data JPA and an in-memory H2 database.

## Requirements
- JDK 21 or newer (the project is configured for Java 21)
- Internet connection for the first Maven/dependency download

## Run in Windows PowerShell
Open this project folder in VS Code, then run:

```powershell
.\mvnw.cmd spring-boot:run
```

The included launcher downloads Maven 3.9.11 into your user `.m2` folder on its first run. You do not need to install Maven globally.

## API endpoints
Base URL: `http://localhost:8080/api/students`

| Method | URL | Purpose |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/1` | Get student by ID |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/1` | Update a student |
| DELETE | `/api/students/1` | Delete a student |

POST/PUT JSON example:

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "course": "Java Full Stack"
}
```

The H2 database is in-memory, so records are reset when the application stops. H2 console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:studentdb`, username: `sa`, password blank).
