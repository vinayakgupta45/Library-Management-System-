package com.library.controller;

import com.library.model.Book;
import com.library.model.BorrowTransaction;
import com.library.model.Student;
import com.library.service.MockDataService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Controller serving all frontend pages for the Library Management System.
 * Injects realistic mock data into Thymeleaf models for initial page rendering.
 * All dynamic changes (issue, return, add book, register) are simulated smoothly
 * on the client-side via JavaScript and localStorage.
 */
@Controller
public class LibraryPageController {

    private final MockDataService mockDataService;

    @Autowired
    public LibraryPageController(MockDataService mockDataService) {
        this.mockDataService = mockDataService;
    }

    /**
     * Home / Login Page
     */
    @GetMapping({"/", "/login"})
    public String showLoginPage(Model model) {
        model.addAttribute("activePage", "login");
        model.addAttribute("students", mockDataService.getAllStudents());
        return "login";
    }

    /**
     * Student Registration Page
     */
    @GetMapping("/register")
    public String showRegisterPage(Model model) {
        model.addAttribute("activePage", "register");
        return "register";
    }

    /**
     * Student Dashboard
     */
    @GetMapping("/dashboard")
    public String showDashboard(Model model) {
        Student defaultStudent = mockDataService.getDefaultStudent();
        List<Book> books = mockDataService.getAllBooks();
        List<BorrowTransaction> activeLoans = mockDataService.getActiveIssuedBooks();

        long totalAvailable = books.stream().mapToInt(Book::getAvailableCopies).sum();
        long currentlyIssued = activeLoans.size();
        long dueSoon = activeLoans.stream().filter(BorrowTransaction::isDueSoon).count();
        long overdue = activeLoans.stream().filter(BorrowTransaction::isOverdue).count();

        model.addAttribute("activePage", "dashboard");
        model.addAttribute("student", defaultStudent);
        model.addAttribute("totalAvailable", totalAvailable);
        model.addAttribute("currentlyIssued", currentlyIssued);
        model.addAttribute("dueSoon", dueSoon);
        model.addAttribute("overdue", overdue);
        model.addAttribute("recentLoans", activeLoans);
        return "dashboard";
    }

    /**
     * Book Catalog & Search Page
     */
    @GetMapping("/catalog")
    public String showCatalog(Model model) {
        List<Book> books = mockDataService.getAllBooks();
        Set<String> categories = books.stream().map(Book::getCategory).collect(Collectors.toSet());

        model.addAttribute("activePage", "catalog");
        model.addAttribute("books", books);
        model.addAttribute("categories", categories);
        return "catalog";
    }

    /**
     * Issue Books Page
     */
    @GetMapping("/issue")
    public String showIssuePage(Model model) {
        List<Book> books = mockDataService.getAllBooks();
        Set<String> categories = books.stream().map(Book::getCategory).collect(Collectors.toSet());
        Student defaultStudent = mockDataService.getDefaultStudent();

        model.addAttribute("activePage", "issue");
        model.addAttribute("books", books);
        model.addAttribute("categories", categories);
        model.addAttribute("student", defaultStudent);
        return "issue";
    }

    /**
     * My Issued Books Page
     */
    @GetMapping("/issued-books")
    public String showIssuedBooksPage(Model model) {
        List<BorrowTransaction> activeLoans = mockDataService.getActiveIssuedBooks();
        Student defaultStudent = mockDataService.getDefaultStudent();

        model.addAttribute("activePage", "issued-books");
        model.addAttribute("issuedBooks", activeLoans);
        model.addAttribute("student", defaultStudent);
        return "issued-books";
    }

    /**
     * Borrowing History Page
     */
    @GetMapping("/history")
    public String showHistoryPage(Model model) {
        List<BorrowTransaction> transactions = mockDataService.getAllTransactions();
        Student defaultStudent = mockDataService.getDefaultStudent();

        model.addAttribute("activePage", "history");
        model.addAttribute("transactions", transactions);
        model.addAttribute("student", defaultStudent);
        return "history";
    }
}
