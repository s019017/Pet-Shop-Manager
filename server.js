/*
 * server.js  (YOU WRITE THIS FILE - Steps 4 and 5 of the guide)
 * Express server with the 5 CRUD routes for the pets table.
 * Delete this box and start with your own file header comment.
 */
const express = require('express');
const app = express();
const path = require('path');
const PORT = process.env.PORT || 3000;
const db = require('./db')

const intID = (id) => {
    const idCheck = Number(id);
    return idCheck ? idCheck : null;
}

app.use(express.static(path.join(__dirname,"public")))
app.use(express.json());

app.get('/api/pets',(req,res) => {
    const pets = db.prepare('SELECT * FROM pets ORDER BY name').all();
    res.json(pets)
})

app.get('/api/pets/:id', (req,res) => {
    const id = intID(req.params.id);

    if (id != null){
        const pet = db.prepare(`
            SELECT * FROM pets WHERE id = ?
        `).get(id);
        res.json(pet);
    } else {
        res.status(400,"ID must be a whole number")
        res.send("Error! ID must be a whole number.")
    }
})

app.listen(PORT, (req, res) => {
    console.log(`Running at localhost:${PORT}`)
})