
import java.util.*;

public class diamondjava {
    public static void diamond(int n) {
        // 1st half
        for(int i = 1; i <= n; i++) {
            // Spaces
            for(int j = 1; j <= (n - i); j++) {
                System.out.print(" ");
            }

            // Stars
            for(int j = 1; j <= (2 * i) - 1; j++) {
                System.out.print("*");
            }

            System.out.println();
        }

        // 2nd half
        for(int i = n - 1; i >= 1; i--) {  // Fix: Start from n-1 to 1
            // Spaces
            for(int j = 1; j <= (n - i); j++) {
                System.out.print(" ");
            }

            // Stars
            for(int j = 1; j <= (2 * i) - 1; j++) {
                System.out.print("*");
            }

            System.out.println();
        }
    }

    public static void main(String args[]) {
        diamond(9);
    }
}
