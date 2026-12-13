package in.strikes; 
 
class Student{ 
    int rollno; 
    String name; 
    String course; 
 
    Student(int rollno, String name, String course){ 
        this.rollno = rollno; 
        this.name = name; 
        this.course = course; 
 
    } 
 
void dispalyInformations() { 
    System.out.println("Roll No: " + rollno); 
    System.out.println("Name: " + name); 
    System.out.println("Course: " + course); 
   } 
} 
public class Constructors { 
    public static void main(String[] args) { 
        Student a = new Student(101, "irfan", "java"); 
        a.dispalyInformations(); 
    } 
 
} 
