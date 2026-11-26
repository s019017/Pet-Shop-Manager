/*
 * server.js  (YOU WRITE THIS FILE - Steps 4 and 5 of the guide)
 * Express server with the 5 CRUD routes for the pets table.
 * Delete this box and start with your own file header comment.
 */
const express = require('express');
const app = express();
const path = require('path')
const PORT = process.env.PORT || 3000

app.get('/', (req, res) => {
    res.send("hello world")
})

app.listen(PORT, (req, res) => {
    console.log(`Running at localhost:${PORT}`)
})