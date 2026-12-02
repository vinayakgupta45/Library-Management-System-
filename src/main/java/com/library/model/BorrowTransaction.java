package com.library.model;

/**
 * Represents a borrowing transaction in the library.
 * Models active loans, due-soon loans, overdue loans, and returned books.
 */
public class BorrowTransaction {
    private String transactionId;
    private String studentId;
    private String bookId;
    private String bookTitle;
    private String bookAuthor;
    private String category;
    private String issueDate; // Formatted YYYY-MM-DD
    private String dueDate;   // Formatted YYYY-MM-DD (typically issueDate + 14 days)
    private String returnDate;// Formatted YYYY-MM-DD or null if currently active
    private String status;    // "ACTIVE", "DUE_SOON", "OVERDUE", "RETURNED"
    private int daysRemaining;// Positive = days left, Negative = days overdue, 0 = due today

    public BorrowTransaction() {
    }

    public BorrowTransaction(String transactionId, String studentId, String bookId, String bookTitle,
                             String bookAuthor, String category, String issueDate, String dueDate,
                             String returnDate, String status, int daysRemaining) {
        this.transactionId = transactionId;
        this.studentId = studentId;
        this.bookId = bookId;
        this.bookTitle = bookTitle;
        this.bookAuthor = bookAuthor;
        this.category = category;
        this.issueDate = issueDate;
        this.dueDate = dueDate;
        this.returnDate = returnDate;
        this.status = status;
        this.daysRemaining = daysRemaining;
    }

    public String getTransactionId() {
        return transactionId;
    }

    public void setTransactionId(String transactionId) {
        this.transactionId = transactionId;
    }

    public String getStudentId() {
        return studentId;
    }

    public void setStudentId(String studentId) {
        this.studentId = studentId;
    }

    public String getBookId() {
        return bookId;
    }

    public void setBookId(String bookId) {
        this.bookId = bookId;
    }

    public String getBookTitle() {
        return bookTitle;
    }

    public void setBookTitle(String bookTitle) {
        this.bookTitle = bookTitle;
    }

    public String getBookAuthor() {
        return bookAuthor;
    }

    public void setBookAuthor(String bookAuthor) {
        this.bookAuthor = bookAuthor;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getIssueDate() {
        return issueDate;
    }

    public void setIssueDate(String issueDate) {
        this.issueDate = issueDate;
    }

    public String getDueDate() {
        return dueDate;
    }

    public void setDueDate(String dueDate) {
        this.dueDate = dueDate;
    }

    public String getReturnDate() {
        return returnDate;
    }

    public void setReturnDate(String returnDate) {
        this.returnDate = returnDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public int getDaysRemaining() {
        return daysRemaining;
    }

    public void setDaysRemaining(int daysRemaining) {
        this.daysRemaining = daysRemaining;
    }

    public boolean isReturned() {
        return "RETURNED".equalsIgnoreCase(status);
    }

    public boolean isOverdue() {
        return "OVERDUE".equalsIgnoreCase(status) || (!isReturned() && daysRemaining < 0);
    }

    public boolean isDueSoon() {
        return "DUE_SOON".equalsIgnoreCase(status) || (!isReturned() && daysRemaining >= 0 && daysRemaining <= 3);
    }
}
