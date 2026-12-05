package Month_1.Day_2_java_Programing_Fundamntals;

import java.util.Scanner;

public class Reverse_Number {
     public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        long original = num;
        long temp = Math.abs(original);
        long reverse = 0;

        while (temp != 0) {
            long digit = temp % 10;
            reverse = reverse * 10 + digit;
            temp = temp / 10;
        }

        if (original < 0) {
            reverse = -reverse;
        }

        System.out.println("Reverse number is: " + reverse);

        sc.close();
    }
}
