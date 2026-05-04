// Import Express
let express = require('express');
const path = require('path');

// Run the database connection file
require('./db/mongoose');

// Load our environment variables
require('dotenv').config();

// Import routers
const userRouter = require('./routers/userRouter');
const taskRouter = require('./routers/taskRouter');

// Create an Express application
let app = express();

// Set server port
let port = process.env.PORT || 3000;

// Middleware to parse incoming JSON
app.use(express.json());

// Show public/index.html, style.css, and app.js in the browser
app.use(express.static(path.join(__dirname, 'public')));

// Use Routers
app.use(userRouter);
app.use(taskRouter);

// Start server
app.listen(port, () => {
    console.log('Server is live on the port: ' + port);
});




