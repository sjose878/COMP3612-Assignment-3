// For error messages
const jsonMessage = (msg) => { 
    return { message : msg }; 
};

// Returns JSON for all paintings
const handleAllPaintings = (paintings, app) => {    
    app.get('/api/paintings', (req,resp) => { resp.json(paintings) } ); 
};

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

const handlePaintingGallery  = (paintings, app) => {
    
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