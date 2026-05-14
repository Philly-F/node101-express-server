// import express to create an Express server
const express = require('express');

// import morgan so every request is logged in the terminal
const morgan = require('morgan');

// import node's built-in http module
const http = require('http');

// import the top spots data from data.json
const data = require('./data.json');

// create the express app
const app = express();

// use morgan logger with dev format
app.use(morgan('dev'));

// get request for the home route
app.get('/', (req, res) => {
  res.status(200).send("It's working");
});

// get request for the data route
app.get('/data', (req, res) => {
  res.status(200).json(data);
});

// create server object from Express app   
const server = http.createServer(app);

// export the server for tests and server/index.js
module.exports = server;
