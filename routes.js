const express = require('express');
const router = express.Router();
const productos = require('./data'); // Importación del array externo

// 1. GET: Listar todos los productos
router.get('/productos', (req, res) => {
    return res.status(200).json(productos);
});

// 2. POST: Crear un nuevo registro
router.post('/productos', (req, res) => {
    const { nombre, precio, categoria } = req.body;

    // Validación de campos obligatorios
    if (!nombre || !precio || !categoria) {
        return res.status(400).json({ 
            error: "Datos inválidos", 
            mensaje: "Los campos 'nombre', 'precio' y 'categoria' son obligatorios." 
        });
    }

    // Validación de tipo de dato
    if (typeof precio !== 'number') {
        return res.status(400).json({ 
            error: "Tipo de dato incorrecto", 
            mensaje: "El campo 'precio' debe ser un valor numérico." 
        });
    }

    // Asignación automática de ID
    const nuevoId = productos.length > 0 ? productos[productos.length - 1].id + 1 : 1;
    
    const nuevoProducto = {
        id: nuevoId,
        nombre,
        precio,
        categoria
    };

    productos.push(nuevoProducto);
    
    return res.status(201).json({
        mensaje: "Producto registrado exitosamente",
        producto: nuevoProducto
    });
});

// 3. PUT: Actualizar un registro existente por ID
router.put('/productos/:id', (req, res) => {
    const idParam = parseInt(req.params.id);
    const { nombre, precio, categoria } = req.body;

    // Buscar el producto en el array
    const productoIndex = productos.findIndex(p => p.id === idParam);

    if (productoIndex === -1) {
        return res.status(404).json({ 
            error: "No encontrado", 
            mensaje: `El producto con ID ${idParam} no existe.` 
        });
    }

    // Validar precio si viene en la petición
    if (precio !== undefined && typeof precio !== 'number') {
        return res.status(400).json({ 
            error: "Dato inválido", 
            mensaje: "El campo 'precio' debe ser un número." 
        });
    }

    // Actualización del objeto
    productos[productoIndex] = {
        ...productos[productoIndex],
        nombre: nombre || productos[productoIndex].nombre,
        precio: precio !== undefined ? precio : productos[productoIndex].precio,
        categoria: categoria || productos[productoIndex].categoria
    };

    return res.status(200).json({
        mensaje: "Producto modificado correctamente",
        producto: productos[productoIndex]
    });
});

// 4. DELETE: Eliminar un registro por ID
router.delete('/productos/:id', (req, res) => {
    const idParam = parseInt(req.params.id);
    const productoIndex = productos.findIndex(p => p.id === idParam);

    if (productoIndex === -1) {
        return res.status(404).json({ 
            error: "No encontrado", 
            mensaje: `El ID ${idParam} no corresponde a ningún producto.` 
        });
    }

    // Remover el elemento del array
    const productoEliminado = productos.splice(productoIndex, 1);

    return res.status(200).json({
        mensaje: "Producto removido del sistema",
        producto: productoEliminado[0]
    });
});

module.exports = router;