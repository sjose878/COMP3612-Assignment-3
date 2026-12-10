const provider = require('./data-provider.js'); 
const artists = provider[0].data;

// For error messages
const jsonMessage = (msg) => { 
    return { message : msg }; 
};

// Returns JSON for all paintings
const handleAllArtists = (artists, app) => {     
    app.get('/api/artists', (req,resp) => { resp.json(artists) } ); 
};

// Returns JSON for all artists from specified country
const handleArtistCountry = (artists, app) => {
    app.get('/api/artists/:country', (req,resp) => {
        const countryToFind = req.params.country.toLowerCase();
        const matches = artists.filter(a => countryToFind === a.Nationality.toLowerCase());

        if(matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No artists from ${countryToFind} found.`))
        }
    });
};

module.exports = {
    handleAllArtists,
    handleArtistCountry
};