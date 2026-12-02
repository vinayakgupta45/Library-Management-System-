package com.library.model;

/**
 * Represents a book in the college library catalog.
 * Beginner-friendly Plain Old Java Object (POJO) with clear getters and setters.
 */
public class Book {
    private String id;
    private String title;
    private String author;
    private String category;
    private String isbn;
    private int totalCopies;
    private int availableCopies;
    private String coverBg; // CSS gradient/accent for card presentation

    // Default constructor
    public Book() {
    }

    // Parameterized constructor
    public Book(String id, String title, String author, String category, String isbn, int totalCopies, int availableCopies, String coverBg) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.category = category;
        this.isbn = isbn;
        this.totalCopies = totalCopies;
        this.availableCopies = availableCopies;
        this.coverBg = coverBg;
    }

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getIsbn() {
        return isbn;
    }

    public void setIsbn(String isbn) {
        this.isbn = isbn;
    }

    public int getTotalCopies() {
        return totalCopies;
    }

    public void setTotalCopies(int totalCopies) {
        this.totalCopies = totalCopies;
    }

    public int getAvailableCopies() {
        return availableCopies;
    }

    public void setAvailableCopies(int availableCopies) {
        this.availableCopies = availableCopies;
    }

    public String getCoverBg() {
        return coverBg;
    }

    public void setCoverBg(String coverBg) {
        this.coverBg = coverBg;
    }

    public boolean isAvailable() {
        return availableCopies > 0;
    }
}
