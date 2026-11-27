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
        
        
        if (!pet){
        res.status(404).json({ error: "'Pet not found"});
        }


        res.json(pet);
    } else {
        res.status(400,"ID must be a whole number")
        res.send("Error! ID must be a whole number.")
    };

    
})

/**
* Checks that pet data from the form is valid.
* @param {Object} pet - The pet data sent by the browser.
* @returns {string|null} An error message, or null if the data is valid.
*/

function validatePet(pet){
    // Name must not be empty
    if (!pet.name || pet.name.trim() == '') return 'Name is required';
    // Species must not be empty
    if (!pet.species || pet.species.trim() == '') return 'Species is required';
    // Price must not be empty
    if (isNaN(pet.price) || Number(pet.price) <= 0) return 'Price must be a number greater than 0';
    // Age must not be empty
    if(isNaN(pet.age) || Number(pet.age) < 0) return 'Age must be a number equal to or greater than 0';
}

app.post('/api/pets', (req,res) => {
    const error = validatePet(req.body);
    if(error) return res.status(400).json({ error: error });

    const result = db.prepare(`
        INSERT INTO pets (name, species, age, price, available) VALUES (?,?,?,?,?)
        `).run(req.body.name,req.body.species,req.body.age,req.body.price,
            req.body.available ? 1 : 0);
    
    res.status(201).json({ id: result.lastInsertRowid});
})

app.put('/api/pets/:id', (req,res) => {
    const error = validatePet(req.body);
    if(error) return res.status(400).json({error:error});

    const result = db.prepare(`
        UPDATE pets SET name = ?, species = ?, age = ?, price = ?, available = ? WHERE id = ?
        `).run(req.body.name,req.body.species,req.body.age,req.body.price,
            req.body.available ? 1 : 0, req.params.id);

    if (result.changes === 0) return res.status(404).json({error:'Pet not found'});

    res.json({ message: 'Pet Updated'})
})

app.delete('/api/pets/:id', (req,res) => {
    const result = db.prepare(`
        DELETE FROM pets WHERE id = ?
        `).run(req.params.id)
    
    if (result.changes === 0) return res.status(404).json({error:'Pet not found'});

    return res.json({message:'Pet deleted'})
})

app.listen(PORT, (req, res) => {
    console.log(`Running at localhost:${PORT}`);
})