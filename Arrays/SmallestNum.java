import java.util.*;

public class SmallestNum {
    public static int getSmallest(int numbers[]) {
        int smallestNum = Integer.MAX_VALUE; // Initialize with the largest possible integer

        for (int i = 0; i < numbers.length; i++) {
            if (smallestNum > numbers[i]) {
                smallestNum = numbers[i];
            }
        }

        return smallestNum;
    }

    public static void main(String args[]) {
        int numbers[] = {1, 2, 6, 3, 5};
        System.out.println("Smallest value is: " + getSmallest(numbers)); // FIX: Added ';'
    }
}
