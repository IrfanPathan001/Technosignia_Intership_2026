class Student {
    int studentId;
    String studentName;
    double marks;

    void displayStudent() {
        System.out.println("Student ID: " + studentId);
        System.out.println("Student Name: " + studentName);
        System.out.println("Marks: " + marks);
    }
}

class Employee {
    int employeeId;
    String employeeName;
    double salary;

    void displayEmployee() {
        System.out.println("Employee ID: " + employeeId);
        System.out.println("Employee Name: " + employeeName);
        System.out.println("Salary: " + salary);
    }
}
public class Student_Employee {
     public static void main(String[] args) {

        Student s1 = new Student();

        s1.studentId = 101;
        s1.studentName = "Irfan";
        s1.marks = 85.5;

        Employee e1 = new Employee();

        e1.employeeId = 201;
        e1.employeeName = "Rahul";
        e1.salary = 35000;

        System.out.println("=== Student Details ===");
        s1.displayStudent();

        System.out.println("\n=== Employee Details ===");
        e1.displayEmployee();
    }
}
