const express = require('express');
const app = express();
const connect = require("./config/db"); //importar la funcion de conexion a la base de datos
const librosRoutes = require("./routes/libros"); //importar las rutasde libros

app.use(express.json()); // middleware para interpretarJSON
const router = express.Router();
app.use(router);

// Rutas de prueba
app.get("/", (req, res) => {
  res.send("Bienvenido a la API de libros");
});

//probar la conexion a la base de datos y arrancar el servidor
const PORT = process.env.PORT || 3000;

dbconnect()
  .then(() => {
    app.listen( PORT, () => {
      console.log('servidor escuchando en el puerto ${PORT}');
    });
  })
  .catch((error) => {
    console.error("Error al conectar a la base de datos:", error);
    process.exit(1); // salir del proceso con un codigo de error 
  })

   
