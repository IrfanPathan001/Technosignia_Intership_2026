
package in.strikes;

public class Employee {

    int employeeId;
    String name;
    String company;
    int salary;

    void displayEmployee() {

        System.out.println("Employee Details");
        System.out.println("Employee ID: " + employeeId);
        System.out.println("Name: " + name);
        System.out.println("Company: " + company);
        System.out.println("Salary: " + salary);
    }
}
