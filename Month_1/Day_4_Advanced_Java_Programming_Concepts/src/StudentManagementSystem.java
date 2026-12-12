
import java.util.*;
import java.io.*;
import java.nio.file.*;
import java.util.stream.Collectors;

public class StudentManagementSystem {

    static ArrayList<Student> students = new ArrayList<>();

    static HashMap<Integer, Student> studentMap = new HashMap<>();

    static Scanner sc = new Scanner(System.in);

    static final String FILE = "data/students.txt";

    // Add student
    public static void addStudent() {

        try {
            System.out.print("Enter Student ID: ");
            int id = Integer.parseInt(sc.nextLine());

            if (studentMap.containsKey(id)) {
                System.out.println("Student ID already exists!");
                return;
            }

            System.out.print("Enter Student Name: ");
            String name = sc.nextLine();

            System.out.print("Enter Course: ");
            String course = sc.nextLine();

            double[] marks = new double[3];

            for (int i = 0; i < marks.length; i++) {
                System.out.print("Enter Subject " + (i + 1) + " Marks: ");
                marks[i] = Double.parseDouble(sc.nextLine());
            }

            Student student = new Student(id, name, course, marks);

            students.add(student);
            studentMap.put(id, student);

            saveStudents();

            System.out.println("Student added successfully!");

        } catch (NumberFormatException e) {
            System.out.println("Error: Please enter valid numbers.");

        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());

        } catch (Exception e) {
            System.out.println("Something went wrong: " + e.getMessage());
        }
    }

    // Display all students
    public static void displayStudents() {

        if (students.isEmpty()) {
            System.out.println("No student records found.");
            return;
        }

        for (Student student : students) {
            student.display();
        }
    }

    // Search by ID using HashMap
    public static void searchById() {

        try {
            System.out.print("Enter Student ID: ");
            int id = Integer.parseInt(sc.nextLine());

            Student student = studentMap.get(id);

            if (student != null) {
                student.display();
            } else {
                System.out.println("Student not found!");
            }

        } catch (NumberFormatException e) {
            System.out.println("Invalid ID. Enter a number.");
        }
    }

    // Search by name using Streams
    public static void searchByName() {

        System.out.print("Enter Student Name: ");
        String name = sc.nextLine().trim();

        List<Student> result = students.stream()
            .filter(s -> s.getName().equalsIgnoreCase(name))
            .collect(Collectors.toList());

        if (result.isEmpty()) {
            System.out.println("Student not found!");
        } else {
            result.forEach(Student::display);
        }
    }

    // Sort by name
    public static void sortByName() {

        students.stream()
            .sorted(Comparator.comparing(
                Student::getName,
                String.CASE_INSENSITIVE_ORDER
            ))
            .forEach(Student::display);
    }

    // Sort by marks
    public static void sortByMarks() {

        students.stream()
            .sorted(Comparator.comparingDouble(
                Student::getAverage
            ).reversed())
            .forEach(Student::display);
    }

    // Display students who passed with average >= 40
    public static void showPassedStudents() {

        students.stream()
            .filter(s -> s.getAverage() >= 40)
            .forEach(Student::display);
    }

    // Save records in file
    public static void saveStudents() {

        try {
            Path path = Paths.get(FILE);

            Files.createDirectories(path.getParent());

            List<String> lines = new ArrayList<>();

            for (Student s : students) {

                String marks = Arrays.stream(s.getMarks())
                    .mapToObj(String::valueOf)
                    .collect(Collectors.joining(","));

                lines.add(s.getId() + "|" +
                    s.getName() + "|" +
                    s.getCourse() + "|" + marks);
            }

            Files.write(path, lines);

        } catch (IOException e) {
            System.out.println("File saving error: " + e.getMessage());
        }
    }

    // Load records from file
    public static void loadStudents() {

        Path path = Paths.get(FILE);

        if (!Files.exists(path)) {
            return;
        }

        try {
            List<String> lines = Files.readAllLines(path);

            for (String line : lines) {

                try {
                    String[] parts = line.split("\\|", -1);

                    int id = Integer.parseInt(parts[0]);
                    String name = parts[1];
                    String course = parts[2];

                    double[] marks = Arrays.stream(
                        parts[3].split(",")
                    ).mapToDouble(Double::parseDouble).toArray();

                    if (!studentMap.containsKey(id)) {
                        Student student =
                            new Student(id, name, course, marks);

                        students.add(student);
                        studentMap.put(id, student);
                    }

                } catch (Exception e) {
                    System.out.println("Skipping invalid record.");
                }
            }

        } catch (IOException e) {
            System.out.println("File reading error: " + e.getMessage());
        }
    }

    // Main method
    public static void main(String[] args) {

        loadStudents();

        while (true) {

            System.out.println("\n===== STUDENT MANAGEMENT SYSTEM =====");
            System.out.println("1. Add Student");
            System.out.println("2. Display All Students");
            System.out.println("3. Search Student By ID");
            System.out.println("4. Search Student By Name");
            System.out.println("5. Sort Students By Name");
            System.out.println("6. Sort Students By Marks");
            System.out.println("7. Display Passed Students");
            System.out.println("8. Exit");

            System.out.print("Enter your choice: ");

            try {
                int choice = Integer.parseInt(sc.nextLine());

                switch (choice) {

                    case 1:
                        addStudent();
                        break;

                    case 2:
                        displayStudents();
                        break;

                    case 3:
                        searchById();
                        break;

                    case 4:
                        searchByName();
                        break;

                    case 5:
                        sortByName();
                        break;

                    case 6:
                        sortByMarks();
                        break;

                    case 7:
                        showPassedStudents();
                        break;

                    case 8:
                        saveStudents();
                        System.out.println("Thank you! Application closed.");
                        sc.close();
                        return;

                    default:
                        System.out.println("Invalid choice! Try again.");
                }

            } catch (NumberFormatException e) {
                System.out.println("Please enter a valid menu number.");
            }
        }
    }
}
