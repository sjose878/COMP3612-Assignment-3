// For error messages
const jsonMessage = (msg) => { 
    return { message : msg }; 
};

// Returns JSON for all paintings
const handleAllPaintings = (paintings, app) => {    
    app.get('/api/paintings', (req,resp) => { resp.json(paintings) } ); 
};

// Returns JSON for the single painting whose id matches the provided id
const handlePaintingId = (paintings, app) => {
    app.get('/api/painting/:id', (req,resp) => {
        const idToFind = req.params.id;
        const matches = paintings.filter(p => idToFind == p.paintingID);

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings found with paintingID: ${idToFind}`));
        }
    });
};

// Returns JSON for the paintings whose gallery id matches the provided gallery id
const handlePaintingGallery  = (paintings, app) => {
    app.get('/api/painting/gallery/:id', (req,resp) => {
        const idToFind = req.params.id;
        const matches = paintings.filter(p => idToFind == p.gallery.galleryID);

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings found with galleryID: ${idToFind}`));
        }
    });
};

// Returns JSON for paintings whose artist id matches the provided artist id
const handlePaintingArtist = (paintings, app) => {
    app.get('/api/painting/artist/:id', (req,resp) => {
        const idToFind = req.params.id;
        const matches = paintings.filter(p => idToFind == p.artist.artistID);

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings found with artistID: ${idToFind}`));
        }
    });
};

// Returns JSON for paintings who yearOfWork is between the two supplied values.
const handlePaintingYear = (paintings, app) => {
    app.get('/api/painting/year/:min/:max', (req,resp) => {
        const min = req.params.min;
        const max = req.params.max;
        const matches = paintings.filter(p => min <= p.yearOfWork && p.yearOfWork <= max);

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings found with yearOfWork between ${min} and ${max}`));
        }
    });
};

// Returns JSON of paintings whose title includes provided text
const handlePaintingTitle = (paintings, app) => {
    app.get('/api/painting/title/:text', (req,resp) => {
        const substring = req.params.text.toLowerCase();
        const matches = paintings.filter(
            p => p.title.toLowerCase().includes(substring)
        );

        if(matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings with "${substring}" in their title found.`));
        }
    });
};

// Returns JSON of paintings whose dominant colors contains the name of the color provided 
const handlePaintingColor = (paintings, app) => {
    app.get('/api/painting/color/:name', (req,resp) => {
        const colorToFind = req.params.name.toLowerCase();
        
        const matches = paintings.filter(
            p => p.details.annotation.dominantColors.some(
                c => c.name.toLowerCase() === colorToFind
            )
        );

        if(matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings with the color ${colorToFind} found.`));
        }
    });
};

module.exports = {
    handleAllPaintings,
    handlePaintingId,
    handlePaintingGallery,
    handlePaintingArtist,
    handlePaintingYear,
    handlePaintingTitle,
    handlePaintingColor
};