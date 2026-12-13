class Empolyee{ 
    String company = "Infosys"; 
 
    void work(){ 
        System.out.println("Employee is working"); 
    } 
} 
 
class Manager extends Empolyee{ 
    void manage(){ 
        System.out.println("manager is manage the team"); 
    } 
} 
public class Inheritance { 
    public static void main(String[] args) { 
 
        Manager a = new Manager (); 
        System.out.println(a.company); 
        a.manage(); 
        a.work(); 
 
    } 
} 

 
