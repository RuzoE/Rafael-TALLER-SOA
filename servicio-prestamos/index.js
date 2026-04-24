const express = require('express');
const fs = require('fs');
const axios = require('axios');

const app = express();
app.use(express.json());

// Leer préstamos
const leerPrestamos = () => {
    const data = fs.readFileSync('prestamos.json');
    return JSON.parse(data);
};

// Guardar préstamos
const guardarPrestamos = (prestamos) => {
    fs.writeFileSync('prestamos.json', JSON.stringify(prestamos, null, 2));
};

// GET préstamos
app.get('/prestamos', (req, res) => {
    const prestamos = leerPrestamos();
    res.json(prestamos);
});

// POST préstamos (EL BUENO)
app.post('/prestamos', async (req, res) => {
    const { usuario, libro } = req.body;

    try {
        const usuariosRes = await axios.get('http://127.0.0.1:3001/usuarios');
        const usuarios = usuariosRes.data;

        const librosRes = await axios.get('http://127.0.0.1:3002/libros');
        const libros = librosRes.data;

        const usuarioExiste = usuarios.find(u => u.nombre === usuario);
        if (!usuarioExiste) {
            return res.status(400).json({ error: 'Usuario no existe' });
        }

        const libroExiste = libros.find(l => l.titulo === libro);
        if (!libroExiste) {
            return res.status(400).json({ error: 'Libro no existe' });
        }

        const prestamos = leerPrestamos();
        const nuevoPrestamo = { usuario, libro };

        prestamos.push(nuevoPrestamo);
        guardarPrestamos(prestamos);

        res.json(nuevoPrestamo);

    } catch (error) {
        console.log("ERROR REAL:", error.message);
        res.status(500).json({ error: 'Error al conectar servicios' });
    }
});

app.listen(3003, () => {
    console.log('Servicio de préstamos en puerto 3003');
});
