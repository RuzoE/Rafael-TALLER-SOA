const express = require('express');
const fs = require('fs');

const app = express();
app.use(express.json());

// Leer libros
const leerLibros = () => {
    const data = fs.readFileSync('libros.json');
    return JSON.parse(data);
};

// Guardar libros
const guardarLibros = (libros) => {
    fs.writeFileSync('libros.json', JSON.stringify(libros, null, 2));
};

// GET libros
app.get('/libros', (req, res) => {
    const libros = leerLibros();
    res.json(libros);
});

// POST libros
app.post('/libros', (req, res) => {
    const libros = leerLibros();
    const nuevoLibro = req.body;

    libros.push(nuevoLibro);
    guardarLibros(libros);

    res.json(nuevoLibro);
});

app.listen(3002, () => {
    console.log('Servicio de libros en puerto 3002');
});