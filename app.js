const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const productoRoutes = require('./routes/productoRoutes');
const albumsRoutes = require('./routes/albumsRoutes');

const app = express();

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());

// Rutas
app.use('/api/v1', productoRoutes);
app.use('/api/v1', albumsRoutes);

// Manejo de 404 básico
app.use((req, res) => {
    res.status(404).json({ statusCode: 404, error: "Ruta no encontrada" });
});

module.exports = app;
