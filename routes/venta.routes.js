const express = require("express");
const ruta = express.Router();
//const CocheModel = require("../model/venta.models");
const ventaController = require("../controller/venta.controllers");

ruta.post("/", ventaController.registro);

module.exports = ruta;