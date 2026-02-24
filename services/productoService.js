const { v4: uuidv4 } = require('uuid');
const productoRepo = require('../repository/productoRepositoryJson');

class ProductoService {
    getAllProductos() {
        return productoRepo.findAll();
    }

    getProductoById(id) {
        return productoRepo.findById(id);
    }

    createProducto(data) {
        
        if (!data.producto || data.producto.trim() === '') {
            throw { status: 400, message: "El campo 'producto' es requerido." };
        }
        if (data.stockAmount === undefined || data.stockAmount < 0 || !Number.isInteger(data.stockAmount)) {
            throw { status: 400, message: "El 'stockAmount' debe ser un entero mayor o igual a 0." };
        }

        const nuevoProducto = {
            id: uuidv4(),
            producto: data.producto,
            stockAmount: data.stockAmount,
            fechaIngreso: data.fechaIngreso || new Date().toISOString().split('T')[0] // Formato YYYY-MM-DD
        };

        return productoRepo.create(nuevoProducto);
    }

    updateProducto(id, data) {
        const productoExistente = productoRepo.findById(id);
        if (!productoExistente) return null;

        if (data.stockAmount !== undefined) {
            
             if (data.stockAmount < 0 || !Number.isInteger(data.stockAmount)) {
                 throw { status: 400, message: "El stock debe ser un entero positivo." };
             }
        }
        
        return productoRepo.update(id, data);
    }

    deleteProducto(id) {
        return productoRepo.delete(id);
    }
}

module.exports = new ProductoService();
