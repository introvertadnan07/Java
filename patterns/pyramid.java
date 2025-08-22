import java.util.*;

public class Pyramid {
    public static void fullPyramid(int n) {
        for (int i = 1; i <= n; i++) {
            // Printing spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print("  ");
            }
            // Printing numbers
            for (int j = 1; j <= (2 * i - 1); j++) {
                System.out.print(j + " ");
            }
            System.out.println();
        }
    }

    public static void main(String args[]) {
        fullPyramid(5); // Change the number to adjust the height of the pyramid
    }
}
