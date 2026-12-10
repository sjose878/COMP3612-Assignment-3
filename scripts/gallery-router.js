// For error messages
const jsonMessage = (msg) => { 
    return { message : msg }; 
};

// Returns JSON for all galleries
const handleAllGalleries = (galleries, app) => {   
    app.get('/api/galleries', (req,resp) => { resp.json(galleries) } ); 
};

// Returns JSON for all galleries from specified country
const handleGalleryCountry = (galleries, app) => {
    app.get('/api/galleries/:country', (req,resp) => {
        const countryToFind = req.params.country.toLowerCase();
        const matches = galleries.filter(g => countryToFind === g.GalleryCountry.toLowerCase());

        if(matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No galleries from ${countryToFind} found.`));
        }
    });
};

module.exports = {
    handleAllGalleries,
    handleGalleryCountry
};