const express = require("express")
const mongoose = require("mongoose")
const app = express()
const bodyParser = require("body-parser")
const rutacoches = require("./routes/coche.routes")
const rutaUsuarios = require("./routes/usuario.routes")
const rutaVentas = require("./routes/venta.routes")


//Middleware
app.use(express.json())
app.use(bodyParser.urlencoded({extended:true}))
app.use("/api/coches", rutacoches)
app.use("/api/usuarios", rutaUsuarios)
app.use("/api/ventas", rutaVentas)


app.get("/saludo", (req,res) =>{

    res.status(200).send("Hola me llamo Juan y soy tu alumno ")

})

mongoose.connect("mongodb://127.0.0.1:27017/bbdd-coches-2526")
    .then(() => console.log("Mongodb conectado"))
    .catch(() => console.log("Mongodb No conectado"))

app.listen(3000, () => console.log("Node arrancadopor el puerto 3000"))

