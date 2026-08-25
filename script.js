// function Book(title, author, pages, read) {
//     if (!new.target) {
//         throw Error("You must use the 'new' keyword to declare an instance of Book");
//     }
//     this.title = title;
//     this.author = author;
//     this.pages = pages;
//     this.read = read;

//     this.info = function() {
//         return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? 'read' : 'not read yet'}`
//     }
// }

// const myLibrary = [];

// function addBookToLibrary() {
//   // take params, create a book then store it in the array
//   let id = crypto.randomUUID();
//   let newBook = new Book(id, title, author, pages, read);
//   myLibrary.push(newBook);
// }

// let books = document.getElementsByClassName("book");

// for (const book of books) {
//     book.addEventListener("click", () => {
//         book.style.animationName = "shiftBook";
//         book.style.animationDuration = "2s";
//     })
// }

// ==========================================
// LIBRARY DATA
// ==========================================

const myLibrary = [];


// ==========================================
// BOOK CONSTRUCTOR
// ==========================================

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}


// ==========================================
// BOOK PROTOTYPE
// ==========================================

Book.prototype.toggleRead = function () {
    this.read = !this.read;
};


// ==========================================
// ADD BOOK TO LIBRARY
// ==========================================

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);

    myLibrary.push(book);

    displayBooks();
}


// ==========================================
// DOM ELEMENTS
// ==========================================

const bookShelf = document.querySelector("#book-shelf");
const emptyMessage = document.querySelector("#empty-message");

const newBookButton = document.querySelector("#new-book-btn");
const bookDialog = document.querySelector("#book-dialog");
const bookForm = document.querySelector("#book-form");
const closeDialogButton = document.querySelector("#close-dialog");


// ==========================================
// DISPLAY BOOKS
// ==========================================

function displayBooks() {

    // Clear the current display.
    // We recreate the DOM from the data in myLibrary.
    bookShelf.innerHTML = "";

    if (myLibrary.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    myLibrary.forEach((book) => {

        // Wrapper for animation and controls
        const bookWrapper = document.createElement("div");

        bookWrapper.classList.add("book-wrapper");

        // IMPORTANT:
        // Associate the DOM element with the actual book
        // using its unique ID.
        bookWrapper.dataset.bookId = book.id;


        // ======================================
        // BOOK
        // ======================================

        const bookElement = document.createElement("div");

        bookElement.classList.add("book");

        // Give each book a slightly different color.
        bookElement.style.setProperty(
            "--book-color",
            getBookColor(book.id)
        );


        // ======================================
        // TITLE
        // ======================================

        const title = document.createElement("div");

        title.classList.add("book-title");

        title.textContent = book.title;


        // ======================================
        // AUTHOR
        // ======================================

        const author = document.createElement("div");

        author.classList.add("book-author");

        author.textContent = book.author;


        // ======================================
        // PAGES
        // ======================================

        const pages = document.createElement("div");

        pages.classList.add("book-pages");


        // ======================================
        // READ STATUS
        // ======================================

        const readStatus = document.createElement("div");

        readStatus.classList.add("read-status");

        if (book.read) {
            readStatus.classList.add("read");
            readStatus.textContent = "READ";
        } else {
            readStatus.classList.add("unread");
            readStatus.textContent = "NOT READ";
        }


        // Put everything inside the book
        bookElement.appendChild(title);
        bookElement.appendChild(author);
        bookElement.appendChild(pages);

        bookWrapper.appendChild(bookElement);
        bookWrapper.appendChild(readStatus);


        // ======================================
        // CONTROLS
        // ======================================

        const controls = document.createElement("div");

        controls.classList.add("book-controls");


        // Remove button
        const removeButton = document.createElement("button");

        removeButton.classList.add(
            "book-control",
            "remove-book"
        );

        removeButton.textContent = "Remove";

        removeButton.dataset.bookId = book.id;


        // Toggle read button
        const readButton = document.createElement("button");

        readButton.classList.add(
            "book-control",
            "toggle-read"
        );

        readButton.textContent = book.read
            ? "Unread"
            : "Read";

        readButton.dataset.bookId = book.id;


        controls.appendChild(readButton);
        controls.appendChild(removeButton);

        bookWrapper.appendChild(controls);


        // ======================================
        // CLICK BOOK TO PICK IT UP / OPEN IT
        // ======================================

        bookElement.addEventListener("click", (event) => {

            // Don't trigger this when clicking controls.
            event.stopPropagation();

            bookWrapper.classList.toggle("is-open");
        });


        // ======================================
        // REMOVE BOOK
        // ======================================

        removeButton.addEventListener("click", (event) => {

            event.stopPropagation();

            removeBook(book.id);
        });


        // ======================================
        // TOGGLE READ STATUS
        // ======================================

        readButton.addEventListener("click", (event) => {

            event.stopPropagation();

            toggleBookRead(book.id);
        });


        // Finally add the book to the shelf
        bookShelf.appendChild(bookWrapper);
    });
}


// ==========================================
// REMOVE BOOK
// ==========================================

function removeBook(bookId) {

    const bookIndex = myLibrary.findIndex(
        (book) => book.id === bookId
    );

    if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
    }

    displayBooks();
}


// ==========================================
// TOGGLE READ STATUS
// ==========================================

function toggleBookRead(bookId) {

    const book = myLibrary.find(
        (book) => book.id === bookId
    );

    if (!book) {
        return;
    }

    // Use the Book prototype method.
    book.toggleRead();

    displayBooks();

    // Re-open the book after displayBooks()
    // recreates the DOM.
    const updatedBook = document.querySelector(
        `[data-book-id="${bookId}"]`
    );

    if (updatedBook) {
        updatedBook.classList.add("is-open");

        setTimeout(() => {
            updatedBook.classList.remove("is-open");
        }, 1200);
    }
}


// ==========================================
// NEW BOOK BUTTON
// ==========================================

newBookButton.addEventListener("click", () => {
    bookDialog.showModal();
});


// ==========================================
// CLOSE DIALOG
// ==========================================

closeDialogButton.addEventListener("click", () => {
    bookDialog.close();
});


// Close when clicking outside the dialog
bookDialog.addEventListener("click", (event) => {

    const dialogDimensions =
        bookDialog.getBoundingClientRect();

    if (
        event.clientX < dialogDimensions.left ||
        event.clientX > dialogDimensions.right ||
        event.clientY < dialogDimensions.top ||
        event.clientY > dialogDimensions.bottom
    ) {
        bookDialog.close();
    }
});


// ==========================================
// FORM SUBMISSION
// ==========================================

bookForm.addEventListener("submit", (event) => {

    // Prevent the browser from sending the form
    // to a server / refreshing the page.
    event.preventDefault();


    // Get the values from the form
    const title = document.querySelector("#title").value.trim();

    const author = document.querySelector("#author").value.trim();

    const pages = Number(
        document.querySelector("#pages").value
    );

    const read = document.querySelector("#read").checked;


    // Add the book to our array
    addBookToLibrary(
        title,
        author,
        pages,
        read
    );


    // Reset the form
    bookForm.reset();

    // Close modal
    bookDialog.close();
});


// ==========================================
// GENERATE A CONSISTENT COLOR FROM THE ID
// ==========================================

function getBookColor(id) {

    const colors = [
        "#713b32",
        "#314d42",
        "#354b6b",
        "#76542e",
        "#563d61",
        "#7a3f3a",
        "#3c5961",
        "#625033"
    ];

    let number = 0;

    for (let i = 0; i < id.length; i++) {
        number += id.charCodeAt(i);
    }

    return colors[number % colors.length];
}


// ==========================================
// SAMPLE BOOKS
// ==========================================

// These can be removed once you want the
// library to start completely empty.

addBookToLibrary(
    "The Hobbit",
    "J.R.R. Tolkien",
    310,
    true
);

addBookToLibrary(
    "Dune",
    "Frank Herbert",
    412,
    false
);

addBookToLibrary(
    "Pride and Prejudice",
    "Jane Austen",
    279,
    true
);

addBookToLibrary(
    "1984",
    "George Orwell",
    328,
    false
);