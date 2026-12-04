import java.util.Scanner;

public class Q3_Factorial {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int n = sc.nextInt();

        long fact = 1;

        if (n < 0) {
            System.out.println("Factorial is not defined for negative numbers.");
        } else if (n > 20) {
            System.out.println("Number is too large for long datatype.");
        } else {
            for (int i = 1; i <= n; i++) {
                fact = fact * i;
            }

            System.out.println("Factorial of " + n + " = " + fact);
        }

        sc.close();
    }
}