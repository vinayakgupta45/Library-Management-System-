package com.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main application entry point for the Automated Library Management System.
 * Clean, standard Spring Boot launcher for local execution on Windows.
 */
@SpringBootApplication
public class LibraryApplication {

    public static void main(String[] args) {
        SpringApplication.run(LibraryApplication.class, args);
        System.out.println("==================================================================");
        System.out.println(" Automated Library Management System (Frontend Prototype) is live!");
        System.out.println(" Open your browser and navigate to: http://localhost:8080");
        System.out.println("==================================================================");
    }
}
