/*
 * server.js  (YOU WRITE THIS FILE - Steps 4 and 5 of the guide)
 * Handles all html requests including POST (adding products), DELETE (removing products),
 * PUT (updating products) and GET (fetching products).
 * Jack Murden
 * 28/11/2026
 */

// import modules
const express = require('express');
const app = express();
const path = require('path');
const PORT = process.env.PORT || 3000;
const db = require('./db');

/**
 * Type validation for the parameter to ensure it is a number
 * @param {*} id The intended parameter for this function is a product ID
 * @returns 
 */
const intID = (id) => {
    const idCheck = Number(id);
    return idCheck ? idCheck : null;
};

// Makes the app use static files in public folder
app.use(express.static(path.join(__dirname,"public")));
// Forces the app / express to be able to use JSON
app.use(express.json());

// Get requests to this address
// respond with a JSON of all the pets in the table
app.get('/api/pets',(req,res) => {
    const pets = db.prepare('SELECT * FROM pets ORDER BY name').all();
    res.json(pets)
})

// Get requests to this address

app.get('/api/pets/:id', (req,res) => {
    // validate the id,   
    const id = intID(req.params.id);

    // if id is a number,
    if (id != null){
        // fetch the relevant entry
        const pet = db.prepare(`
            SELECT * FROM pets WHERE id = ?
        `).get(id);
        
        // if there is nothing in the fetch response then give error.
        if (!pet){
        res.status(404).json({ error: "'Pet not found"});
        }

        // else, send the fetch response as json
        res.json(pet);
    } else {
        // if id is not a number,
        // throw error and info on the page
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


// Post request to this address
app.post('/api/pets', (req,res) => {
    // the body of the request is validated
    const error = validatePet(req.body);
    // if there is an error, end the program and inform the user
    if(error) return res.status(400).json({ error: error });

    // Adds the details from the request body
    // to an entry in the table and inserts it into the table
    const result = db.prepare(`
        INSERT INTO pets (name, species, age, price, available) VALUES (?,?,?,?,?)
        `).run(req.body.name,req.body.species,req.body.age,req.body.price,
            req.body.available ? 1 : 0);
    // send created success status code + the id of the row
    res.status(201).json({ id: result.lastInsertRowid});
})

// Put requests to this address
app.put('/api/pets/:id', (req,res) => {
    // validates the body of the request
    const error = validatePet(req.body);
    // If error, inform the user and end the program
    if(error) return res.status(400).json({error:error});

    // Updates the selected entry with the details in the request body.
    const result = db.prepare(`
        UPDATE pets SET name = ?, species = ?, age = ?, price = ?, available = ? WHERE id = ?
        `).run(req.body.name,req.body.species,req.body.age,req.body.price,
            req.body.available ? 1 : 0, req.params.id);

    // if there are no changes, end the progress and inform user: pet not found
    if (result.changes === 0) return res.status(404).json({error:'Pet not found'});

    // Respond with JSON: pet updated
    res.json({ message: 'Pet Updated'})
})

// Delete requests to this address
app.delete('/api/pets/:id', (req,res) => {
    // deletes the entry using the id from the url
    const result = db.prepare(`
        DELETE FROM pets WHERE id = ?
        `).run(req.params.id)
    
    // If there are no changes, end program and tell user: pet not found
    if (result.changes === 0) return res.status(404).json({error:'Pet not found'});

    // Respond with JSON: Pet deleted
    return res.json({message:'Pet deleted'})
})

// When the app is running, log to console where it is running.
app.listen(PORT, (req, res) => {
    console.log(`Running at localhost:${PORT}`);
})