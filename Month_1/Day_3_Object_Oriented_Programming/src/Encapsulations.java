class Student { 
 
    private int rollno; 
    private String name; 
     
   public void setRollno(int r) { 
        rollno = r; 
    } 
 
    public void setName(String n) { 
        name = n; 
    } 
     
   public int getRollno() { 
        return rollno; 
    } 
 
    public String getName() { 
        return name; 
    } 
} 
 
 
public class Encapsulations { 
    public static void main(String[] args) { 
        Student s1 = new Student(); 
 
        s1.setRollno(101); 
        s1.setName("Irfan"); 
 
        System.out.println("Roll No: " + s1.getRollno()); 
        System.out.println("Name: " + s1.getName()); 
 
    } 
 
} 

 