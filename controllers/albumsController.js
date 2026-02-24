const albumsService = require('../services/albumsService');

exports.getAlbumsCsv = async (req, res) => {
    try {
        const { csv, filePath } = await albumsService.fetchAndSaveAlbums();
        
        res.header('Content-Type', 'text/csv');
        res.attachment('albums_15.csv');
        return res.send(csv);

    } catch (error) {
        res.status(500).json({
            statusCode: 500,
            error: "Error generando el CSV: " + error.message
        });
    }
};
