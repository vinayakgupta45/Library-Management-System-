/**
 * ==============================================================================
 * Automated Library Management System - Frontend State Store
 * Manages prototype mock data persistence in localStorage, dynamic date math,
 * issue/return simulations, search/filtering, and modal confirmations.
 * ==============================================================================
 */

const LibraryStore = (function () {
    const STORAGE_KEYS = {
        BOOKS: 'alms_books',
        STUDENT: 'alms_current_student',
        TRANSACTIONS: 'alms_transactions',
        REGISTERED_STUDENTS: 'alms_registered_students',
        INITIALIZED: 'alms_initialized'
    };

    // Helper: format Date object to YYYY-MM-DD string
    function formatDate(date) {
        const d = new Date(date);
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const year = d.getFullYear();
        return `${year}-${month}-${day}`;
    }

    // Helper: calculate days remaining until due date
    function calculateDaysRemaining(dueDateStr) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const due = new Date(dueDateStr);
        due.setHours(0, 0, 0, 0);
        const diffTime = due.getTime() - today.getTime();
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }

    // Seed initial mock data if localStorage is empty
    function seedInitialData() {
        const today = new Date();

        // 1. Initial Books
        const initialBooks = [
            {
                id: 'BK-101',
                title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
                author: 'Robert C. Martin',
                category: 'Computer Science',
                isbn: '978-0132350884',
                totalCopies: 8,
                availableCopies: 5,
                coverBg: 'linear-gradient(135deg, #1e3a8a, #0284c7)'
            },
            {
                id: 'BK-102',
                title: 'Introduction to Algorithms (CLRS 4th Ed.)',
                author: 'Thomas H. Cormen, Charles E. Leiserson',
                category: 'Computer Science',
                isbn: '978-0262046305',
                totalCopies: 6,
                availableCopies: 2,
                coverBg: 'linear-gradient(135deg, #0f172a, #334155)'
            },
            {
                id: 'BK-103',
                title: 'Artificial Intelligence: A Modern Approach',
                author: 'Stuart Russell, Peter Norvig',
                category: 'Artificial Intelligence',
                isbn: '978-0134610993',
                totalCopies: 7,
                availableCopies: 0,
                coverBg: 'linear-gradient(135deg, #065f46, #0d9488)'
            },
            {
                id: 'BK-104',
                title: 'Designing Data-Intensive Applications',
                author: 'Martin Kleppmann',
                category: 'Data Science',
                isbn: '978-1449373320',
                totalCopies: 5,
                availableCopies: 3,
                coverBg: 'linear-gradient(135deg, #4c1d95, #7c3aed)'
            },
            {
                id: 'BK-105',
                title: 'Deep Learning (Adaptive Computation & ML)',
                author: 'Ian Goodfellow, Yoshua Bengio',
                category: 'Artificial Intelligence',
                isbn: '978-0262035613',
                totalCopies: 5,
                availableCopies: 4,
                coverBg: 'linear-gradient(135deg, #0e7490, #06b6d4)'
            },
            {
                id: 'BK-106',
                title: 'Linear Algebra and Its Applications (5th Ed.)',
                author: 'Gilbert Strang',
                category: 'Mathematics',
                isbn: '978-0030105678',
                totalCopies: 10,
                availableCopies: 8,
                coverBg: 'linear-gradient(135deg, #9a3412, #ea580c)'
            },
            {
                id: 'BK-107',
                title: 'University Physics with Modern Physics',
                author: 'Hugh D. Young, Roger A. Freedman',
                category: 'Physics',
                isbn: '978-0135159552',
                totalCopies: 6,
                availableCopies: 4,
                coverBg: 'linear-gradient(135deg, #1e293b, #475569)'
            },
            {
                id: 'BK-108',
                title: 'The Pragmatic Programmer: Your Journey To Mastery',
                author: 'David Thomas, Andrew Hunt',
                category: 'Computer Science',
                isbn: '978-0135957059',
                totalCopies: 8,
                availableCopies: 6,
                coverBg: 'linear-gradient(135deg, #1e40af, #3b82f6)'
            },
            {
                id: 'BK-109',
                title: 'Data Structures & Algorithm Analysis in Java',
                author: 'Mark Allen Weiss',
                category: 'Computer Science',
                isbn: '978-0132576277',
                totalCopies: 7,
                availableCopies: 3,
                coverBg: 'linear-gradient(135deg, #047857, #10b981)'
            },
            {
                id: 'BK-110',
                title: 'Modern Operating Systems (5th Ed.)',
                author: 'Andrew S. Tanenbaum, Herbert Bos',
                category: 'Computer Science',
                isbn: '978-0137618873',
                totalCopies: 6,
                availableCopies: 1,
                coverBg: 'linear-gradient(135deg, #374151, #6b7280)'
            },
            {
                id: 'BK-111',
                title: 'Database System Concepts (7th Ed.)',
                author: 'Abraham Silberschatz, Henry F. Korth',
                category: 'Computer Science',
                isbn: '978-0078022159',
                totalCopies: 9,
                availableCopies: 5,
                coverBg: 'linear-gradient(135deg, #115e59, #14b8a6)'
            },
            {
                id: 'BK-112',
                title: 'To Kill a Mockingbird',
                author: 'Harper Lee',
                category: 'Literature',
                isbn: '978-0060935467',
                totalCopies: 4,
                availableCopies: 3,
                coverBg: 'linear-gradient(135deg, #831843, #db2777)'
            }
        ];

        // 2. Default Student Profile
        const defaultStudent = {
            studentId: 'STU-2024-001',
            fullName: 'Alex Rivera',
            email: 'alex.rivera@college.edu',
            department: 'Computer Science & Engineering',
            courseYear: 'B.Tech 3rd Year',
            phone: '+1 (555) 234-5678'
        };

        // 3. Initial 5 Transactions (Active, Due Soon, Overdue, Returned)
        const d1Issue = new Date(today); d1Issue.setDate(today.getDate() - 4);
        const d1Due = new Date(d1Issue); d1Due.setDate(d1Issue.getDate() + 14);

        const d2Issue = new Date(today); d2Issue.setDate(today.getDate() - 12);
        const d2Due = new Date(d2Issue); d2Due.setDate(d2Issue.getDate() + 14);

        const d3Issue = new Date(today); d3Issue.setDate(today.getDate() - 20);
        const d3Due = new Date(d3Issue); d3Due.setDate(d3Issue.getDate() + 14);

        const d4Issue = new Date(today); d4Issue.setDate(today.getDate() - 30);
        const d4Due = new Date(d4Issue); d4Due.setDate(d4Issue.getDate() + 14);
        const d4Ret = new Date(d4Issue); d4Ret.setDate(d4Issue.getDate() + 11);

        const d5Issue = new Date(today); d5Issue.setDate(today.getDate() - 45);
        const d5Due = new Date(d5Issue); d5Due.setDate(d5Issue.getDate() + 14);
        const d5Ret = new Date(d5Issue); d5Ret.setDate(d5Issue.getDate() + 13);

        const initialTransactions = [
            {
                transactionId: 'TXN-1001',
                studentId: 'STU-2024-001',
                bookId: 'BK-101',
                bookTitle: 'Clean Code: A Handbook of Agile Software Craftsmanship',
                bookAuthor: 'Robert C. Martin',
                category: 'Computer Science',
                issueDate: formatDate(d1Issue),
                dueDate: formatDate(d1Due),
                returnDate: null,
                status: 'ACTIVE',
                daysRemaining: 10
            },
            {
                transactionId: 'TXN-1002',
                studentId: 'STU-2024-001',
                bookId: 'BK-103',
                bookTitle: 'Artificial Intelligence: A Modern Approach',
                bookAuthor: 'Stuart Russell, Peter Norvig',
                category: 'Artificial Intelligence',
                issueDate: formatDate(d2Issue),
                dueDate: formatDate(d2Due),
                returnDate: null,
                status: 'DUE_SOON',
                daysRemaining: 2
            },
            {
                transactionId: 'TXN-1003',
                studentId: 'STU-2024-001',
                bookId: 'BK-102',
                bookTitle: 'Introduction to Algorithms (CLRS 4th Ed.)',
                bookAuthor: 'Thomas H. Cormen, Charles E. Leiserson',
                category: 'Computer Science',
                issueDate: formatDate(d3Issue),
                dueDate: formatDate(d3Due),
                returnDate: null,
                status: 'OVERDUE',
                daysRemaining: -6
            },
            {
                transactionId: 'TXN-1004',
                studentId: 'STU-2024-001',
                bookId: 'BK-108',
                bookTitle: 'The Pragmatic Programmer: Your Journey To Mastery',
                bookAuthor: 'David Thomas, Andrew Hunt',
                category: 'Computer Science',
                issueDate: formatDate(d4Issue),
                dueDate: formatDate(d4Due),
                returnDate: formatDate(d4Ret),
                status: 'RETURNED',
                daysRemaining: 0
            },
            {
                transactionId: 'TXN-1005',
                studentId: 'STU-2024-001',
                bookId: 'BK-106',
                bookTitle: 'Linear Algebra and Its Applications (5th Ed.)',
                bookAuthor: 'Gilbert Strang',
                category: 'Mathematics',
                issueDate: formatDate(d5Issue),
                dueDate: formatDate(d5Due),
                returnDate: formatDate(d5Ret),
                status: 'RETURNED',
                daysRemaining: 0
            }
        ];

        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(initialBooks));
        localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(defaultStudent));
        localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(initialTransactions));
        localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
    }

    // Initialize store
    function init() {
        if (!localStorage.getItem(STORAGE_KEYS.INITIALIZED)) {
            seedInitialData();
        } else {
            // Update live due dates and statuses on reload
            refreshTransactionStatuses();
        }
    }

    // Recalculate status and days remaining for all transactions
    function refreshTransactionStatuses() {
        const txs = getTransactions();
        let changed = false;

        txs.forEach(tx => {
            if (!tx.returnDate) {
                const days = calculateDaysRemaining(tx.dueDate);
                tx.daysRemaining = days;
                if (days < 0) {
                    tx.status = 'OVERDUE';
                } else if (days <= 3) {
                    tx.status = 'DUE_SOON';
                } else {
                    tx.status = 'ACTIVE';
                }
                changed = true;
            }
        });

        if (changed) {
            localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(txs));
        }
    }

    // Getters and Setters
    function getBooks() {
        const data = localStorage.getItem(STORAGE_KEYS.BOOKS);
        return data ? JSON.parse(data) : [];
    }

    function saveBooks(books) {
        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
    }

    function getStudent() {
        const data = localStorage.getItem(STORAGE_KEYS.STUDENT);
        return data ? JSON.parse(data) : { fullName: 'Student', studentId: 'STU-DEMO' };
    }

    function saveStudent(student) {
        localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(student));
    }

    function getTransactions() {
        const data = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
        return data ? JSON.parse(data) : [];
    }

    function saveTransactions(txs) {
        localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(txs));
    }

    function getActiveIssuedBooks() {
        return getTransactions().filter(tx => !tx.returnDate);
    }

    // Core Action: Issue Book (Simulated 14-day loan)
    function issueBook(bookId) {
        const books = getBooks();
        const bookIndex = books.findIndex(b => b.id === bookId);

        if (bookIndex === -1) {
            return { success: false, message: 'Book not found in library catalog.' };
        }

        const book = books[bookIndex];
        if (book.availableCopies <= 0) {
            return { success: false, message: `"${book.title}" is currently out of stock. All copies are issued.` };
        }

        // Decrement available copies
        book.availableCopies -= 1;
        saveBooks(books);

        // Generate 14-day borrowing period
        const today = new Date();
        const dueDate = new Date(today);
        dueDate.setDate(today.getDate() + 14);

        const student = getStudent();
        const newTx = {
            transactionId: 'TXN-' + Math.floor(1000 + Math.random() * 9000),
            studentId: student.studentId || 'STU-2024-001',
            bookId: book.id,
            bookTitle: book.title,
            bookAuthor: book.author,
            category: book.category,
            issueDate: formatDate(today),
            dueDate: formatDate(dueDate),
            returnDate: null,
            status: 'ACTIVE',
            daysRemaining: 14
        };

        const txs = getTransactions();
        txs.unshift(newTx); // Add to beginning
        saveTransactions(txs);

        return {
            success: true,
            message: `Book successfully issued! Due date is ${newTx.dueDate} (14-day loan).`,
            transaction: newTx,
            book: book
        };
    }

    // Core Action: Return Book (Restores stock and timestamps return)
    function returnBook(transactionId) {
        const txs = getTransactions();
        const txIndex = txs.findIndex(t => t.transactionId === transactionId);

        if (txIndex === -1) {
            return { success: false, message: 'Transaction record not found.' };
        }

        const tx = txs[txIndex];
        if (tx.returnDate) {
            return { success: false, message: 'This book has already been returned.' };
        }

        const today = new Date();
        tx.returnDate = formatDate(today);
        tx.status = 'RETURNED';
        tx.daysRemaining = 0;
        saveTransactions(txs);

        // Increment book available copies
        const books = getBooks();
        const bookIndex = books.findIndex(b => b.id === tx.bookId);
        if (bookIndex !== -1) {
            books[bookIndex].availableCopies = Math.min(books[bookIndex].totalCopies, books[bookIndex].availableCopies + 1);
            saveBooks(books);
        }

        return {
            success: true,
            message: `"${tx.bookTitle}" returned successfully! Inventory stock has been restored.`,
            transaction: tx
        };
    }

    // Core Action: Add New Book to Catalog
    function addBook(title, author, isbn, category, quantity) {
        if (!title || !author || !isbn || !category || !quantity) {
            return { success: false, message: 'Please complete all required book fields.' };
        }

        const qty = parseInt(quantity, 10);
        if (isNaN(qty) || qty <= 0) {
            return { success: false, message: 'Quantity must be a valid positive number.' };
        }

        const colors = [
            'linear-gradient(135deg, #1e3a8a, #0284c7)',
            'linear-gradient(135deg, #065f46, #0d9488)',
            'linear-gradient(135deg, #4c1d95, #7c3aed)',
            'linear-gradient(135deg, #9a3412, #ea580c)',
            'linear-gradient(135deg, #0e7490, #06b6d4)',
            'linear-gradient(135deg, #831843, #db2777)'
        ];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        const newBook = {
            id: 'BK-' + Math.floor(113 + Math.random() * 800),
            title: title.trim(),
            author: author.trim(),
            category: category.trim(),
            isbn: isbn.trim(),
            totalCopies: qty,
            availableCopies: qty,
            coverBg: randomColor
        };

        const books = getBooks();
        books.unshift(newBook);
        saveBooks(books);

        return {
            success: true,
            message: `Book "${newBook.title}" successfully added to the library catalog!`,
            book: newBook
        };
    }

    // Core Action: Student Registration
    function registerStudent(studentData) {
        const student = {
            studentId: studentData.studentId.trim(),
            fullName: studentData.fullName.trim(),
            email: studentData.email.trim(),
            department: studentData.department.trim(),
            courseYear: studentData.courseYear.trim(),
            phone: studentData.phone ? studentData.phone.trim() : '+1 (555) 000-0000'
        };

        // Save as current active student
        saveStudent(student);

        // Add to registered list in localStorage
        const registered = JSON.parse(localStorage.getItem(STORAGE_KEYS.REGISTERED_STUDENTS) || '[]');
        registered.push(student);
        localStorage.setItem(STORAGE_KEYS.REGISTERED_STUDENTS, JSON.stringify(registered));

        return {
            success: true,
            message: `Student registration successful for ${student.fullName} (${student.studentId})!`,
            student: student
        };
    }

    // Core Action: Switch/Login Student
    function loginStudent(studentId, fullName, email, department) {
        const student = {
            studentId: studentId,
            fullName: fullName || 'Demo Student',
            email: email || `${studentId.toLowerCase()}@college.edu`,
            department: department || 'Engineering'
        };
        saveStudent(student);
        return { success: true, student: student };
    }

    // Reset data to factory mock defaults
    function resetToDefaults() {
        localStorage.removeItem(STORAGE_KEYS.INITIALIZED);
        localStorage.removeItem(STORAGE_KEYS.BOOKS);
        localStorage.removeItem(STORAGE_KEYS.STUDENT);
        localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
        seedInitialData();
        return { success: true, message: 'Factory sample data restored.' };
    }

    // Public API
    return {
        init: init,
        getBooks: getBooks,
        saveBooks: saveBooks,
        getStudent: getStudent,
        saveStudent: saveStudent,
        getTransactions: getTransactions,
        getActiveIssuedBooks: getActiveIssuedBooks,
        issueBook: issueBook,
        returnBook: returnBook,
        addBook: addBook,
        registerStudent: registerStudent,
        loginStudent: loginStudent,
        resetToDefaults: resetToDefaults,
        calculateDaysRemaining: calculateDaysRemaining,
        formatDate: formatDate
    };
})();

// Initialize store when DOM is ready
document.addEventListener('DOMContentLoaded', function () {
    LibraryStore.init();

    // Sync student name in topbar and sidebar if present
    const currentStudent = LibraryStore.getStudent();
    document.querySelectorAll('.student-name-display').forEach(el => {
        el.textContent = currentStudent.fullName;
    });
    document.querySelectorAll('.student-id-display').forEach(el => {
        el.textContent = currentStudent.studentId;
    });
    document.querySelectorAll('.student-initials-display').forEach(el => {
        const parts = (currentStudent.fullName || 'ST').split(' ');
        const initials = parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0].substring(0, 2).toUpperCase();
        el.textContent = initials;
    });

    // Mobile sidebar toggle handler
    const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
    const sidebar = document.getElementById('mainSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');

    if (sidebarToggleBtn && sidebar) {
        sidebarToggleBtn.addEventListener('click', function () {
            sidebar.classList.toggle('show');
            if (backdrop) backdrop.classList.toggle('show');
        });
    }

    if (backdrop) {
        backdrop.addEventListener('click', function () {
            if (sidebar) sidebar.classList.remove('show');
            backdrop.classList.remove('show');
        });
    }
});

// Toast notification utility
function showToast(title, message, type = 'success') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container-custom';
        document.body.appendChild(container);
    }

    const toastId = 'toast_' + Date.now();
    const bgClass = type === 'success' ? 'bg-teal-primary text-white' : (type === 'danger' ? 'bg-danger text-white' : 'bg-primary text-white');
    const icon = type === 'success' ? 'bi-check-circle-fill' : (type === 'danger' ? 'bi-exclamation-triangle-fill' : 'bi-info-circle-fill');

    const toastHtml = `
        <div id="${toastId}" class="toast align-items-center ${bgClass} border-0 shadow-lg mb-2 show" role="alert" aria-live="assertive" aria-atomic="true" style="min-width: 300px; border-radius: 10px;">
            <div class="d-flex">
                <div class="toast-body d-flex align-items-center gap-2">
                    <i class="bi ${icon} fs-5"></i>
                    <div>
                        <strong class="d-block">${title}</strong>
                        <small>${message}</small>
                    </div>
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close" onclick="document.getElementById('${toastId}').remove()"></button>
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', toastHtml);

    setTimeout(() => {
        const el = document.getElementById(toastId);
        if (el) el.remove();
    }, 4500);
}
