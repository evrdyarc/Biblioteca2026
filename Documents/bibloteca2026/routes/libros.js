const express = requiere('express');
const router = express.router();
const ModelLibro = require('../models/libromodel'); //importar el modelo del libro

// obtener todos los libros
router.get("/libros", async (req,res) => {
    try {
        const libros = await ModelLibro.find(); //Obtener todos los libros de la base de datos
        res.status(200).json(libros); //Enviar los libros como respuesta en formato JSON
    }  catch (error) {
        res.status(500).json({message: "Error al obtener los libros"});
    }
});

// obtener un libro por su ID
router.get("/libros/:id", async (req, res) =>{
    try {
        const libro = await ModelLibro.findById(req.params.id);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener el libro"});
    }
});

//crear un nuevo libro 
router.post("/libros", async (req, res) => {
    const body = req.body; //obtener los datos del libro desde el cuerpo de la solicitud
    try {
        const nuevoLibro = await ModelLibro.create(body); //crear una nueva instancia del modelo del libro con los datos recibidos
        res.status(201).json(nuevoLibro);//Enviar el libro creado como respuesta en formato JSON
    }  catch (error) {
        res.status(500).json({ message: "Error al crear el libro"});
    }
})