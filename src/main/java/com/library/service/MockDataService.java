package com.library.service;

import com.library.model.Book;
import com.library.model.BorrowTransaction;
import com.library.model.Student;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Service providing realistic mock data for books, students, and borrowing history.
 * Since this is a frontend-only prototype, data is maintained in-memory and injected into
 * Thymeleaf models for initial page rendering.
 */
@Service
public class MockDataService {

    private final List<Book> initialBooks = new ArrayList<>();
    private final List<Student> initialStudents = new ArrayList<>();
    private final List<BorrowTransaction> initialTransactions = new ArrayList<>();

    public MockDataService() {
        initSampleData();
    }

    private void initSampleData() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        LocalDate today = LocalDate.now();

        // 1. Initial 12 Sample Books across diverse academic categories
        initialBooks.add(new Book("BK-101", "Clean Code: A Handbook of Agile Software Craftsmanship",
                "Robert C. Martin", "Computer Science", "978-0132350884", 8, 5, "linear-gradient(135deg, #1e3a8a, #0284c7)"));

        initialBooks.add(new Book("BK-102", "Introduction to Algorithms (CLRS 4th Ed.)",
                "Thomas H. Cormen, Charles E. Leiserson", "Computer Science", "978-0262046305", 6, 2, "linear-gradient(135deg, #0f172a, #334155)"));

        initialBooks.add(new Book("BK-103", "Artificial Intelligence: A Modern Approach",
                "Stuart Russell, Peter Norvig", "Artificial Intelligence", "978-0134610993", 7, 0, "linear-gradient(135deg, #065f46, #0d9488)"));

        initialBooks.add(new Book("BK-104", "Designing Data-Intensive Applications",
                "Martin Kleppmann", "Data Science", "978-1449373320", 5, 3, "linear-gradient(135deg, #4c1d95, #7c3aed)"));

        initialBooks.add(new Book("BK-105", "Deep Learning (Adaptive Computation & ML)",
                "Ian Goodfellow, Yoshua Bengio", "Artificial Intelligence", "978-0262035613", 5, 4, "linear-gradient(135deg, #0e7490, #06b6d4)"));

        initialBooks.add(new Book("BK-106", "Linear Algebra and Its Applications (5th Ed.)",
                "Gilbert Strang", "Mathematics", "978-0030105678", 10, 8, "linear-gradient(135deg, #9a3412, #ea580c)"));

        initialBooks.add(new Book("BK-107", "University Physics with Modern Physics",
                "Hugh D. Young, Roger A. Freedman", "Physics", "978-0135159552", 6, 4, "linear-gradient(135deg, #1e293b, #475569)"));

        initialBooks.add(new Book("BK-108", "The Pragmatic Programmer: Your Journey To Mastery",
                "David Thomas, Andrew Hunt", "Computer Science", "978-0135957059", 8, 6, "linear-gradient(135deg, #1e40af, #3b82f6)"));

        initialBooks.add(new Book("BK-109", "Data Structures & Algorithm Analysis in Java",
                "Mark Allen Weiss", "Computer Science", "978-0132576277", 7, 3, "linear-gradient(135deg, #047857, #10b981)"));

        initialBooks.add(new Book("BK-110", "Modern Operating Systems (5th Ed.)",
                "Andrew S. Tanenbaum, Herbert Bos", "Computer Science", "978-0137618873", 6, 1, "linear-gradient(135deg, #374151, #6b7280)"));

        initialBooks.add(new Book("BK-111", "Database System Concepts (7th Ed.)",
                "Abraham Silberschatz, Henry F. Korth", "Computer Science", "978-0078022159", 9, 5, "linear-gradient(135deg, #115e59, #14b8a6)"));

        initialBooks.add(new Book("BK-112", "To Kill a Mockingbird",
                "Harper Lee", "Literature", "978-0060935467", 4, 3, "linear-gradient(135deg, #831843, #db2777)"));


        // 2. Initial Sample Students
        initialStudents.add(new Student("STU-2024-001", "Alex Rivera", "alex.rivera@college.edu",
                "Computer Science & Engineering", "B.Tech 3rd Year", "+1 (555) 234-5678"));

        initialStudents.add(new Student("STU-2024-002", "Priya Sharma", "priya.sharma@college.edu",
                "Artificial Intelligence & Data Science", "B.Tech 2nd Year", "+1 (555) 345-6789"));

        initialStudents.add(new Student("STU-2024-003", "Marcus Vance", "marcus.vance@college.edu",
                "Mechanical Engineering", "B.Tech 4th Year", "+1 (555) 456-7890"));


        // 3. Initial 5 Borrowing Transactions illustrating active, due soon, overdue, and returned states
        // Transaction 1: Active Loan (Clean Code, 10 days remaining)
        LocalDate issue1 = today.minusDays(4);
        LocalDate due1 = issue1.plusDays(14);
        initialTransactions.add(new BorrowTransaction("TXN-1001", "STU-2024-001", "BK-101",
                "Clean Code: A Handbook of Agile Software Craftsmanship", "Robert C. Martin", "Computer Science",
                issue1.format(formatter), due1.format(formatter), null, "ACTIVE", 10));

        // Transaction 2: Due Soon Loan (AI Modern Approach, 2 days remaining)
        LocalDate issue2 = today.minusDays(12);
        LocalDate due2 = issue2.plusDays(14);
        initialTransactions.add(new BorrowTransaction("TXN-1002", "STU-2024-001", "BK-103",
                "Artificial Intelligence: A Modern Approach", "Stuart Russell, Peter Norvig", "Artificial Intelligence",
                issue2.format(formatter), due2.format(formatter), null, "DUE_SOON", 2));

        // Transaction 3: Overdue Loan (Introduction to Algorithms, 6 days overdue)
        LocalDate issue3 = today.minusDays(20);
        LocalDate due3 = issue3.plusDays(14);
        initialTransactions.add(new BorrowTransaction("TXN-1003", "STU-2024-001", "BK-102",
                "Introduction to Algorithms (CLRS 4th Ed.)", "Thomas H. Cormen, Charles E. Leiserson", "Computer Science",
                issue3.format(formatter), due3.format(formatter), null, "OVERDUE", -6));

        // Transaction 4: Successfully Returned (The Pragmatic Programmer)
        LocalDate issue4 = today.minusDays(30);
        LocalDate due4 = issue4.plusDays(14);
        LocalDate ret4 = issue4.plusDays(11);
        initialTransactions.add(new BorrowTransaction("TXN-1004", "STU-2024-001", "BK-108",
                "The Pragmatic Programmer: Your Journey To Mastery", "David Thomas, Andrew Hunt", "Computer Science",
                issue4.format(formatter), due4.format(formatter), ret4.format(formatter), "RETURNED", 0));

        // Transaction 5: Successfully Returned (Linear Algebra)
        LocalDate issue5 = today.minusDays(45);
        LocalDate due5 = issue5.plusDays(14);
        LocalDate ret5 = issue5.plusDays(13);
        initialTransactions.add(new BorrowTransaction("TXN-1005", "STU-2024-001", "BK-106",
                "Linear Algebra and Its Applications (5th Ed.)", "Gilbert Strang", "Mathematics",
                issue5.format(formatter), due5.format(formatter), ret5.format(formatter), "RETURNED", 0));
    }

    public List<Book> getAllBooks() {
        return Collections.unmodifiableList(initialBooks);
    }

    public List<Student> getAllStudents() {
        return Collections.unmodifiableList(initialStudents);
    }

    public Student getDefaultStudent() {
        return initialStudents.get(0); // Alex Rivera
    }

    public List<BorrowTransaction> getAllTransactions() {
        return Collections.unmodifiableList(initialTransactions);
    }

    public List<BorrowTransaction> getActiveIssuedBooks() {
        List<BorrowTransaction> active = new ArrayList<>();
        for (BorrowTransaction tx : initialTransactions) {
            if (!tx.isReturned()) {
                active.add(tx);
            }
        }
        return active;
    }
}
