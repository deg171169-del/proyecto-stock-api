const express = require('express');
const router = express.Router();
const albumsController = require('../controllers/albumsController');

router.get('/albums/csv', albumsController.getAlbumsCsv);

module.exports = router;
