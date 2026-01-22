const express = require("express");
const ruta = express.Router();
const CocheModel = require("../model/coche.models");
const usuarioControllers = require("../controller/usuario.controllers");


ruta.get("/cargaInicial", usuarioControllers.cargaInicial)
ruta.post("/login", usuarioControllers.findByUsernameAndPassword) 
ruta.get("/:id", usuarioControllers.findByid)

module.exports = ruta