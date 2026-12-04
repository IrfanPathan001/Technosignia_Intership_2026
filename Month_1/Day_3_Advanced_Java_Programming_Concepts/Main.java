import java.util.ArrayList;
import java.util.HashMap;
import java.util.Collections;
import java.util.Comparator;
import java.util.Scanner;

// Student Class
class Student {

    int id;
    String name;
    double marks;

    Student(int id, String name, double marks) {
        this.id = id;
        this.name = name;
        this.marks = marks;
    }

    void display() {
        System.out.println("ID: " + id);
        System.out.println("Name: " + name);
        System.out.println("Marks: " + marks);
        System.out.println("---------------------");
    }
}

// Main Class
public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        ArrayList<Student> students = new ArrayList<>();
        HashMap<Integer, Student> studentMap = new HashMap<>();

        while (true) {

            System.out.println("\n===== STUDENT MANAGEMENT SYSTEM =====");
            System.out.println("1. Add Student");
            System.out.println("2. Display Students");
            System.out.println("3. Search by ID");
            System.out.println("4. Search by Name");
            System.out.println("5. Sort by Name");
            System.out.println("6. Sort by Marks");
            System.out.println("7. Exit");

            System.out.print("Enter your choice: ");

            try {
                int choice = Integer.parseInt(sc.nextLine());

                switch (choice) {

                    case 1:
                        try {
                            System.out.print("Enter Student ID: ");
                            int id = Integer.parseInt(sc.nextLine());

                            if (studentMap.containsKey(id)) {
                                System.out.println("ID already exists!");
                                break;
                            }

                            System.out.print("Enter Student Name: ");
                            String name = sc.nextLine().trim();

                            System.out.print("Enter Student Marks: ");
                            double marks = Double.parseDouble(sc.nextLine());

                            if (id <= 0 || name.isEmpty()
                                    || !Double.isFinite(marks)
                                    || marks < 0 || marks > 100) {
                                System.out.println("Invalid student details!");
                                break;
                            }

                            Student s = new Student(id, name, marks);

                            students.add(s);
                            studentMap.put(id, s);

                            System.out.println("Student added successfully!");

                        } catch (NumberFormatException e) {
                            System.out.println("Please enter valid numeric values!");
                        }
                        break;

                    case 2:
                        if (students.isEmpty()) {
                            System.out.println("No student records found!");
                        } else {
                            for (Student s : students) {
                                s.display();
                            }
                        }
                        break;

                    case 3:
                        try {
                            System.out.print("Enter Student ID to search: ");
                            int searchId = Integer.parseInt(sc.nextLine());

                            Student found = studentMap.get(searchId);

                            if (found != null) {
                                System.out.println("Student Found:");
                                found.display();
                            } else {
                                System.out.println("Student not found!");
                            }

                        } catch (NumberFormatException e) {
                            System.out.println("Invalid ID!");
                        }
                        break;

                    case 4:
                        System.out.print("Enter Student Name: ");
                        String searchName = sc.nextLine().trim();

                        boolean foundName = false;

                        for (Student s : students) {
                            if (s.name.equalsIgnoreCase(searchName)) {
                                s.display();
                                foundName = true;
                            }
                        }

                        if (!foundName) {
                            System.out.println("Student not found!");
                        }
                        break;

                    case 5:
                        Collections.sort(students,
                                Comparator.comparing(
                                        s -> s.name.toLowerCase()
                                ));

                        System.out.println("Students sorted by name!");

                        for (Student s : students) {
                            s.display();
                        }
                        break;

                    case 6:
                        Collections.sort(students,
                                Comparator.comparingDouble(s -> s.marks));

                        System.out.println("Students sorted by marks!");

                        for (Student s : students) {
                            s.display();
                        }
                        break;

                    case 7:
                        System.out.println("Thank you!");
                        sc.close();
                        return;

                    default:
                        System.out.println("Invalid choice!");
                }

            } catch (NumberFormatException e) {
                System.out.println("Please enter a valid menu choice!");
            }
        }
    }
}
