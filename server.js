const path = require('path');
const express = require('express');

const app = express();

// Get data
const provider = require('./scripts/data-provider.js');
const artists = provider[0].data;
const galleries = provider[1].data;
const paintings = provider[2].data;

// API routes
const routerArtists = require('./scripts/artist-router.js');
routerArtists.handleAllArtists(artists, app);
routerArtists.handleArtistCountry(artists, app);

const routerGalleries = require('./scripts/gallery-router.js');
routerGalleries.handleAllGalleries(galleries, app);
routerGalleries.handleGalleryCountry(galleries, app);

const routerPaintings = require('./scripts/painting-router.js');
routerPaintings.handleAllPaintings(paintings, app);
routerPaintings.handlePaintingId(paintings, app);
routerPaintings.handlePaintingGallery(paintings, app);
routerPaintings.handlePaintingArtist(paintings, app);
routerPaintings.handlePaintingYear(paintings, app);
routerPaintings.handlePaintingTitle(paintings, app);
routerPaintings.handlePaintingColor(paintings, app);

let port = 8080; 
app.listen(port, () => { 
    console.log("Server running at port= " + port);
});