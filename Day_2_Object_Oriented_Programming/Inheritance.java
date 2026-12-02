class Employee {

    int id;
    String name;
    double salary;

    void setEmployeeDetails(int id, String name, double salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    void displayEmployee() {
        System.out.println("Employee ID: " + id);
        System.out.println("Employee Name: " + name);
        System.out.println("Salary: " + salary);
    }
}

class Manager extends Employee {

    String department;

    void setDepartment(String department) {
        this.department = department;
    }

    void displayManager() {
        displayEmployee();
        System.out.println("Department: " + department);
    }
}
public class Inheritance {
      public static void main(String[] args) {

        Manager m1 = new Manager();

        m1.setEmployeeDetails(101, "Irfan", 50000);
        m1.setDepartment("Development");

        System.out.println("=== Manager Details ===");

        m1.displayManager();
    }
}
