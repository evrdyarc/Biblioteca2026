const mongoose = require('mongoose') 

//conexion a la base de datos mongoDB
const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/libros:DB", );
    console.log("conectado a MongoDB");
  } catch (error) {
    console.error("Error al conectar a mongoDB:", error);
    process.exit(1); // salir del proceso con un codigo de error
  }
}; 

module.exports = connectDB 