const express = require('express');
const app = express();
const rutasProductos = require('./routes'); // Importación de rutas segregadas 
const PORT = 3000;

// Middleware global para parsear cuerpos JSON entrantes de forma automática 
app.use(express.json());

// Enrutar las peticiones prefijadas con '/api' hacia nuestro archivo de rutas
app.use('/api', rutasProductos);

// Inicialización de la escucha activa del servidor web
app.listen(PORT, () => {
    console.log(`Servidor de la API de Aduanas corriendo exitosamente en http://localhost:${PORT}`);
});