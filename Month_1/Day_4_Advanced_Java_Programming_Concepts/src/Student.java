
public class Student {

    private int id;
    private String name;
    private String course;
    private double[] marks;

    public Student(int id, String name, String course, double[] marks) {
        if (id <= 0) {
            throw new IllegalArgumentException("ID must be positive.");
        }

        if (name == null || name.trim().isEmpty()) {
            throw new IllegalArgumentException("Name cannot be empty.");
        }

        if (marks == null || marks.length == 0) {
            throw new IllegalArgumentException("Marks are required.");
        }

        for (double mark : marks) {
            if (mark < 0 || mark > 100) {
                throw new IllegalArgumentException(
                    "Marks must be between 0 and 100."
                );
            }
        }

        this.id = id;
        this.name = name.trim();
        this.course = course;
        this.marks = marks.clone();
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getCourse() {
        return course;
    }

    public double[] getMarks() {
        return marks.clone();
    }

    public double getTotalMarks() {
        double total = 0;

        for (double mark : marks) {
            total += mark;
        }

        return total;
    }

    public double getAverage() {
        return getTotalMarks() / marks.length;
    }

    public void display() {
        System.out.println("------------------------------");
        System.out.println("Student ID : " + id);
        System.out.println("Name       : " + name);
        System.out.println("Course     : " + course);
        System.out.println("Marks      : " +
        java.util.Arrays.toString(marks));
        System.out.println("Total      : " + getTotalMarks());
        System.out.println("Average    : " + getAverage());
        System.out.println("------------------------------");
    }
}
