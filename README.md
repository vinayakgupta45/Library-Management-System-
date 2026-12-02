# 📚 Automated Library Management System (Frontend Prototype)

> **College Library Portal Prototype** built with **Java 17**, **Spring Boot**, **Thymeleaf**, **Bootstrap 5**, and **Vanilla JavaScript**. Designed with a clean Navy & Teal aesthetic for student learning and coursework demonstrations.

---

## 📌 Project Overview

This application is an educational, interactive, web-based prototype of a college library management portal. It illustrates how modern web applications render server-side HTML views with Java/Spring Boot and Thymeleaf while delivering a dynamic, responsive user experience on the client side.

### 🌟 Key Features
- **Modern Navy & Teal UI**: Clean dashboard layout with responsive sidebar, top navigation bar, status badges, and interactive modals.
- **Student Sign In & 1-Click Demo Profiles**: Quick access buttons for predefined student personas (Alex Rivera, Priya Sharma, Marcus Vance) without needing passwords.
- **Student Enrollment**: Complete registration form with input validation and password matching.
- **Interactive Book Catalog**: Live search by title/author/ISBN, category filters, availability toggles, sorting, and an "Add New Book" modal dialog.
- **Automated Issue Desk**: Real-time stock availability checking and simulated 14-day borrowing with instant confirmation dialogs.
- **My Issued Books & Due-Date Calculation**: Real-time calculation of remaining days and colored status indicators (`Active`, `Due Soon` (&le; 3 days), `Overdue`).
- **Simulated Book Returns**: Safe confirmation modal that restores stock count to the catalog and archives the loan in the borrowing ledger.
- **Borrowing History**: Searchable and filterable transaction audit trail distinguishing completed returns from ongoing loans.
- **Cross-Page State Persistence**: Uses browser `localStorage` so issue, return, and registration actions persist cleanly across page reloads in the same browser.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Language** | Java 17 (OpenJDK Temurin) | Server-side runtime and object modeling |
| **Framework** | Spring Boot 3.3.4 | Embedded Web server (Tomcat), MVC routing, view resolution |
| **Template Engine** | Thymeleaf | Dynamic server-side HTML rendering with reusable layout fragments |
| **Styling & Icons** | Bootstrap 5.3 + Bootstrap Icons | Responsive grid system, modal dialogs, cards, and icons |
| **Custom Styling** | CSS3 (`style.css`) | Navy (`#0f172a`) & Teal (`#0d9488`) design system, hover effects |
| **Client Scripting** | Vanilla JavaScript (`library-store.js`) | State store, date arithmetic, search/filters, toasts |
| **Build Tool** | Apache Maven 3.9.16 | Project building and dependency management |

---

## 📂 Project Structure

```text
Library-Management-System-/
│
├── pom.xml                               # Maven project configuration & dependencies
├── run.bat                               # Windows 1-click execution script
├── README.md                             # Project documentation and guide
│
└── src/
    ├── main/
    │   ├── java/com/library/
    │   │   ├── LibraryApplication.java   # Spring Boot application entry point
    │   │   ├── controller/
    │   │   │   └── LibraryPageController.java # Page route mappings & mock data injection
    │   │   ├── model/
    │   │   │   ├── Book.java             # POJO representing library books
    │   │   │   ├── Student.java          # POJO representing college students
    │   │   │   └── BorrowTransaction.java# POJO representing loan records
    │   │   └── service/
    │   │       └── MockDataService.java  # In-memory mock data (12 books, 3 students, 5 txns)
    │   │
    │   └── resources/
    │       ├── application.properties    # Server port (8080) & Thymeleaf cache settings
    │       ├── static/
    │       │   ├── css/style.css         # Custom styling (Navy/Teal theme, cards, sidebar)
    │       │   └── js/library-store.js   # Client-side state engine & date math
    │       └── templates/
    │           ├── fragments/layout.html # Reusable sidebar, topbar, footer, and notices
    │           ├── login.html            # Portal login page & 1-click demo buttons
    │           ├── register.html         # Student registration form
    │           ├── dashboard.html        # Overview metrics, overdue banner, recent loans
    │           ├── catalog.html          # Searchable catalog & Add Book modal
    │           ├── issue.html            # Self-service issue desk with stock checking
    │           ├── issued-books.html     # Active loans, return modal, due-date math
    │           └── history.html          # Transaction ledger & status filtering
    │
    └── test/
        └── java/com/library/
            └── LibraryApplicationTests.java # Context & route integration tests
```

---

## 🚀 How to Run the Application on Windows

### Prerequisites
- **Java 17** or higher (verify via `java -version`)
- **Apache Maven 3.9.16** (configured at `C:\Users\Lenovo\apache-maven-3.9.16\bin` or on your PATH)

### Option 1: One-Click Runner (Windows Batch Script)
Simply double-click `run.bat` in the project root directory, or run from Command Prompt:
```cmd
cd c:\Users\Lenovo\Library-Management-System-
run.bat
```

### Option 2: Windows Command Prompt (cmd.exe)
Open Windows Command Prompt and run:
```cmd
cd c:\Users\Lenovo\Library-Management-System-
mvn clean compile
mvn spring-boot:run
```
*(If `mvn` is not directly on your PATH, use: `C:\Users\Lenovo\apache-maven-3.9.16\bin\mvn.cmd spring-boot:run`)*

### Option 3: PowerShell
```powershell
cd c:\Users\Lenovo\Library-Management-System-
mvn spring-boot:run
```

Once the terminal outputs:
```text
==================================================================
 Automated Library Management System (Frontend Prototype) is live!
 Open your web browser and navigate to: http://localhost:8080
==================================================================
```

Open your browser and navigate to:
👉 **[http://localhost:8080](http://localhost:8080)**

---

## 🧭 Navigating the System

1. **Sign In (`/login`)**:
   - Click **"Alex Rivera"** for an instant 1-click login.
   - Or enter any student ID (e.g. `STU-2024-001`) and any password.
2. **Dashboard (`/dashboard`)**:
   - Review live metrics: Available Books, Active Loans, Due Soon (&le; 3 days), and Overdue count.
   - An alert banner appears when overdue books exist.
3. **Book Catalog (`/catalog`)**:
   - Filter books by subject (Computer Science, AI, Math, Physics, Literature).
   - Search by title, author, or ISBN in real time.
   - Click **"Add New Book"** to add a new title to the library during your browser session.
4. **Issue Books (`/issue`)**:
   - Select any available volume and click **"Issue"**.
   - Review the modal dialog displaying the auto-calculated 14-day loan return date.
   - Confirm to see available stock immediately drop by 1 copy.
5. **My Issued Books (`/issued-books`)**:
   - See your active loans, days remaining countdown, and status badges.
   - Click **"Return"** on any volume & confirm the return modal. Stock is instantly restored!
6. **Borrowing History (`/history`)**:
   - Inspect completed returns, returned timestamps, and active loan statuses.
7. **Reset Demo Data**:
   - Click on the student avatar in the top right &rarr; select **"Reset Sample Data"** at any time to restore default mock books and transactions.

---

## 💡 How the Simulation Works (Frontend Prototype Architecture)

> **Educational Note for College Students**:
> - **Server-Side**: Spring Boot controllers inject initial mock data models (`Book`, `Student`, `BorrowTransaction`) directly into Thymeleaf templates. This ensures pages render immediately and work even if JavaScript is disabled.
> - **Client-Side Simulation**: `library-store.js` initializes `localStorage` from these seed records on first launch. When a user issues a book, returns a book, registers, or adds a book, JavaScript updates `localStorage` and smoothly updates the DOM.
> - **Due-Date Engine**: Days remaining is computed dynamically (`DueDate - Today`). If `daysRemaining < 0`, the book is automatically flagged **Overdue**. If `daysRemaining <= 3`, it is flagged **Due Soon**.
> - **Real-World Differences**: In an enterprise production system, book records are stored in a database (PostgreSQL/MySQL), authentication is managed by Spring Security + JWT, and automated returns or overdue fines are processed by scheduled background daemons (e.g. Spring `@Scheduled` cron jobs).
