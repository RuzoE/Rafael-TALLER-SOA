const express = require('express');
const fs = require('fs');

const app = express();
app.use(express.json());

// Leer archivo JSON
const leerUsuarios = () => {
    const data = fs.readFileSync('usuarios.json');
    return JSON.parse(data);
};

// Guardar en JSON
const guardarUsuarios = (usuarios) => {
    fs.writeFileSync('usuarios.json', JSON.stringify(usuarios, null, 2));
};

// GET usuarios
app.get('/usuarios', (req, res) => {
    const usuarios = leerUsuarios();
    res.json(usuarios);
});

// POST usuarios
app.post('/usuarios', (req, res) => {
    const usuarios = leerUsuarios();
    const nuevoUsuario = req.body;

    usuarios.push(nuevoUsuario);
    guardarUsuarios(usuarios);

    res.json(nuevoUsuario);
});

app.listen(3001, () => {
    console.log('Servicio de usuarios con JSON en puerto 3001');
});