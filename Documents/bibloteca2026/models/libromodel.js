const mongoose = requiere ("mongoose");

//Definir el esquema del libro
const libroSchema = new mongoose.Schema(
    {
      titulo: { type: string, required: true},
      autor: { type: string, required: true},
    },
    {timestamps: true}, // Agregar tiemestamps para createdAt y updatedAt
);

// crear modelo del libro 
const libro= mongoose.model("libros", libroSchema);
module.exports = Libro