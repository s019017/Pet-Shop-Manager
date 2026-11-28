/*
 * db.js  (YOU WRITE THIS FILE - Step 3 of the guide)
 * Connects to the SQLite database (pets.db) and creates the pets table.
 * Delete this box and start with your own file header comment.
 */

// imports better-sqlite3 module
const Database = require('better-sqlite3');

// sets a variable as a new database saved in file: pets.db
let db = new Database('pets.db');

// Executes the following SQL code
// that creates a table if it doesn't already exist
// with the relevant columns and data types
db.exec(`
    CREATE TABLE IF NOT EXISTS pets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        species TEXT NOT NULL,
        age INTEGER NOT NULL,
        price REAL NOT NULL,
        available INTEGER NOT NULL DEFAULT 1
    )`
);

// Creates a variable and sets the total property to the number of entries in the table
const count = db.prepare(`SELECT COUNT(*) AS total FROM pets`).get();

// if there are no entries in the table
if (count.total === 0){
    // create the command to add stock
    const insert = db.prepare(`INSERT INTO pets (name, species, age, price, available)` + `VALUES(?,?,?,?,?)`)
    // add stock
    insert.run("Tim","Dog","12","45.99",1);
    insert.run("Tony","Cat","99","69.69",0);
}

// export the db variable so that other files can access it
module.exports = db