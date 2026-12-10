const path = require("path");
const fs = require("fs");

const fileArtists = '../../data/artists.json';
const fileGalleries = '../../data/galleries.json';
const filePaintings = '../../data/paintings-nested.json';

const jsonPathArtists = path.join(__dirname, 'data', fileArtists); 
const jsonDataArtists = fs.readFileSync(jsonPathArtists, 'utf8'); 
const artists = JSON.parse(jsonDataArtists);

const jsonPathGalleries = path.join(__dirname, 'data', fileGalleries); 
const jsonDataGalleries = fs.readFileSync(jsonPathGalleries, 'utf8'); 
const galleries = JSON.parse(jsonDataArtists);

const jsonPathPaintings = path.join(__dirname, 'data', filePaintings); 
const jsonDataPaintings = fs.readFileSync(jsonPathPaintings, 'utf8'); 
const paintings = JSON.parse(jsonDataPaintings);

module.exports = [
    {
        filename: fileArtists,
        data: artists
    },
    {
        filename: fileGalleries,
        data: galleries
    },
    {
        filename: filePaintings,
        data: filePaintings
    }
];