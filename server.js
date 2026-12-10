const path = require('path');
const express = require('express');

const app = express();

// Get data
const provider = require('./scripts/data-provider.js');
const artists = provider[0].data;
const galleries = provider[1].data;
const paintings = provider[2].data;

// API routes


let port = 8080; 
app.listen(port, () => { 
    console.log("Server running at port= " + port);
    console.log(artists);
});