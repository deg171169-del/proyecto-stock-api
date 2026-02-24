const productoService = require('../services/productoService');

const handleError = (res, error) => {
    const status = error.status || 500;
    res.status(status).json({
        statusCode: status,
        error: error.message || "Error interno del servidor"
    });
};

exports.crearProducto = (req, res) => {
    try {
        const nuevo = productoService.createProducto(req.body);
        res.status(201).json(nuevo);
    } catch (err) {
        handleError(res, err);
    }
};

exports.listarProductos = (req, res) => {
    try {
        const productos = productoService.getAllProductos();
        res.status(200).json(productos);
    } catch (err) {
        handleError(res, err);
    }
};

exports.obtenerProducto = (req, res) => {
    try {
        const producto = productoService.getProductoById(req.params.id);
        if (!producto) {
            return res.status(404).json({ statusCode: 404, error: "Producto no encontrado" });
        }
        res.status(200).json(producto);
    } catch (err) {
        handleError(res, err);
    }
};

exports.editarProducto = (req, res) => {
    try {
        const actualizado = productoService.updateProducto(req.params.id, req.body);
        if (!actualizado) {
            return res.status(404).json({ statusCode: 404, error: "Producto no encontrado para editar" });
        }
        res.status(200).json(actualizado);
    } catch (err) {
        handleError(res, err);
    }
};

exports.eliminarProducto = (req, res) => {
    try {
        const eliminado = productoService.deleteProducto(req.params.id);
        if (!eliminado) {
            return res.status(404).json({ statusCode: 404, error: "Producto no encontrado para eliminar" });
        }
        res.status(200).json({ message: "Producto eliminado correctamente" });
    } catch (err) {
        handleError(res, err);
    }
};
