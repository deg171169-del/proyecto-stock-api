const fs = require('fs');
const path = require('path');
const config = require('../config');

const dbPath = path.resolve(config.DB_PATH);


const readDB = () => {
    if (!fs.existsSync(dbPath)) {
        fs.writeFileSync(dbPath, JSON.stringify([]));
    }
    const data = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(data || '[]');
};


const writeDB = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

class ProductoRepository {
    findAll() {
        return readDB();
    }

    findById(id) {
        const productos = readDB();
        return productos.find(p => p.id === id);
    }

    create(producto) {
        const productos = readDB();
        productos.push(producto);
        writeDB(productos);
        return producto;
    }

    update(id, datosActualizados) {
        const productos = readDB();
        const index = productos.findIndex(p => p.id === id);
        if (index === -1) return null;

        productos[index] = { ...productos[index], ...datosActualizados };
        writeDB(productos);
        return productos[index];
    }

    delete(id) {
        let productos = readDB();
        const exists = productos.find(p => p.id === id);
        if (!exists) return false;

        productos = productos.filter(p => p.id !== id);
        writeDB(productos);
        return true;
    }
}

module.exports = new ProductoRepository();
