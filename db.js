/*
 * db.js  (YOU WRITE THIS FILE - Step 3 of the guide)
 * Connects to the SQLite database (pets.db) and creates the pets table.
 * Delete this box and start with your own file header comment.
 */

const Database = require('better-sqlite3');

let db = new Database('pets.db');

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

const count = db.prepare(`SELECT COUNT(*) AS total FROM pets`).get();

if (count.total === 0){
    const insert = db.prepare(`INSERT INTO pets (name, species, age, price, available)` + `VALUES(?,?,?,?,?)`)
    insert.run("Tim","Tom","12","45.99",1);
    insert.run("Tony","Tabatha","99","69.69",0);
}

module.exports = db