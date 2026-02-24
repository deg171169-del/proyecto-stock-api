const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');
const authMiddleware = require('../middlewares/authMiddleware');

// Rutas Públicas
router.get('/productos', productoController.listarProductos);
router.get('/productos/:id', productoController.obtenerProducto);
router.post('/productos', productoController.crearProducto);

// Rutas Protegidas (Requieren x-api-key)
router.put('/productos/:id', authMiddleware, productoController.editarProducto);
router.delete('/productos/:id', authMiddleware, productoController.eliminarProducto);

module.exports = router;
