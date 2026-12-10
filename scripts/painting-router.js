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
            resp.json(jsonMessage(`No paintings found with paintingID: ${idToFind}`))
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
            resp.json(jsonMessage(`No paintings found with GalleryID: ${idToFind}`))
        }
    });
};

const handlePaintingArtist = (paintings, app) => {
    
};

const handlePaintingYear = (paintings, app) => {
    
};

const handlePaintingTitle = (paintings, app) => {
    
};

const handlePaintingColor = (paintings, app) => {
    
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