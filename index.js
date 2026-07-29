let library = {
    "books" : [
        {"title": "the great Gastby", "author": " Scott Fitzgerald", "genre": "social satire", "avaiable":true},
        {"title": "the devil all the time", "author":"Donald Ray Pollock", "genre": "gothic", "available": false}
    ]
};

function readData(callback) {
    setTimeout(() => {
        callback(null, library);
    }, 500);
}

function writeData(newData, callback) {
    setTimeout(() => {
        library = newData;
        callback(null, "Data saved successfully");
    }, 500);
}

function listBooks(callback) {
    readData((error, data) => {
        if (error) {
            callback(error);
            return;
        }
        console.log("\nBook Inventory:");
        data.books.forEach((book, index) => {
            const status = book.available ? "Available" : "Borrowed";
            console.log(`${index + 1}. "${book.title}" - ${book.author} (${book.genre}) - ${status}`);
        });
        callback(null, data.books.length);
    });
}

function addBook(title, author, genre, available, callback) {
    readData((error, data) => {
        if (error) {
            callback(error);
            return;
        }
        const newBook = { title, author, genre, available };
        data.books.push(newBook);
        writeData(data, (err, message) => {
            if (err) {
                callback(err);
                return;
            }
            console.log(`Book "${title}" added successfully.`);
            callback(null, newBook);
        });
    });
}

function updateAvailability(title, newStatus, callback) {
    readData((error, data) => {
        if (error) {
            callback(error);
            return;
        }
        const foundBook = data.books.find(book => book.title === title);
        if (!foundBook) {
            const err = new Error(`Book "${title}" not found.`);
            callback(err);
            return;
        }
        foundBook.available = newStatus;
        writeData(data, (err, message) => {
            if (err) {
                callback(err);
                return;
            }
            console.log(`Availability of "${title}" updated to ${newStatus ? "Available" : "Borrowed"}.`);
            callback(null, foundBook);
        });
    });
}

const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function showMenu() {
    console.log("\n--- LIBRARY ---");
    console.log("1. List all books");
    console.log("2. Add a book");
    console.log("3. Update availability");
    console.log("4. Exit");
    rl.question("Choose an option (1-4): ", handleOption);
}

function handleOption(option) {
    switch (option.trim()) {
        case '1':
            listBooks((error, count) => {
                if (error) {
                    console.error("Error:", error.message);
                }
                console.log(`Total: ${count} books.`);
                goBackToMenu();
            });
            break;
        case '2':
            rl.question("Title: ", (title) => {
                rl.question("Author: ", (author) => {
                    rl.question("Genre: ", (genre) => {
                        rl.question("Available? (y/n): ", (avail) => {
                            const available = avail.toLowerCase() === 'y';
                            addBook(title, author, genre, available, (error, book) => {
                                if (error) {
                                    console.error("Error:", error.message);
                                }
                                goBackToMenu();
                            });
                        });
                    });
                });
            });
            break;
        case '3':
            rl.question("Book title: ", (title) => {
                rl.question("New status (available/borrowed): ", (status) => {
                    const newStatus = status.toLowerCase() === 'available';
                    updateAvailability(title, newStatus, (error, book) => {
                        if (error) {
                            console.error("Error:", error.message);
                        }
                        goBackToMenu();
                    });
                });
            });
            break;
        case '4':
            console.log("Goodbye!");
            rl.close();
            break;
        default:
            console.log("Invalid option. Try again.");
            goBackToMenu();
    }
}

function goBackToMenu() {
    setTimeout(() => {
        showMenu();
    }, 1000);
}

console.log("Library Application (callback simulation)");
showMenu();