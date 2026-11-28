/*
 * script.js  (GIVEN TO YOU - do not change the code)
 * YOUR TASK (Step 7):
 *   1. Replace this box with a file header comment (file name, what it does, your name, date).
 *   2. Add a JSDoc comment above EVERY function (what it does, @param, @returns).
 *   3. Add a line comment above every important line, in your own words.
 */

// Stores commonly used elements as variables for easier + more efficient referencing later
const form = document.getElementById('pet-form');
const tableBody = document.getElementById('pet-table-body');
const message = document.getElementById('message');
const saveButton = document.getElementById('save-button');
const cancelButton = document.getElementById('cancel-button');

// Uses a variable to check if the user is currently editing an entry
let editingId = null;

/**
 * loadPets()
 * Fetches pet stock from the api
 * creates the html elements to display the stock
 */
async function loadPets() {
  // Sends request to api
  const response = await fetch('/api/pets');
  // Converts response to a json format
  const pets = await response.json();

  // Sets the content of the referred element to empty html
  tableBody.innerHTML = '';

  // Iterates through each product in the stock
  // Creates html elements for the active product
  pets.forEach((pet) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${pet.name}</td>
      <td>${pet.species}</td>
      <td>${pet.age}</td>
      <td>£${Number(pet.price).toFixed(2)}</td>
      <td>${pet.available ? 'Yes' : 'Sold'}</td>
      <td>
        <button onclick="editPet(${pet.id})">Edit</button>
        <button onclick="deletePet(${pet.id})">Delete</button>
      </td>`;
    // Adds that html to the table
    tableBody.appendChild(row);
  });
}

/**
 * Creates pet object/json to store the form values
 * If the user is editing an entry, url = pet id entry and method = put
 * else, url = pet api (not specified entry) and method = post.
 * Send a request using the specified method and body (being the pet object)
 * Converts the response to a JSON format.
 * Checks the status of the response, if not ok return to end the function
 * Then set a notification message to display to the user based on the action.
 * Then reset the form and reload the pets table
 * @param {*} event Represents the event that triggered the action ie submit
 * @returns 
 */
async function savePet(event) {
  event.preventDefault();

  // json object to store pet data
  const pet = {
    name: document.getElementById('name').value,
    species: document.getElementById('species').value,
    age: Number(document.getElementById('age').value),
    price: Number(document.getElementById('price').value),
    available: document.getElementById('available').checked
  };

  // ternary operator to decide the url based on whether the user is editing an entry
  const url = editingId === null ? '/api/pets' : `/api/pets/${editingId}`;
  // ternary operator to decide the method based on whether the user is editing an entry
  const method = editingId === null ? 'POST' : 'PUT';

  // sends a request to the server using the outputs of the ternary
  // operators and the pet json object as the body
  const response = await fetch(url, {
    method: method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pet)
  });

  // converts response to a JSON format
  const result = await response.json();

  // ends function if the status is not ok
  if (!response.ok) {
    message.textContent = result.error;
    return;
  }

  // Sets the text of the message dependent on whether the user is editing an entry
  message.textContent = editingId === null ? 'Pet added' : 'Pet updated';
  resetForm();
  loadPets();
}

/**
 * Fetches the info for the selected product
 * Sets the input fields to the fetched info
 * Changes the editingID variable so that the other 
 * functions know that the current action is editing.
 * Shows a cancel button.
 * @param {*} id The product ID of the selected item
 */
async function editPet(id) {
  // Fetches an entry from the api
  const response = await fetch(`/api/pets/${id}`);
  // Converts response to JSON format
  const pet = await response.json();

  // Sets input field values to the relevant info
  document.getElementById('name').value = pet.name;
  document.getElementById('species').value = pet.species;
  document.getElementById('age').value = pet.age;
  document.getElementById('price').value = pet.price;
  document.getElementById('available').checked = pet.available === 1;

  // Sets the editingID variable to the relevant id
  editingId = id;
  // changes the save button text to be relevant to the action
  saveButton.textContent = 'Update pet';
  // Ensures the cancel button isn't hidden
  cancelButton.hidden = false;
}

async function deletePet(id) {
  // alerts the user to confirm that they want to delete the pet
  // if it is not confirmed, return ends the function
  if (!confirm('Delete this pet?')) return;

  // sends delete request to the api for the selected entry
  await fetch(`/api/pets/${id}`, { method: 'DELETE' });

  // Sends relevant message to the user
  message.textContent = 'Pet deleted';
  //reloads pet table
  loadPets();
}


/**
 * Uses reset function for the form
 * Adjusts values to the defualts - defualt to the use of this website
 */
function resetForm() {
  form.reset();
  editingId = null;
  saveButton.textContent = 'Add pet';
  cancelButton.hidden = true;
}

form.addEventListener('submit', savePet);

cancelButton.addEventListener('click', resetForm);

loadPets();
